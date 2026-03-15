import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import type {RootState} from '@store/rootReducer';
import {API_CONFIG} from '@config/apiConfig';
import {QUERY_TAGS} from '@config/constants';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_CONFIG.baseURL,
  prepareHeaders: (headers, {getState}) => {
    const state = getState() as RootState;
    const token = state.auth.accessToken;

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  },
});

const baseQueryWithLogger: typeof rawBaseQuery = async (args, api, extraOptions) => {

  console.log("=========== API REQUEST ===========");

    console.log("api request: ", args, api);
    console.log("API_CONFIG.baseURL: ", API_CONFIG.baseURL);


  // if (typeof args === "string") {
  //   console.log("URL:", args);
  // } else {
  //   console.log("URL:", args.url);
  //   console.log("METHOD:", args.method);
  //   console.log("BODY:", args.body);
  // }

  const result = await rawBaseQuery(args, api, extraOptions);

  console.log("=========== API RESPONSE ===========");
  console.log(result);

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  // baseQuery: fetchBaseQuery({
  //   baseUrl: API_CONFIG.baseURL,
  //   prepareHeaders: (headers, {getState}) => {
  //     const state = getState() as RootState;
  //     const token = state.auth.accessToken;
  //     if (token) {
  //       headers.set('Authorization', `Bearer ${token}`);
  //     }
  //     return headers;
  //   },
  // }),
  baseQuery: baseQueryWithLogger,
  tagTypes: [
    QUERY_TAGS.AUTH,
    QUERY_TAGS.USER,
    QUERY_TAGS.LEAVE,
    QUERY_TAGS.ATTENDANCE,
    QUERY_TAGS.PAYROLL,
    QUERY_TAGS.REMINDER,
    QUERY_TAGS.NOTIFICATION,
  ],
  endpoints: () => ({}),
});

