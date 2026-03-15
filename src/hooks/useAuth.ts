import { useDispatch } from 'react-redux';
import { loginApi } from '../services/authService';
import { loginStart, loginSuccess, logout } from '../redux/slices/authSlice';
import { saveAuthData, clearAuthData } from '../utils/tokenStorage';

export const useAuth = () => {
  const dispatch = useDispatch();

  const login = async (email: string, password: string) => {
    try {
      dispatch(loginStart());
      const data = await loginApi(email, password);
      await saveAuthData(data.token, data.user);
      dispatch(loginSuccess({ token: data.token, user: data.user }));
    } catch (error) {
      throw error;
    }
  };

  const signOut = async () => {
    await clearAuthData();
    dispatch(logout());
  };

  return { login, signOut };
};
