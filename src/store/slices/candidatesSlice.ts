import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Candidate } from '../../types';

interface CandidatesState {
  candidates: Candidate[];
  selectedCandidate: Candidate | null;
  searchTerm: string;
  sortBy: 'name' | 'score' | 'date';
  sortOrder: 'asc' | 'desc';
  filter: 'all' | 'not-started' | 'in-progress' | 'completed';
}

const initialState: CandidatesState = {
  candidates: [],
  selectedCandidate: null,
  searchTerm: '',
  sortBy: 'date',
  sortOrder: 'desc',
  filter: 'all',
};

const candidatesSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    addCandidate: (state, action: PayloadAction<Candidate>) => {
      state.candidates.push(action.payload);
    },
    updateCandidate: (state, action: PayloadAction<Candidate>) => {
      const index = state.candidates.findIndex(c => c.id === action.payload.id);
      if (index !== -1) {
        state.candidates[index] = action.payload;
      }
    },
    deleteCandidate: (state, action: PayloadAction<string>) => {
      state.candidates = state.candidates.filter(c => c.id !== action.payload);
    },
    selectCandidate: (state, action: PayloadAction<string>) => {
      state.selectedCandidate = state.candidates.find(c => c.id === action.payload) || null;
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    setSortBy: (state, action: PayloadAction<'name' | 'score' | 'date'>) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action: PayloadAction<'asc' | 'desc'>) => {
      state.sortOrder = action.payload;
    },
    setFilter: (state, action: PayloadAction<'all' | 'not-started' | 'in-progress' | 'completed'>) => {
      state.filter = action.payload;
    },
    clearSelection: (state) => {
      state.selectedCandidate = null;
    },
  },
});

export const {
  addCandidate,
  updateCandidate,
  deleteCandidate,
  selectCandidate,
  setSearchTerm,
  setSortBy,
  setSortOrder,
  setFilter,
  clearSelection,
} = candidatesSlice.actions;

export default candidatesSlice.reducer;