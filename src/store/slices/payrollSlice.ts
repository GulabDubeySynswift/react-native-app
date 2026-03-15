import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {PayslipSummary, PayslipDetail} from '@api/payrollApi';

export interface PayrollState {
  payslips: PayslipSummary[];
  selectedPayslip?: PayslipDetail | null;
  loading: boolean;
  error?: string | null;
}

const initialState: PayrollState = {
  payslips: [],
  selectedPayslip: null,
  loading: false,
  error: null,
};

const payrollSlice = createSlice({
  name: 'payroll',
  initialState,
  reducers: {
    setPayrollLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setPayslips(state, action: PayloadAction<PayslipSummary[]>) {
      state.payslips = action.payload;
    },
    setSelectedPayslip(state, action: PayloadAction<PayslipDetail | null>) {
      state.selectedPayslip = action.payload;
    },
    setPayrollError(state, action: PayloadAction<string | null | undefined>) {
      state.error = action.payload ?? null;
    },
  },
});

export const {
  setPayrollLoading,
  setPayslips,
  setSelectedPayslip,
  setPayrollError,
} = payrollSlice.actions;

export default payrollSlice.reducer;

