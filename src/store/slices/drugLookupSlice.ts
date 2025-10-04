import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { DrugLookupState, Drug } from '../../types';
import { searchDrug } from '../../services/api';

const initialState: DrugLookupState = {
  searchQuery: '',
  drugs: [],
  selectedDrug: null,
  loading: false,
  error: null,
};

export const lookupDrug = createAsyncThunk(
  'drugLookup/lookupDrug',
  async (drugName: string) => {
    const response = await searchDrug(drugName);
    return response;
  }
);

const drugLookupSlice = createSlice({
  name: 'drugLookup',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    selectDrug: (state, action: PayloadAction<Drug>) => {
      state.selectedDrug = action.payload;
    },
    clearDrugSelection: (state) => {
      state.selectedDrug = null;
    },
    clearDrugs: (state) => {
      state.drugs = [];
      state.selectedDrug = null;
      state.searchQuery = '';
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(lookupDrug.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(lookupDrug.fulfilled, (state, action) => {
        state.loading = false;
        state.drugs = action.payload;
      })
      .addCase(lookupDrug.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to lookup drug information';
      });
  },
});

export const { 
  setSearchQuery, 
  selectDrug, 
  clearDrugSelection, 
  clearDrugs, 
  clearError 
} = drugLookupSlice.actions;
export default drugLookupSlice.reducer;