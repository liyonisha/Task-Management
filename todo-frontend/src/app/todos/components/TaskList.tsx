"use client";

type TaskListProps = {
  todos: any[];
  toggleTodo: (id: number) => void;
  editTodo: (todo: any) => void;
  removeTodo: (id: number) => void;
};

export default function TaskList({ todos, toggleTodo, editTodo, removeTodo }: TaskListProps) {

  
  if (todos.length === 0) {

    
    return (

      
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
        <p className="text-gray-500">Try changing your search term.</p>
      </div>
    );
  }

  return (

    
    <div className="space-y-4">
      <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">All Tasks</h1>
              <p className="text-gray-600">Manage your daily tasks and stay organized</p>
            </div>
      {todos.map((t) => (

        
        <div key={t.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-start space-x-4">
            <button
              onClick={() => toggleTodo(t.id)}
              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                t.completed ? "bg-green-500 border-green-500" : "border-gray-300 hover:border-green-400"
              }`}
            >
              {t.completed && (
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>

            <div className="flex-1 min-w-0">
              <h3 className={`font-medium ${t.completed ? "line-through text-gray-400" : "text-gray-900"}`}>{t.title}</h3>
              {t.description && (
                <p className={`text-sm mt-1 ${t.completed ? "line-through text-gray-400" : "text-gray-600"}`}>{t.description}</p>
              )}
              <div className="flex items-center space-x-4 mt-3">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    t.completed ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"
                  }`}
                >
                  {t.completed ? "Completed" : "Pending"}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button onClick={() => editTodo(t)} className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="Edit task">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button onClick={() => removeTodo(t.id)} className="p-2 text-gray-400 hover:text-red-600 transition-colors" title="Delete task">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
