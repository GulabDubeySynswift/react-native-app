import {baseApi} from './baseApi';
import {QUERY_TAGS} from '@config/constants';

export interface PayslipSummary {
  id: string;
  month: string;
  gross: number;
  net: number;
  currency: string;
}

export interface PayslipDetail {
  id: string;
  month: string;
  earnings: {label: string; amount: number}[];
  deductions: {label: string; amount: number}[];
  net: number;
  currency: string;
  pdfUrl?: string;
}

export const payrollApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getPayslips: builder.query<PayslipSummary[], void>({
      query: () => '/payroll/payslips',
      providesTags: [QUERY_TAGS.PAYROLL],
    }),
    getPayslipById: builder.query<PayslipDetail, string>({
      query: id => `/payroll/payslips/${id}`,
      providesTags: [QUERY_TAGS.PAYROLL],
    }),
  }),
});

export const {useGetPayslipsQuery, useGetPayslipByIdQuery} = payrollApi;

