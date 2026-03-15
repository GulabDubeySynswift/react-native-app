import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

export const saveAuthData = async (token: string, user: any) => {
  await AsyncStorage.multiSet([
    [TOKEN_KEY, token],
    [USER_KEY, JSON.stringify(user)],
  ]);
};

export const getAuthData = async () => {
  const data = await AsyncStorage.multiGet([TOKEN_KEY, USER_KEY]);
  const token = data[0][1];
  const user = data[1][1];
  if (token && user) {
    return { token, user: JSON.parse(user) };
  }
  return null;
};

export const clearAuthData = async () => {
  await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
};
