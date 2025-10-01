import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InterviewSession, Question, Answer, ChatMessage } from '../../types';

interface InterviewState {
  currentSession: InterviewSession | null;
  chatMessages: ChatMessage[];
  currentAnswer: string;
  isWaitingForAI: boolean;
}

const initialState: InterviewState = {
  currentSession: null,
  chatMessages: [],
  currentAnswer: '',
  isWaitingForAI: false,
};

const interviewSlice = createSlice({
  name: 'interview',
  initialState,
  reducers: {
    startInterview: (state, action: PayloadAction<{ candidateId: string; questions: Question[] }>) => {
      state.currentSession = {
        candidateId: action.payload.candidateId,
        questions: action.payload.questions,
        currentQuestionIndex: 0,
        isActive: true,
        isPaused: false,
        startTime: new Date(),
      };
      state.chatMessages = [{
        id: `msg_${Date.now()}`,
        type: 'system',
        content: 'Welcome! Your interview will begin shortly. You will be asked 6 questions with varying difficulty levels.',
        timestamp: new Date(),
      }];
    },
    nextQuestion: (state) => {
      if (state.currentSession) {
        state.currentSession.currentQuestionIndex += 1;
        state.currentAnswer = '';

        if (state.currentSession.currentQuestionIndex >= state.currentSession.questions.length) {
          state.currentSession.isActive = false;
          state.currentSession.endTime = new Date();
        }
      }
    },
    pauseInterview: (state) => {
      if (state.currentSession) {
        state.currentSession.isPaused = true;
      }
    },
    resumeInterview: (state) => {
      if (state.currentSession) {
        state.currentSession.isPaused = false;
      }
    },
    endInterview: (state) => {
      if (state.currentSession) {
        state.currentSession.isActive = false;
        state.currentSession.endTime = new Date();
      }
    },
    setCurrentAnswer: (state, action: PayloadAction<string>) => {
      state.currentAnswer = action.payload;
    },
    addChatMessage: (state, action: PayloadAction<ChatMessage>) => {
      state.chatMessages.push(action.payload);
    },
    setWaitingForAI: (state, action: PayloadAction<boolean>) => {
      state.isWaitingForAI = action.payload;
    },
    clearInterview: (state) => {
      state.currentSession = null;
      state.chatMessages = [];
      state.currentAnswer = '';
      state.isWaitingForAI = false;
    },
  },
});

export const {
  startInterview,
  nextQuestion,
  pauseInterview,
  resumeInterview,
  endInterview,
  setCurrentAnswer,
  addChatMessage,
  setWaitingForAI,
  clearInterview,
} = interviewSlice.actions;

export default interviewSlice.reducer;