import { configureStore } from '@reduxjs/toolkit';
import vitalsReducer from './vitalsSlice';

export const store = configureStore({
  reducer: {
    vitals: vitalsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
