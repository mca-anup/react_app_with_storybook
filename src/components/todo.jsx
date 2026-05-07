import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function TodoApp() {
    const [todos, setTodos] = useState([]);
    const [newTodo, setMyTodo] = useState("");

    const addTodo = () => {
        if (newTodo.trim() === "") {
            alert('Enter a task...')
            return;
        }
        setTodos([...todos, newTodo]);
        setMyTodo("");
    };

    const deleteTodo = (index) => {
        const updatedTodos = todos.filter((_, i) => i !== index);
        setTodos(updatedTodos);
    };

    return (
        <div className="d-flex mt-1 p-2 justify-content-center align-items-center bg-light">
            <div className="card shadow-sm p-4" style={{ width: "400px" }}>
                <h4 className="text-center mb-3">Todo List</h4>
                <div className="input-group mb-3">
                    <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Enter a task..."
                        value={newTodo}
                        onChange={(e) => setMyTodo(e.target.value)}
                    />
                    <button className="btn btn-primary btn-sm" onClick={addTodo}>
                        Add
                    </button>
                </div>
                <ul className="list-group list-group-flush">
                    {todos.map((todo, index) => (
                        <li
                            key={index}
                            className="list-group-item d-flex justify-content-between align-items-center py-2"
                        >
                            {todo}
                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => deleteTodo(index)}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default TodoApp;
