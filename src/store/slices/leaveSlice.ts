import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {LeaveBalance, LeaveRequest} from '@api/leaveApi';

export interface LeaveState {
  balance: LeaveBalance | null;
  leaves: LeaveRequest[];
  selectedLeave?: LeaveRequest | null;
  loading: boolean;
  error?: string | null;
}

const initialState: LeaveState = {
  balance: null,
  leaves: [],
  selectedLeave: null,
  loading: false,
  error: null,
};

const leaveSlice = createSlice({
  name: 'leave',
  initialState,
  reducers: {
    setLeaveLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setLeaveBalance(state, action: PayloadAction<LeaveBalance | null>) {
      state.balance = action.payload;
    },
    setLeaves(state, action: PayloadAction<LeaveRequest[]>) {
      state.leaves = action.payload;
    },
    setSelectedLeave(state, action: PayloadAction<LeaveRequest | null>) {
      state.selectedLeave = action.payload;
    },
    setLeaveError(state, action: PayloadAction<string | null | undefined>) {
      state.error = action.payload ?? null;
    },
  },
});

export const {
  setLeaveLoading,
  setLeaveBalance,
  setLeaves,
  setSelectedLeave,
  setLeaveError,
} = leaveSlice.actions;

export default leaveSlice.reducer;

