import {combineReducers} from '@reduxjs/toolkit';
import {baseApi} from '@api/baseApi';
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import leaveReducer from './slices/leaveSlice';
import attendanceReducer from './slices/attendanceSlice';
import payrollReducer from './slices/payrollSlice';
import reminderReducer from './slices/reminderSlice';
import uiReducer from './slices/uiSlice';

export const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  auth: authReducer,
  user: userReducer,
  leave: leaveReducer,
  attendance: attendanceReducer,
  payroll: payrollReducer,
  reminder: reminderReducer,
  ui: uiReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

