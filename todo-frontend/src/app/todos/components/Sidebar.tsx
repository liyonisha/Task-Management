"use client";
import { Button } from "@/components/ui/button";

type SidebarProps = {
  todosCount: number;
  completedCount: number;
  pendingCount: number;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  logout: () => void;
};

export default function Sidebar({ todosCount, completedCount, pendingCount, searchTerm, setSearchTerm, logout }: SidebarProps) {
  return (
    <div className="w-80 bg-white shadow-sm border-r border-gray-200 h-screen p-6 ">
      <div className="mb-8 flex items-center justify-between">
        <span className="font-medium text-gray-900">Logout</span>
        <Button variant="destructive" onClick={logout}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </Button>
      </div>

      <div className="mb-6 relative">
        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
        </svg>
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      <nav className="space-y-2 mb-8">
        <div className="flex items-center space-x-3 px-3 py-2 text-red-600 bg-red-50 rounded-lg font-medium">
          <span>All Tasks</span>
          <span className="ml-auto text-sm">{todosCount}</span>
        </div>
        <div className="flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
          <span>Today</span>
          <span className="ml-auto text-sm">{pendingCount}</span>
        </div>
        <div className="flex items-center space-x-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
          <span>Completed</span>
          <span className="ml-auto text-sm">{completedCount}</span>
        </div>
      </nav>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
        <h3 className="font-medium text-gray-900 mb-3">Overview</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Total Tasks</span>
            <span className="font-medium">{todosCount}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Pending</span>
            <span className="font-medium text-orange-600">{pendingCount}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Completed</span>
            <span className="font-medium text-green-600">{completedCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
