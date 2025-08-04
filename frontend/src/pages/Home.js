import React, { useEffect, useState } from 'react';
import API from '../services/api';
import TaskCard from '../components/TaskCard';
import AddTaskForm from '../components/AddTaskForm';

const Home = () => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const token = localStorage.getItem('token');
    try {
      const res = await API.get('/tasks', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err.response?.data?.message || err.message);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleTaskAdded = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  return (
    <div>
      <h1>My Tasks</h1>
      <AddTaskForm onTaskAdded={handleTaskAdded} />
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} />
      ))}
    </div>
  );
};

export default Home;
