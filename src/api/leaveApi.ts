import {baseApi} from './baseApi';
import {QUERY_TAGS} from '@config/constants';

export interface LeaveBalance {
  annual: number;
  sick: number;
  casual: number;
}

export type LeaveStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';

export interface LeaveRequest {
  id: string;
  type: string;
  startDate: string;
  endDate: string;
  days: number;
  status: LeaveStatus;
  reason: string;
  approver: string;
}

export interface CreateLeaveRequestPayload {
  type: string;
  startDate: string;
  endDate: string;
  reason: string;
}

export const leaveApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getLeaveBalance: builder.query<LeaveBalance, void>({
      query: () => '/leave/balance',
      providesTags: [QUERY_TAGS.LEAVE],
    }),
    getLeaveRequests: builder.query<LeaveRequest[], void>({
      query: () => '/leave/requests',
      providesTags: [QUERY_TAGS.LEAVE],
    }),
    createLeaveRequest: builder.mutation<
      LeaveRequest,
      CreateLeaveRequestPayload
    >({
      query: body => ({
        url: '/leave/requests',
        method: 'POST',
        body,
      }),
      invalidatesTags: [QUERY_TAGS.LEAVE],
    }),
  }),
});

export const {
  useGetLeaveBalanceQuery,
  useGetLeaveRequestsQuery,
  useCreateLeaveRequestMutation,
} = leaveApi;

