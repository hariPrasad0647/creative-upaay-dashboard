import React, { useState } from 'react';
import { Grid, Box, Typography, Button, TextField, Select, MenuItem, LinearProgress } from '@mui/material';
import TaskCard from '../components/TaskCard';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

const columnStyle = {
  backgroundColor: '#F4F5F7',
  borderRadius: '12px',
  padding: '16px',
  minHeight: '80vh'
};

function Dashboard() {
  const [tasks, setTasks] = useState([
    { id: '1', title:'Brainstorming', desc:'Brainstorming brings team members diverse experience into play.', priority:'Low', comments:12, files:0, avatars:3, status:'todo'}
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const addTask = () => {
    if(newTitle.trim()==='') return;
    const newTask = {
      id: Date.now().toString(),
      title:newTitle,
      desc:newDesc,
      priority:'Low',
      comments:0,
      files:0,
      avatars:1,
      status:'todo'
    };
    setTasks([...tasks, newTask]);
    setNewTitle('');
    setNewDesc('');
  };

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if(!destination) return;

    const updatedTasks = Array.from(tasks);
    const [movedTask] = updatedTasks.splice(source.index,1);
    movedTask.status = destination.droppableId; // update status
    updatedTasks.splice(destination.index,0,movedTask);
    setTasks(updatedTasks);
  };

  const renderTaskCard = (task, index) => (
    <Draggable key={task.id} draggableId={task.id} index={index}>
      {(provided) => (
        <Box
          sx={{ mb: 2 }}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <TaskCard {...task} done={task.status==='done'} />
          <Select
            size="small"
            value={task.status}
            onChange={e=>{
              const updated = [...tasks];
              updated[index].status = e.target.value;
              setTasks(updated);
            }}
            fullWidth
          >
            <MenuItem value="todo">To Do</MenuItem>
            <MenuItem value="inprogress">In Progress</MenuItem>
            <MenuItem value="done">Done</MenuItem>
          </Select>
        </Box>
      )}
    </Draggable>
  );

  const filterTasks = (status) => tasks.filter(t=>t.status===status);

  const calculateProgress = () => {
    if(tasks.length===0) return 0;
    const doneCount = tasks.filter(t=>t.status==='done').length;
    return Math.round((doneCount / tasks.length) * 100);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
        Creative Upaay Dashboard
      </Typography>

      {/* Add Task */}
      <TextField 
        size="small" fullWidth sx={{mb:1}} 
        placeholder="Task title"
        value={newTitle}
        onChange={e=>setNewTitle(e.target.value)}
      />
      <TextField 
        size="small" fullWidth sx={{mb:1}} 
        placeholder="Task description"
        value={newDesc}
        onChange={e=>setNewDesc(e.target.value)}
      />
      <Button variant="contained" onClick={addTask} sx={{mb:2}}>Add Task</Button>

      {/* Progress Bar */}
      <Box sx={{ mb:3 }}>
        <Typography variant="subtitle1" sx={{ mb:1 }}>Progress</Typography>
        <LinearProgress variant="determinate" value={calculateProgress()} sx={{ height: 10, borderRadius: 5 }} />
        <Typography variant="body2" sx={{ mt:1, textAlign:'right' }}>{calculateProgress()}%</Typography>
      </Box>

      <DragDropContext onDragEnd={onDragEnd}>
        <Grid container spacing={3}>
          {['todo','inprogress','done'].map((col)=>{
            let title, color;
            if(col==='todo'){ title='To Do'; color='#635FC7'; }
            if(col==='inprogress'){ title='In Progress'; color='#FFA500'; }
            if(col==='done'){ title='Done'; color='#33B679'; }

            const colTasks = filterTasks(col);

            return (
              <Grid item xs={12} md={4} key={col}>
                <Droppable droppableId={col}>
                  {(provided) => (
                    <Box sx={columnStyle} ref={provided.innerRef} {...provided.droppableProps}>
                      <Box sx={{ height: '4px', width: '100%', backgroundColor: color, borderRadius: '4px', mb: 1 }} />
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#172B4D', mb: 2 }}>
                        {title}
                      </Typography>
                      {colTasks.map((task,index)=>renderTaskCard(task,tasks.indexOf(task)))}
                      {provided.placeholder}
                    </Box>
                  )}
                </Droppable>
              </Grid>
            );
          })}
        </Grid>
      </DragDropContext>
    </Box>
  );
}


export default Dashboard;
