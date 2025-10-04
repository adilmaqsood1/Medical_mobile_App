import { configureStore } from '@reduxjs/toolkit';
import symptomCheckerSlice from './slices/symptomCheckerSlice';
import drugLookupSlice from './slices/drugLookupSlice';
import diseaseSlice from './slices/diseaseSlice';
import chatbotSlice from './slices/chatbotSlice';
import vitalsSlice from './slices/vitalsSlice';

export const store = configureStore({
  reducer: {
    symptomChecker: symptomCheckerSlice,
    drugLookup: drugLookupSlice,
    disease: diseaseSlice,
    chatbot: chatbotSlice,
    vitals: vitalsSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;