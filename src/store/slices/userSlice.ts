import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import type {User} from '@api/authApi';

export interface UserPreferences {
  language: 'en' | 'hi';
  theme: 'light' | 'dark';
}

export interface UserState {
  profile: User | null;
  preferences: UserPreferences;
}

const initialState: UserState = {
  profile: null,
  preferences: {
    language: 'en',
    theme: 'light',
  },
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserProfile(state, action: PayloadAction<User | null>) {
      state.profile = action.payload;
    },
    updatePreferences(state, action: PayloadAction<Partial<UserPreferences>>) {
      state.preferences = {...state.preferences, ...action.payload};
    },
  },
});

export const {setUserProfile, updatePreferences} = userSlice.actions;

export default userSlice.reducer;

