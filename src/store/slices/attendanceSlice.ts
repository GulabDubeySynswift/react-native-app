import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {
  TodayAttendance,
  AttendanceHistoryItem,
} from '@api/attendanceApi';

export interface AttendanceState {
  todayRecord: TodayAttendance | null;
  history: AttendanceHistoryItem[];
  loading: boolean;
  error?: string | null;
}

const initialState: AttendanceState = {
  todayRecord: null,
  history: [],
  loading: false,
  error: null,
};

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState,
  reducers: {
    setAttendanceLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setTodayAttendance(state, action: PayloadAction<TodayAttendance | null>) {
      state.todayRecord = action.payload;
    },
    setAttendanceHistory(
      state,
      action: PayloadAction<AttendanceHistoryItem[]>,
    ) {
      state.history = action.payload;
    },
    setAttendanceError(state, action: PayloadAction<string | null | undefined>) {
      state.error = action.payload ?? null;
    },
  },
});

export const {
  setAttendanceLoading,
  setTodayAttendance,
  setAttendanceHistory,
  setAttendanceError,
} = attendanceSlice.actions;

export default attendanceSlice.reducer;

