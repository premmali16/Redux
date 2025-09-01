import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  // Add new todo
  const addTodo = () => {
    if (input.trim()) {
      dispatch({ type: "ADD_TODO", payload: input });
      setInput("");
    }
  };

  // Update existing todo
  const updateTodo = () => {
    if (input.trim() && editId !== null) {
      dispatch({ type: "UPDATE_TODO", payload: { id: editId, newText: input } });
      setEditId(null);
      setInput(""); // clear input
    }
  };

  // Handle button click (Add or Update)
  const handleSubmit = () => {
    if (editId !== null) {
      updateTodo();
    } else {
      addTodo();
    }
  };

  return (
    <div className="app-container">
      <h2>Redux To-Do List</h2>

      {/* Main Input */}
      <div className="input-container">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter todo"
        />
        <button onClick={handleSubmit}>
          {editId !== null ? "Update" : "Add"}
        </button>
      </div>

      {/* Todo List */}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              onClick={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}
              className={`todo-text ${todo.completed ? "completed" : ""}`}
            >
              {todo.text}
            </span>
            <button
            className="edit-btn"
              onClick={() => {
                setEditId(todo.id);
                setInput(todo.text); // put todo text into main input
              }}
            >
              Edit
            </button>
           

            <button
            className="delete-btn"
              onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
