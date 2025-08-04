import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AddTask from '../components/AddTask';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);

  // 
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('/api/tasks');
      setTasks(res.data);
    } catch (error) {
      console.error('Erreur fetch tâches:', error);
    }
  };

  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`/api/tasks/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
    } catch (error) {
      console.error('Erreur suppression tâche:', error);
      alert('Erreur lors de la suppression');
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Mes Tâches</h1>
      <AddTask onAdd={handleAddTask} />
      {tasks.length === 0 ? (
        <p>Aucune tâche pour le moment.</p>
      ) : (
        <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
          {tasks.map(task => (
            <li key={task._id} style={{ marginBottom: '10px' }}>
              {task.title}
              <button
                onClick={() => handleDeleteTask(task._id)}
                style={{
                  marginLeft: '15px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  padding: '5px 10px',
                  cursor: 'pointer',
                  borderRadius: '4px',
                }}
              >
                Supprimer
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Tasks;
