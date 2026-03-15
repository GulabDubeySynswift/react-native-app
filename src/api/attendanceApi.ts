import {baseApi} from './baseApi';
import {QUERY_TAGS} from '@config/constants';

export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'ON_LEAVE';

export interface TodayAttendance {
  date: string;
  status: AttendanceStatus;
  clockInTime?: string;
  clockOutTime?: string;
  workHours?: number;
}

export interface AttendanceHistoryItem {
  date: string;
  status: AttendanceStatus;
  clockInTime?: string;
  clockOutTime?: string;
}

export interface ClockPayload {
  timestamp: string;
  location?: {
    lat: number;
    lng: number;
  };
}

export const attendanceApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getTodayAttendance: builder.query<TodayAttendance, void>({
      query: () => '/attendance/today',
      providesTags: [QUERY_TAGS.ATTENDANCE],
    }),
    clockIn: builder.mutation<void, ClockPayload>({
      query: body => ({
        url: '/attendance/clock-in',
        method: 'POST',
        body,
      }),
      invalidatesTags: [QUERY_TAGS.ATTENDANCE],
    }),
    clockOut: builder.mutation<void, ClockPayload>({
      query: body => ({
        url: '/attendance/clock-out',
        method: 'POST',
        body,
      }),
      invalidatesTags: [QUERY_TAGS.ATTENDANCE],
    }),
    getAttendanceHistory: builder.query<
      AttendanceHistoryItem[],
      {from: string; to: string}
    >({
      query: ({from, to}) => `/attendance/history?from=${from}&to=${to}`,
      providesTags: [QUERY_TAGS.ATTENDANCE],
    }),
  }),
});

export const {
  useGetTodayAttendanceQuery,
  useClockInMutation,
  useClockOutMutation,
  useGetAttendanceHistoryQuery,
} = attendanceApi;

