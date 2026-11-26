import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';

interface SelectionState {
  ids: string[];
}

const initialState: SelectionState = { ids: [] };

const selectionSlice = createSlice({
  name: 'selection',
  initialState,
  reducers: {
    toggleSelection: (state, action: PayloadAction<string>) => {
      const index = state.ids.indexOf(action.payload);
      if (index >= 0) {
        state.ids.splice(index, 1);
      } else {
        state.ids.push(action.payload);
      }
    },
  },
});

export const { toggleSelection } = selectionSlice.actions;
export default selectionSlice.reducer;

export const selectSelectedResourceIds = (state: RootState) => state.selection.ids;
export const selectSelectedResourceCount = (state: RootState) =>
  state.selection.ids.length;
