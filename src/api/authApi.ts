import {baseApi} from './baseApi';
import {QUERY_TAGS} from '@config/constants';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'EMPLOYEE' | 'MANAGER' | 'ADMIN';
  employeeCode: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  // deviceId: string;
  // deviceType: 'android' | 'ios';
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface RefreshRequest {
  refreshToken: string;
}

export interface RefreshResponse {
  accessToken: string;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: body => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
      invalidatesTags: [QUERY_TAGS.AUTH, QUERY_TAGS.USER],
    }),
    refreshToken: builder.mutation<RefreshResponse, RefreshRequest>({
      query: body => ({
        url: '/auth/refresh',
        method: 'POST',
        body,
      }),
      invalidatesTags: [QUERY_TAGS.AUTH],
    }),
    logout: builder.mutation<void, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: [QUERY_TAGS.AUTH, QUERY_TAGS.USER],
    }),
  }),
});

export const {useLoginMutation, useRefreshTokenMutation, useLogoutMutation} =
  authApi;

