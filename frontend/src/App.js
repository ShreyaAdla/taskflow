import React, { useState, useEffect } from "react";
import AddTask from "./AddTask";
import TaskList from "./TaskList";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:8080/api/tasks");
    setTasks(res.data);
  };

  useEffect(() => { fetchTasks(); }, []);

  const addTask = async (title) => {
    await axios.post("http://localhost:8080/api/tasks", { title, completed: false });
    fetchTasks();
  };

  const toggleTask = async (id, completed) => {
    const task = tasks.find((t) => t.id === id);
    await axios.put(`http://localhost:8080/api/tasks/${id}`, { ...task, completed: !completed });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:8080/api/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div style={{ margin: "30px auto", width: "400px", textAlign: "center" }}>
      <h1>TaskFlow</h1>
      <AddTask addTask={addTask} />
      <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask} />
    </div>
  );
}

export default App;
