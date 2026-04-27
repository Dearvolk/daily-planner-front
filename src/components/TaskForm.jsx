import React, { useState } from 'react';

export default function TaskForm({ addTask }) {
  const [task, setTask] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('General');

  const handlesubmit = (e) => {
    e.preventDefault(); // Prevents page reload
  
      addTask({ text: task, priority, category, completed: false });
      setTask(''); // Clears input after adding
      setPriority('Medium'); 
      setCategory("General")
    
  };

  return (
    /* FIX: Added onSubmit to the form tag */
    <form onSubmit={handlesubmit}>
      <div id="inp">
        <input 
          type="text" 
          value={task} 
          placeholder='Enter your task' 
          value={task}
          onChange={(e) => setTask(e.target.value)} 
        />
        <span><button type='submit'>Add task</button></span>
      </div>

      <div id="btns">
        <select value={priority} onChange={(e) => setPriority(e.target.value)} value={priority}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select value={category} onChange={(e) => setCategory(e.target.value)} value={category}>
          <option value="General">General</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
        </select>
        <h1>{task} {category} {priority}</h1>
      </div>
    </form>
  );
}