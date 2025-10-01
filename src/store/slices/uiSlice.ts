import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  currentTab: 'interviewee' | 'interviewer';
  isLoading: boolean;
  error: string | null;
  showWelcomeBack: boolean;
  darkMode: boolean;
}

const initialState: UIState = {
  currentTab: 'interviewee',
  isLoading: false,
  error: null,
  showWelcomeBack: false,
  darkMode: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setCurrentTab: (state, action: PayloadAction<'interviewee' | 'interviewer'>) => {
      state.currentTab = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setShowWelcomeBack: (state, action: PayloadAction<boolean>) => {
      state.showWelcomeBack = action.payload;
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setCurrentTab,
  setLoading,
  setError,
  setShowWelcomeBack,
  toggleDarkMode,
  clearError,
} = uiSlice.actions;

export default uiSlice.reducer;