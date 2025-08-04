import React, { useState } from 'react';
import axios from 'axios';

const AddTask = ({ onAdd }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const res = await axios.post('/api/tasks', { title });
      onAdd(res.data); // نرسل المهمة الجديدة للـ parent
      setTitle('');
    } catch (error) {
      console.error('Erreur ajout tâche:', error);
      alert('Erreur lors de l’ajout de la tâche');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Ajouter une tâche..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: '8px', width: '300px', marginRight: '10px' }}
      />
      <button type="submit" style={{ padding: '8px 16px' }}>Ajouter</button>
    </form>
  );
};

export default AddTask;
