import {baseApi} from './baseApi';
import {API_CONFIG} from '@config/apiConfig';

export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  role: ChatRole;
  content: string;
}

export interface AiChatRequest {
  employeeId: string;
  workspaceId: string;
  messages: ChatMessage[];
}

export interface AiChatResponse {
  id: string;
  message: ChatMessage;
}

export const aiChatApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    sendAiMessage: builder.mutation<AiChatResponse, AiChatRequest>({
      query: body => ({
        url: `${API_CONFIG.aiBaseURL}/ai/chat`,
        method: 'POST',
        body,
      }),
    }),
  }),
  overrideExisting: false,
});

export const {useSendAiMessageMutation} = aiChatApi;

