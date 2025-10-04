import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { DiseaseState, Disease } from '../../types';
import { searchDisease } from '../../services/api';

const initialState: DiseaseState = {
  searchQuery: '',
  diseases: [],
  selectedDisease: null,
  loading: false,
  error: null,
};

export const lookupDisease = createAsyncThunk(
  'disease/lookupDisease',
  async (diseaseName: string) => {
    const response = await searchDisease(diseaseName);
    return response;
  }
);

const diseaseSlice = createSlice({
  name: 'disease',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    selectDisease: (state, action: PayloadAction<Disease>) => {
      state.selectedDisease = action.payload;
    },
    clearDiseaseSelection: (state) => {
      state.selectedDisease = null;
    },
    clearDiseases: (state) => {
      state.diseases = [];
      state.selectedDisease = null;
      state.searchQuery = '';
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(lookupDisease.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(lookupDisease.fulfilled, (state, action) => {
        state.loading = false;
        state.diseases = action.payload;
      })
      .addCase(lookupDisease.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to lookup disease information';
      });
  },
});

export const { 
  setSearchQuery, 
  selectDisease, 
  clearDiseaseSelection, 
  clearDiseases, 
  clearError 
} = diseaseSlice.actions;
export default diseaseSlice.reducer;