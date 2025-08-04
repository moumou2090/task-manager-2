// src/App.js
import React, { useEffect, useState } from 'react';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import axios from 'axios';
import './index.css';

const App = () => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await axios.get('/api/tasks'); // تأكد أن هذا المسار صحيح في الباك
    setTasks(res.data);
  };

  const addTask = async (text) => {
    const res = await axios.post('/api/tasks', { text });
    setTasks([...tasks, res.data]);
  };

  const deleteTask = async (id) => {
    await axios.delete(`/api/tasks/${id}`);
    setTasks(tasks.filter((task) => task._id !== id));
  };

  const toggleTask = async (id) => {
    const task = tasks.find((t) => t._id === id);
    const updated = { ...task, completed: !task.completed };
    const res = await axios.put(`/api/tasks/${id}`, updated);
    setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container">
      <h1>Gestionnaire de Tâches</h1>
      <AddTask onAdd={addTask} />
      <TaskList tasks={tasks} onDelete={deleteTask} onToggle={toggleTask} />
    </div>
  );
};

export default App;
