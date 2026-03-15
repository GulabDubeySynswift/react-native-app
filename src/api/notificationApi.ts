import {baseApi} from './baseApi';
import {QUERY_TAGS} from '@config/constants';

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  type: string;
  createdAt: string;
  read: boolean;
}

export interface MarkReadPayload {
  ids: string[];
}

export const notificationApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getNotifications: builder.query<NotificationItem[], void>({
      query: () => '/notifications',
      providesTags: [QUERY_TAGS.NOTIFICATION],
    }),
    markNotificationsRead: builder.mutation<void, MarkReadPayload>({
      query: body => ({
        url: '/notifications/mark-read',
        method: 'POST',
        body,
      }),
      invalidatesTags: [QUERY_TAGS.NOTIFICATION],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useMarkNotificationsReadMutation,
} = notificationApi;

