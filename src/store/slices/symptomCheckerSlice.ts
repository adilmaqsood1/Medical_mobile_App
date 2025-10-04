import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { SymptomCheckerState, Symptom, Condition } from '../../types';
import { checkSymptoms } from '../../services/api';

const initialState: SymptomCheckerState = {
  symptoms: [],
  selectedSymptoms: [],
  conditions: [],
  loading: false,
  error: null,
};

export const analyzeSymptoms = createAsyncThunk(
  'symptomChecker/analyzeSymptoms',
  async (symptoms: string[]) => {
    const response = await checkSymptoms(symptoms);
    return response;
  }
);

const symptomCheckerSlice = createSlice({
  name: 'symptomChecker',
  initialState,
  reducers: {
    addSymptom: (state, action: PayloadAction<string>) => {
      if (!state.selectedSymptoms.includes(action.payload)) {
        state.selectedSymptoms.push(action.payload);
      }
    },
    removeSymptom: (state, action: PayloadAction<string>) => {
      state.selectedSymptoms = state.selectedSymptoms.filter(
        symptom => symptom !== action.payload
      );
    },
    clearSymptoms: (state) => {
      state.selectedSymptoms = [];
      state.conditions = [];
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(analyzeSymptoms.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(analyzeSymptoms.fulfilled, (state, action) => {
        state.loading = false;
        state.conditions = action.payload;
      })
      .addCase(analyzeSymptoms.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to analyze symptoms';
      });
  },
});

export const { addSymptom, removeSymptom, clearSymptoms, clearError } = symptomCheckerSlice.actions;
export default symptomCheckerSlice.reducer;