"use client";
import { useState } from "react";
import "./agents.css";

export default function AgentsPage() {
  const [tasks, setTasks] = useState<string[]>([]);
  const [taskInput, setTaskInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function addTask() {
    if (!taskInput) return;
    setLoading(true);

    try {
      const res = await fetch("/api/agents", {
        method: "POST",
        body: JSON.stringify({ task: taskInput }),
      });
      const data = await res.json();
      setTasks((prev) => [...prev, data.result || taskInput]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setTaskInput("");
    }
  }

  return (
    <div className="agents-container">
      <div className="agents-content">
        <header className="agents-header">
          <h1 className="agents-title">Autonomous Agents</h1>
          <p className="agents-subtitle">
            Create and manage autonomous AI agents to handle complex workflows and tasks
          </p>
        </header>

        <div className="agents-input-section">
          <div className="input-group">
            <input
              type="text"
              className="agents-input"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              placeholder="Enter a task for the agent..."
              onKeyDown={(e) => e.key === 'Enter' && !loading && addTask()}
            />
            <button 
              className="agents-button"
              onClick={addTask}
              disabled={loading || !taskInput.trim()}
            >
              {loading ? "Processing..." : "Add Task"}
            </button>
          </div>
        </div>

        <div className="tasks-list">
          {tasks.length > 0 ? (
            tasks.map((task, index) => (
              <div key={index} className="task-item">
                <div className="task-content">{task}</div>
              </div>
            ))
          ) : (
            <div className="empty-tasks">
              <div className="empty-icon">🤖</div>
              <p>No tasks yet. Add your first task to get started!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}