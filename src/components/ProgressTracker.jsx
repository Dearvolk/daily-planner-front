import React from 'react'

// MAKE SURE 'export default' IS HERE
export default function ProgressTracker({ tasks }) {
  const taskList = Array.isArray(tasks) ? tasks : [];
  const completedTasks = taskList.filter((t) => t.completed).length;
  const totalTasks = taskList.length;
  const percentage = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

  return (
    <div className='progress-tracker'>
      <p>{completedTasks} out of {totalTasks} tasks completed</p>
      <div className='progress-bar' style={{ background: '#eee', height: '10px' }}>
        <div className='progress' style={{ 
          width: `${percentage}%`, 
          background: '#4caf50', 
          height: '100%' 
        }}></div>
      </div>
    </div>
  )
}