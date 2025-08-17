import React, { useState } from "react";
import {
  FaEdit,
  FaTrash,
  FaSave,
  FaTimes,
  FaImage,
} from "react-icons/fa";
import { motion } from "framer-motion";

const TaskCard = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState({ ...task });
  const [imagePreview, setImagePreview] = useState(null);
  const [imageError, setImageError] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.match("image.*")) {
      setEditedTask({ ...editedTask, image: file });
      setImagePreview(URL.createObjectURL(file));
      setImageError(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditedTask({
      ...editedTask,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleUpdate = async () => {
    const formData = new FormData();
    formData.append("title", editedTask.title);
    formData.append("description", editedTask.description);
    formData.append("completed", editedTask.completed);
    if (editedTask.image && typeof editedTask.image !== "string") {
      formData.append("image", editedTask.image);
    }
    await onUpdate(editedTask.id, formData);
    setIsEditing(false);
    setImagePreview(null);
  };

  const handleCancel = () => {
    setEditedTask({ ...task });
    setIsEditing(false);
    setImagePreview(null);
    setImageError(false);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all p-4 flex flex-col justify-between"
    >
      {isEditing ? (
        <div className="space-y-3">
          <input
            type="text"
            name="title"
            value={editedTask.title}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
            placeholder="Task Title"
          />
          <textarea
            name="description"
            value={editedTask.description}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
            placeholder="Task Description"
          />
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {(imagePreview || editedTask.image) && !imageError ? (
            <img
              src={imagePreview || `http://127.0.0.1:8000${editedTask.image}`}
              alt="Preview"
              className="w-full h-40 object-cover rounded-lg"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex items-center justify-center border-2 border-dashed rounded-lg p-6 text-gray-400">
              <FaImage className="text-2xl" /> <span className="ml-2">No Image</span>
            </div>
          )}
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="completed"
              checked={editedTask.completed}
              onChange={handleChange}
            />
            <span>Completed</span>
          </label>
          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg"
            >
              <FaSave /> Save
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-lg"
            >
              <FaTimes /> Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          {task.image && !imageError ? (
            <img
              src={task.image.startsWith("http") ? task.image : `http://127.0.0.1:8000${task.image}`}
              alt={task.title}
              className="w-full h-40 object-cover rounded-lg"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="flex items-center justify-center h-40 bg-gray-200 dark:bg-gray-700 rounded-lg">
              <FaImage className="text-3xl text-gray-500" />
            </div>
          )}
          <h3 className="text-lg font-semibold mt-2">{task.title}</h3>
          <p className="text-gray-600 dark:text-gray-300">
            {task.description || <em>No description provided</em>}
          </p>
          <span
            className={`inline-block px-2 py-1 rounded-full text-xs font-semibold mt-2 ${
              task.completed ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"
            }`}
          >
            {task.completed ? "Completed" : "Pending"}
          </span>
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setIsEditing(true)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
            >
              <FaEdit /> Edit
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg"
            >
              <FaTrash /> Delete
            </button>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default TaskCard;
