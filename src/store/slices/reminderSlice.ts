import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {Reminder} from '@api/reminderApi';

export interface ReminderState {
  reminders: Reminder[];
  loading: boolean;
  error?: string | null;
}

const initialState: ReminderState = {
  reminders: [],
  loading: false,
  error: null,
};

const reminderSlice = createSlice({
  name: 'reminder',
  initialState,
  reducers: {
    setReminderLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setReminders(state, action: PayloadAction<Reminder[]>) {
      state.reminders = action.payload;
    },
    setReminderError(state, action: PayloadAction<string | null | undefined>) {
      state.error = action.payload ?? null;
    },
  },
});

export const {setReminderLoading, setReminders, setReminderError} =
  reminderSlice.actions;

export default reminderSlice.reducer;

