import React from 'react';
import { Box, Typography } from '@mui/material';

function TaskCard({ title, desc, done }) {
  return (
    <Box sx={{
      p:2,
      borderRadius:'8px',
      mb:1,
      border:'1px solid #ccc',
      backgroundColor: done ? '#a8e6a1' : '#fff'
    }}>
      <Typography variant="subtitle1" sx={{fontWeight:'bold'}}>{title}</Typography>
      <Typography variant="body2">{desc}</Typography>
    </Box>
  );
}

export default TaskCard;
