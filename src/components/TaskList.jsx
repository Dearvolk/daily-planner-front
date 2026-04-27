import React from 'react';

export default function TaskList({ tasks, updateTask, deleteTask }) {
  
  // Helper to toggle completion status
  const toggleComplete = (index) => {
    // Safety check to ensure the task exists at that index
    if (!tasks || !tasks[index]) return;

    const updatedTask = { 
      ...tasks[index], 
      completed: !tasks[index].completed 
    };
    updateTask(updatedTask, index);
  };

  // 1. Safety Check: If tasks is undefined or not an array, show a loading message
  if (!Array.isArray(tasks)) {
    return <p className="loading">Loading tasks or server is offline...</p>;
  }

  // 2. Empty State: If tasks is an empty array
  if (tasks.length === 0) {
    return <p className="empty-msg">No tasks found. Add one above!</p>;
  }

  return (
    <ul className='task-list'>
      {tasks.map((task, index) => (
        <li key={task.id || index} className="task-item">
          <div className="task-info">
            <span 
              style={{ 
                textDecoration: task.completed ? 'line-through' : 'none',
                color: task.completed ? '#888' : '#000'
              }}
            >
              {task.text}
            </span>
            <br />
            <small className="task-meta">
              ({task.priority} | {task.category})
            </small>
          </div>
          
          <div className="task-actions">
            <button 
              className="btn-complete"
              onClick={() => toggleComplete(index)}
            >
              {task.completed ? "Undo" : "Complete"}
            </button>
            
            <button 
              className="btn-delete"
              onClick={() => deleteTask(index)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  ); 
}