"use client";

import { useState, useEffect } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

// 1. Define the fetch logic OUTSIDE the component.
const fetchTodosAPI = async () => {
  try {
    const res = await fetch("/api/todos");
    if (!res.ok) throw new Error("Failed to fetch");
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  // 2. Load data on mount
  useEffect(() => {
    fetchTodosAPI().then((data) => setTodos(data));
  }, []);

  // 3. Add Todo
  const addTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: input }),
    });

    if (res.ok) {
      setInput("");
      const updatedTodos = await fetchTodosAPI();
      setTodos(updatedTodos);
    }
  };

  // 4. Delete Todo
  const deleteTodo = async (id: number) => {
    await fetch(`/api/todos?id=${id}`, {
      method: "DELETE",
    });

    const updatedTodos = await fetchTodosAPI();
    setTodos(updatedTodos);
  };

  // 5. Toggle Todo (New Function!)
  const toggleTodo = async (id: number, currentStatus: boolean) => {
    // Optimistic update: Update UI instantly before server responds
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !currentStatus } : todo,
      ),
    );

    // Send update to backend
    await fetch("/api/todos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, completed: !currentStatus }),
    });

    // Re-fetch to ensure sync
    const updatedTodos = await fetchTodosAPI();
    setTodos(updatedTodos);
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-24 bg-gray-100">
      <div className="z-10 w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Next.js + Prisma Todo
        </h1>

        <form onSubmit={addTodo} className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="border p-2 rounded w-full text-black outline-none focus:border-blue-500"
            placeholder="Add a new task..."
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Add
          </button>
        </form>

        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center bg-gray-50 p-3 rounded border hover:bg-gray-100 transition"
            >
              <div className="flex items-center gap-3">
                {/* Checkbox for toggling status */}
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id, todo.completed)}
                  className="w-5 h-5 text-blue-600 rounded cursor-pointer"
                />

                {/* Text with conditional strikethrough styling */}
                <span
                  className={`text-gray-700 ${
                    todo.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {todo.text}
                </span>
              </div>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700 text-sm font-bold px-2 py-1"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
