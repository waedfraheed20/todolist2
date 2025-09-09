import React, { useState, useEffect } from "react";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem("todo_tasks_v1");
      return raw ? JSON.parse(raw) : [
        { id: 1, text: "First task", done: false },
        { id: 2, text: "Completed task", done: true }
      ];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("todo_tasks_v1", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    const text = window.prompt("Enter task");
    if (text && text.trim()) {
      setTasks((p) => [...p, { id: Date.now(), text: text.trim(), done: false }]);
    }
  };

  const toggleTask = (id) =>
    setTasks((p) => p.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTask = (id) => setTasks((p) => p.filter((t) => t.id !== id));

  const clearTasks = () => {
    if (tasks.length === 0) return;
    if (window.confirm("Clear all tasks?")) setTasks([]);
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "Active") return !t.done;
    if (filter === "Done") return t.done;
    return true;
  });

  return (
    <div className="page">
      {/* زر الإضافة */}
      <button className="fab" onClick={addTask}>+</button>

      {/* الفلاتر مع عداد لكل فلتر */}
      <div className="filters">
        {["All", "Active", "Done"].map((f) => {
          let count = 0;
          if (f === "All") count = tasks.length;
          if (f === "Active") count = tasks.filter(t => !t.done).length;
          if (f === "Done") count = tasks.filter(t => t.done).length;

          return (
            <button
              key={f}
              className={`pill ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f} ({count})
            </button>
          );
        })}
      </div>

      {/* قائمة المهام */}
      <div className="list">
        {filteredTasks.map((task, index) => (
          <div key={task.id} className={`item ${task.done ? "done" : ""}`}>
            <label className="radio">
              <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
              <div className="dot"></div>
            </label>

            {/* الرقم التسلسلي */}
            <span className="count">{index + 1}.</span>

            {/* نص المهمة */}
            <div className="text">{task.text}</div>

            <button className="delete" onClick={() => deleteTask(task.id)}>
              &times;
            </button>
          </div>
        ))}
      </div>

      {/* رسالة إذا القائمة فاضية */}
      {filteredTasks.length === 0 && <div className="empty">No tasks yet</div>}

      {/* زر تفريغ كل المهام */}
      <button className="trash" onClick={clearTasks}>&#128465;</button>
    </div>
  );
}
