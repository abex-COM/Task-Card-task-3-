// src/pages/Tasks.jsx
import { useState } from "react";
import TaskCard from "../components/TaskCard";

const Tasks = () => {
  const [tasks, setTasks] = useState([
    {
      title: "Read Quran - Surah Al-Baqarah",
      dueDate: "2025-09-02",
      completed: false,
    },
    {
      title: "Complete React Assignment",
      dueDate: "2025-09-03",
      completed: false,
    },
  ]);

  const [newTask, setNewTask] = useState("");
  const [dueDate, setDueDate] = useState("");

  const addTask = () => {
    if (!newTask || !dueDate) return;
    setTasks([...tasks, { title: newTask, dueDate, completed: false }]);
    setNewTask("");
    setDueDate("");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Tasks</h1>

      {/* Add Task Form */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Task title"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="border rounded-lg px-3 py-2 w-1/2"
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="border rounded-lg px-3 py-2"
        />
        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Add Task
        </button>
      </div>

      {/* Task List */}
      {tasks.map((task, index) => (
        <TaskCard
          key={index}
          title={task.title}
          dueDate={task.dueDate}
          completed={task.completed}
          onToggle={() => {
            const updated = [...tasks];
            updated[index].completed = !updated[index].completed;
            setTasks(updated);
          }}
        />
      ))}
    </div>
  );
};

export default Tasks;
