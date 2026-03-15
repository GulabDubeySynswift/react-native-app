import {baseApi} from './baseApi';
import {QUERY_TAGS} from '@config/constants';

export type ReminderRepeat = 'DAILY' | 'WEEKLY' | 'ONCE';

export interface Reminder {
  id: string;
  title: string;
  time: string;
  repeat: ReminderRepeat;
  enabled: boolean;
}

export interface UpsertReminderPayload {
  id?: string;
  title: string;
  time: string;
  repeat: ReminderRepeat;
}

export const reminderApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getReminders: builder.query<Reminder[], void>({
      query: () => '/reminders',
      providesTags: [QUERY_TAGS.REMINDER],
    }),
    upsertReminder: builder.mutation<Reminder, UpsertReminderPayload>({
      query: body => ({
        url: body.id ? `/reminders/${body.id}` : '/reminders',
        method: body.id ? 'PUT' : 'POST',
        body,
      }),
      invalidatesTags: [QUERY_TAGS.REMINDER],
    }),
    deleteReminder: builder.mutation<void, string>({
      query: id => ({
        url: `/reminders/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [QUERY_TAGS.REMINDER],
    }),
  }),
});

export const {
  useGetRemindersQuery,
  useUpsertReminderMutation,
  useDeleteReminderMutation,
} = reminderApi;

