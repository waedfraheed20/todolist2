import React, { useState, useEffect } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");

  // جلب المهام من PHP
  useEffect(() => {
    fetch("http://localhost/myapp/tasks.php")
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  // إضافة مهمة جديدة
  const addTask = () => {
    const text = window.prompt("Enter task");
    if (text && text.trim()) {
      fetch("http://localhost/myapp/tasks.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.trim(), done: false })
      })
        .then(res => res.json())
        .then((data) => {
          setTasks((p) => [...p, { id: data.id, text: text.trim(), done: false }]);
        });
    }
  };

  // تبديل حالة المهمة (Done / Active)
  const toggleTask = (id) =>
    setTasks((p) => p.map(t => t.id === id ? { ...t, done: !t.done } : t));

  // حذف مهمة واحدة
  const deleteTask = (id) => {
    fetch(`http://localhost/myapp/tasks.php?id=${id}`, { method: "DELETE" })
      .then(res => res.json())
      .then(() => setTasks((p) => p.filter(t => t.id !== id)));
  };

  // حذف كل المهام
  const clearTasks = () => {
    if (tasks.length === 0) return;
    if (!window.confirm("Clear all tasks?")) return;

    Promise.all(
      tasks.map(task =>
        fetch(`http://localhost/myapp/tasks.php?id=${task.id}`, { method: "DELETE" })
      )
    ).then(() => setTasks([]));
  };

  // فلترة المهام حسب الحالة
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
        {["All", "Active", "Done"].map(f => {
          const count = f === "All" ? tasks.length : f === "Active" ? tasks.filter(t=>!t.done).length : tasks.filter(t=>t.done).length;
          return (
            <button key={f} className={`pill ${filter===f?"active":""}`} onClick={()=>setFilter(f)}>
              {f} ({count})
            </button>
          );
        })}
      </div>

      {/* قائمة المهام */}
      <div className="list">
        {filteredTasks.map((task,index)=>(
          <div key={task.id} className={`item ${task.done ? "done":""}`}>
            <label className="radio">
              <input type="checkbox" checked={task.done} onChange={()=>toggleTask(task.id)} />
              <div className="dot"></div>
            </label>
            <span className="count">{index+1}.</span>
            <div className="text">{task.text}</div>
            <button className="delete" onClick={()=>deleteTask(task.id)}>&times;</button>
          </div>
        ))}
      </div>

      {/* رسالة إذا القائمة فاضية */}
      {filteredTasks.length===0 && <div className="empty">No tasks yet</div>}

      {/* زر تفريغ كل المهام */}
      <button className="trash" onClick={clearTasks}>&#128465;</button>
    </div>
  );
}
