

"use client";
import { useEffect, useState, useMemo } from "react";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import Sidebar from "./components/Sidebar";
import { apiFetch } from "@/lib/api";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

type Todo = { id: number; title: string; description?: string; completed: boolean };
export default function TodosPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();

  const loadTodos = async () => {
    try {
      const token = Cookies.get("access_token");
      if (!token) return;
      const data = await apiFetch("/todos", { auth: true });
      setTodos(data);
    } catch (e) {
      console.warn(e);
    }
  };

  useEffect(() => { loadTodos(); }, []);

  const saveTodo = async () => {
    if (!title.trim()) return;
    try {
      const token = Cookies.get("access_token");
      if (!token) return;

      if (editingId) {
        const todoToUpdate = todos.find(t => t.id === editingId);
        const updated = await apiFetch(`/todos/${editingId}`, { 
          method: "PUT", 
          body: { title, description, completed: todoToUpdate?.completed ?? false }, 
          auth: true 
        });
        setTodos((ts) => ts.map((t) => (t.id === editingId ? updated : t)));
      } else {
        const created = await apiFetch("/todos/", {
          method: "POST",
          body: { title, description },
          auth: true,
        });
        setTodos((t) => [created, ...t]);
      }

      setTitle("");
      setDescription("");
      setEditingId(null);
    } catch (e: any) {
      console.error("Failed to save todo:", e.message);
    }
  };

  const toggleTodo = async (id: number) => {
    const todoToUpdate = todos.find((t) => t.id === id);
    if (!todoToUpdate) return;

    setTodos((ts) =>
      ts.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );

    try {
      await apiFetch(`/todos/${id}`, {
        method: "PUT",
        body: {
          title: todoToUpdate.title,
          description: todoToUpdate.description || "",
          completed: !todoToUpdate.completed,
        },
        auth: true,
      });
    } catch (e) {
      setTodos((ts) =>
        ts.map((t) =>
          t.id === id ? { ...t, completed: todoToUpdate.completed } : t
        )
      );
      console.error("Failed to update todo:", e);
    }
  };

  const editTodo = (todo: Todo) => {
    setEditingId(todo.id);
    setTitle(todo.title);
    setDescription(todo.description || "");
  };

  const removeTodo = async (id: number) => {
    try {
      await apiFetch(`/todos/${id}`, { method: "DELETE", auth: true });
      setTodos((ts) => ts.filter((t) => t.id !== id));
    } catch (e: any) {
      console.error("Failed to delete todo:", e.message);
    }
  };

  const logout = () => {
    document.cookie = "access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    router.replace("/login");
  };

  const filteredTodos = useMemo(() => {
    return todos.filter((t) =>
      t.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [todos, searchTerm]);

  const { completedCount, pendingCount } = useMemo(() => {
    let completed = 0;
    let pending = 0;

    todos.forEach((t) => {
      if (t.completed) completed++;
      else pending++;
    });

    return { completedCount: completed, pendingCount: pending };
  }, [todos]);

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="flex">
        <Sidebar
          todosCount={todos.length}
          completedCount={completedCount}
          pendingCount={pendingCount}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          logout={logout}
        />

        <div className="flex-1 p-8">
          <div className="max-w-4xl">
          
            <TaskForm
              title={title}
              setTitle={setTitle}
              description={description}
              setDescription={setDescription}
              editingId={editingId}
              saveTodo={saveTodo}
              cancelEdit={() => { setEditingId(null); setTitle(""); setDescription(""); }}
            />

            <TaskList
              todos={filteredTodos}
              toggleTodo={toggleTodo}
              editTodo={editTodo}
              removeTodo={removeTodo}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
