import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface UiState {
  globalLoading: boolean;
  toastMessage?: string | null;
  unreadNotificationCount: number;
}

const initialState: UiState = {
  globalLoading: false,
  toastMessage: null,
  unreadNotificationCount: 0,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setGlobalLoading(state, action: PayloadAction<boolean>) {
      state.globalLoading = action.payload;
    },
    setToastMessage(state, action: PayloadAction<string | null | undefined>) {
      state.toastMessage = action.payload ?? null;
    },
    setUnreadNotificationCount(state, action: PayloadAction<number>) {
      state.unreadNotificationCount = action.payload;
    },
  },
});

export const {
  setGlobalLoading,
  setToastMessage,
  setUnreadNotificationCount,
} = uiSlice.actions;

export default uiSlice.reducer;

