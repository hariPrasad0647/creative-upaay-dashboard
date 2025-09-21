import { createSlice } from '@reduxjs/toolkit';

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: [],
  reducers: {
    addTask: (state, action) => {
      // payload madhe new task data asel
      state.push(action.payload);
    },
    moveTask: (state, action) => {
      const { taskId, newStatus } = action.payload;
      const task = state.find(t => t.id === taskId);
      if (task) {
        task.status = newStatus;
      }
    },

  },
});

export const { addTask, moveTask } = tasksSlice.actions;

export default tasksSlice.reducer;