import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import createIdbStorage from 'redux-persist-indexeddb-storage';
import { combineReducers } from '@reduxjs/toolkit';

// Import slices
import interviewSlice from './slices/interviewSlice';
import candidatesSlice from './slices/candidatesSlice';
import uiSlice from './slices/uiSlice';
import timerSlice from './slices/timerSlice';

// IndexedDB storage configuration
const idbStorage = createIdbStorage({
  name: 'AIInterviewDB',
  version: 1,
});

// Persist configuration
const persistConfig = {
  key: 'root',
  storage: idbStorage,
  whitelist: ['candidates', 'interview'], // Only persist these slices
  blacklist: ['ui'], // Don't persist UI state
};

// Root reducer
const rootReducer = combineReducers({
  interview: interviewSlice,
  candidates: candidatesSlice,
  ui: uiSlice,
  timer: timerSlice,
});

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        ignoredPaths: ['register', 'rehydrate'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

// Create persistor
export const persistor = persistStore(store);

// Export types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;