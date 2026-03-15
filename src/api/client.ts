import axios from 'axios';
import {API_CONFIG} from '@config/apiConfig';
import {getAccessToken, handleUnauthorized} from '@services/authService';

export const apiClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(async config => {
  const token = await getAccessToken();
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }
  return config;
});

apiClient.interceptors.response.use(
  response => response,
  async error => {
    console.log("error response...", error)
    if (error?.response?.status === 401) {
      await handleUnauthorized();
    }
    return Promise.reject(error);
  },
);

