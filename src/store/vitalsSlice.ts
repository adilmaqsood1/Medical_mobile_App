import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { VitalEntry } from '../types';

interface VitalsState {
  entries: VitalEntry[];
}

const initialState: VitalsState = {
  entries: [],
};

const vitalsSlice = createSlice({
  name: 'vitals',
  initialState,
  reducers: {
    addVitalEntry: (state, action: PayloadAction<VitalEntry>) => {
      state.entries.unshift(action.payload);
    },
    deleteVitalEntry: (state, action: PayloadAction<string>) => {
      state.entries = state.entries.filter(e => e.id !== action.payload);
    },
    updateVitalEntry: (state, action: PayloadAction<VitalEntry>) => {
      const index = state.entries.findIndex(e => e.id === action.payload.id);
      if (index !== -1) {
        state.entries[index] = action.payload;
      }
    },
  },
});

export const { addVitalEntry, deleteVitalEntry, updateVitalEntry } = vitalsSlice.actions;
export default vitalsSlice.reducer;
