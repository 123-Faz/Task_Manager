import React, { useState, useEffect } from "react";
import axios from "axios";
import TaskCard from "./TaskCard";
import TaskForm from "./TaskForm";
import { motion } from "framer-motion";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/tasks/");
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  const addTask = async (formData) => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/tasks/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setTasks([...tasks, res.data]);
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  const updateTask = async (id, formData) => {
    try {
      const res = await axios.put(`http://127.0.0.1:8000/api/tasks/${id}/`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setTasks(tasks.map((t) => (t.id === id ? res.data : t)));
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/tasks/${id}/`);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-center mb-6"
      >
        📌 Task Manager
      </motion.h1>
      <TaskForm onAdd={addTask} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onUpdate={updateTask} onDelete={deleteTask} />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
