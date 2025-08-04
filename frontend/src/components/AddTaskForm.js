import React, { useState } from 'react';
import API from '../services/api';

const AddTaskForm = ({ onTaskAdded }) => {
  const [form, setForm] = useState({ title: '', description: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const res = await API.post('/tasks', form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      onTaskAdded(res.data);
      setForm({ title: '', description: '' }); // reset form
    } catch (err) {
      console.error(err.response?.data?.message || err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        required
      />
      <button type="submit">Add Task</button>
    </form>
  );
};

export default AddTaskForm;
