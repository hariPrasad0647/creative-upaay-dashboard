import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/tasksSlice';
import { Button, TextField } from '@mui/material';

const AddTaskForm = ({ status }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && description) {
      const newTask = {
        id: Date.now(), // Unique ID
        title,
        description,
        status, // 'todo', 'inprogress', 'done'
      };
      dispatch(addTask(newTask));
      setTitle('');
      setDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} fullWidth sx={{ mb: 1 }} />
      <TextField label="Description" value={description} onChange={(e) => setDescription(e.target.value)} fullWidth sx={{ mb: 1 }} />
      <Button type="submit" variant="contained">Add Task</Button>
    </form>
  );
};

export default AddTaskForm;