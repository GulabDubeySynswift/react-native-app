import {configureStore} from '@reduxjs/toolkit';
import {baseApi} from '@api/baseApi';
import {rootReducer} from './rootReducer';

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(baseApi.middleware),
});

export type AppDispatch = typeof store.dispatch;

