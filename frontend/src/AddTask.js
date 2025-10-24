import React, { useState } from "react";

function AddTask({ addTask }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task"
        style={{ padding: "8px", width: "70%" }}
      />
      <button style={{ padding: "8px 15px", marginLeft: "5px" }}>Add</button>
    </form>
  );
}

export default AddTask;
