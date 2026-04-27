import React, { useState, useEffect } from 'react';
import ProgressTracker from './components/ProgressTracker';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

import './Style.css';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const API_URL = 'http://localhost:4000/tasks';

  // 1. GET: Load tasks from JSON Server on startup
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error("Could not fetch tasks:", err));
  }, []);

  // 2. POST: Add a new task to the server
  const addTask = (task) => {
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    })
      .then((res) => res.json())
      .then((newTask) => {
        setTasks([...tasks, newTask]);
      });
  };

  // 3. PUT: Update an existing task
  const updateTask = (updatedTask, index) => {
    // JSON Server uses the 'id' to find which item to update
    const taskId = tasks[index].id;
    
    fetch(`${API_URL}/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedTask),
    })
      .then((res) => res.json())
      .then((data) => {
        const newTasks = [...tasks];
        newTasks[index] = data;
        setTasks(newTasks);
      });
  };

  // 4. DELETE: Remove a task from the server
  const deleteTask = (index) => {
    const taskId = tasks[index].id;

    fetch(`${API_URL}/${taskId}`, {
      method: 'DELETE',
    })
      .then(() => {
        setTasks(tasks.filter((_, i) => i !== index));
      });
  };

  return (
    <div className='App'>
    
      <header>
        <h1 className='title'>Daily Life Planner</h1>
        <p className='tagline'>"Achieving goals and maintaining focus"</p>
      </header>
      
      <TaskForm addTask={addTask} />
      
      <TaskList 
        tasks={tasks} 
        updateTask={updateTask} 
        deleteTask={deleteTask} 
      />
      
      <ProgressTracker tasks={tasks} />
      

    </div>
  );
}