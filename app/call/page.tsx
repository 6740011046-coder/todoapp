"use client";
import { type ChangeEventHandler, useState, useEffect } from "react";

type TodoType = {
  id: number;
  title: string;
  completed: boolean;
};

const IndexPage = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState<TodoType[]>([]);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/todos"
        );
        const data = await res.json();
        setTodos(data.slice(0, 15)); 
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  const handleTodoFormChanged: ChangeEventHandler<HTMLInputElement> = (
    event
  ) => {
    setTodo(event.target.value);
  };

  const addTodo = () => {
    if (todo.trim() === "") return;

    const newTodo: TodoType = {
      id: Date.now(),
      title: todo,
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setTodo("");
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h2>📝 Todo App </h2>

      <input
        type="text"
        onChange={handleTodoFormChanged}
        value={todo}
        placeholder="Enter todo..."
        style={{ padding: "8px", marginRight: "10px" }}
      />
      <button onClick={addTodo}>Add Todo</button>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul style={{ marginTop: "20px" }}>
          {todos.map((todo) => (
            <li key={todo.id}>
              {todo.title} {todo.completed ? "✅" : "❌"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default IndexPage;