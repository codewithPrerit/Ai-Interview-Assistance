import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TimerState } from '../../types';

const initialState: TimerState = {
  timeLeft: 0,
  isRunning: false,
  isPaused: false,
  totalTime: 0,
};

const timerSlice = createSlice({
  name: 'timer',
  initialState,
  reducers: {
    startTimer: (state, action: PayloadAction<number>) => {
      state.timeLeft = action.payload;
      state.totalTime = action.payload;
      state.isRunning = true;
      state.isPaused = false;
    },
    pauseTimer: (state) => {
      state.isPaused = true;
      state.isRunning = false;
    },
    resumeTimer: (state) => {
      state.isPaused = false;
      state.isRunning = true;
    },
    stopTimer: (state) => {
      state.isRunning = false;
      state.isPaused = false;
      state.timeLeft = 0;
    },
    tickTimer: (state) => {
      if (state.isRunning && !state.isPaused && state.timeLeft > 0) {
        state.timeLeft -= 1;
        if (state.timeLeft <= 0) {
          state.isRunning = false;
        }
      }
    },
    resetTimer: (state) => {
      state.timeLeft = state.totalTime;
      state.isRunning = false;
      state.isPaused = false;
    },
  },
});

export const {
  startTimer,
  pauseTimer,
  resumeTimer,
  stopTimer,
  tickTimer,
  resetTimer,
} = timerSlice.actions;

export default timerSlice.reducer;