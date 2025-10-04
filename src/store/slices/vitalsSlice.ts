import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { VitalsState, VitalReading } from '../../types';
import { saveVitalReading, loadVitalReadings } from '../../services/storage';

const initialState: VitalsState = {
  readings: [],
  loading: false,
  error: null,
};

export const loadVitals = createAsyncThunk(
  'vitals/loadVitals',
  async () => {
    const readings = await loadVitalReadings();
    return readings;
  }
);

export const saveVital = createAsyncThunk(
  'vitals/saveVital',
  async (reading: Omit<VitalReading, 'id'>) => {
    const newReading: VitalReading = {
      ...reading,
      id: Date.now().toString(),
    };
    await saveVitalReading(newReading);
    return newReading;
  }
);

const vitalsSlice = createSlice({
  name: 'vitals',
  initialState,
  reducers: {
    addReading: (state, action: PayloadAction<VitalReading>) => {
      state.readings.push(action.payload);
    },
    removeReading: (state, action: PayloadAction<string>) => {
      state.readings = state.readings.filter(reading => reading.id !== action.payload);
    },
    clearReadings: (state) => {
      state.readings = [];
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadVitals.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadVitals.fulfilled, (state, action) => {
        state.loading = false;
        state.readings = action.payload;
      })
      .addCase(loadVitals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load vital readings';
      })
      .addCase(saveVital.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(saveVital.fulfilled, (state, action) => {
        state.loading = false;
        state.readings.push(action.payload);
      })
      .addCase(saveVital.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to save vital reading';
      });
  },
});

export const { addReading, removeReading, clearReadings, clearError } = vitalsSlice.actions;
export default vitalsSlice.reducer;