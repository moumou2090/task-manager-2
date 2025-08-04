// src/components/TaskItem.js
import React from 'react';

const TaskItem = ({ task, onDelete, onToggle }) => {
  return (
    <div
      className={`task-item ${task.completed ? 'completed' : ''}`}
      onClick={() => onToggle(task._id)}
    >
      <span>{task.text}</span>
      <button onClick={(e) => {
        e.stopPropagation();
        onDelete(task._id);
      }}>
        Supprimer
      </button>
    </div>
  );
};

export default TaskItem;
