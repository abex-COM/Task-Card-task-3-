// src/components/TaskCard.jsx
import React from "react";

const TaskCard = ({ title, dueDate, completed, onToggle }) => {
  return (
    <div
      className={`border rounded-xl shadow-md p-4 mb-4 flex justify-between items-center ${
        completed ? "bg-green-100" : "bg-white"
      }`}
    >
      <div>
        <h2
          className={`text-lg font-semibold ${
            completed ? "line-through text-gray-500" : "text-gray-800"
          }`}
        >
          {title}
        </h2>
        <p className="text-sm text-gray-600">Due: {dueDate}</p>
      </div>
      <button
        onClick={onToggle}
        className={`px-4 py-2 rounded-lg ${
          completed
            ? "bg-gray-500 text-white hover:bg-gray-600"
            : "bg-green-600 text-white hover:bg-green-700"
        }`}
      >
        {completed ? "Undo" : "Complete"}
      </button>
    </div>
  );
};

export default TaskCard;
