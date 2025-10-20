import React, { useState } from "react";

const List = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const handleAddTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, newTask]);
    setNewTask("");
  };

  const handleRemoveTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
        marginTop: "50px",
        backgroundColor: "#29f8e7ff",
        padding: "20px",
        borderRadius: "10px",
        width: "400px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
      }}
    >
      <h1 style={{ color: "#333", marginBottom: "20px" }}>Todo List</h1>

      <div style={{ display: "flex", width: "100%", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "5px 0 0 5px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "16px"
          }}
        />
        <button
          onClick={handleAddTask}
          style={{
            padding: "10px 15px",
            border: "none",
            backgroundColor: "#4CAF50",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            borderRadius: "0 5px 5px 0",
            fontSize: "16px"
          }}
        >
          Add
        </button>
      </div>

      <div style={{ width: "100%" }}>
        {tasks.length === 0 ? (
          <p style={{ textAlign: "center", color: "#666" }}>No tasks yet 😴</p>
        ) : (
          tasks.map((task, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 15px",
                backgroundColor: "#fff",
                borderRadius: "5px",
                marginBottom: "10px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
              }}
            >
              <span style={{ fontSize: "16px", color: "#333" }}>{task}</span>
              <button
                onClick={() => handleRemoveTask(index)}
                style={{
                  backgroundColor: "#ff4d4d",
                  color: "#fff",
                  border: "none",
                  padding: "6px 12px",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default List;

