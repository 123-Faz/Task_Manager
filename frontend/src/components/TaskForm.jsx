import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPlus, FaImage } from "react-icons/fa";

const TaskForm = ({ onAdd }) => {
  const [task, setTask] = useState({
    title: "",
    description: "",
    image: null,
    completed: false,
  });
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setTask({ ...task, image: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setTask({ ...task, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.title.trim()) return;
    const formData = new FormData();
    formData.append("title", task.title);
    formData.append("description", task.description);
    if (task.image) formData.append("image", task.image);
    formData.append("completed", task.completed);
    onAdd(formData);
    setTask({ title: "", description: "", image: null, completed: false });
    setPreview(null);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6 space-y-4 mb-6"
    >
      <input
        type="text"
        name="title"
        value={task.title}
        onChange={handleChange}
        placeholder="Task Title"
        required
        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
      />
      <textarea
        name="description"
        value={task.description}
        onChange={handleChange}
        placeholder="Task Description"
        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
      />
      <div>
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {preview ? (
          <img src={preview} alt="Preview" className="w-full h-32 object-cover rounded-lg mt-2" />
        ) : (
          <div className="flex items-center justify-center border-2 border-dashed rounded-lg p-6 text-gray-400 mt-2">
            <FaImage className="text-2xl" />
          </div>
        )}
      </div>
      <label className="flex items-center gap-2">
        <input type="checkbox" name="completed" checked={task.completed} onChange={handleChange} />
        Completed
      </label>
      <button
        type="submit"
        className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
      >
        <FaPlus /> Add Task
      </button>
    </motion.form>
  );
};

export default TaskForm;
