import React from 'react';
import {View, Text, TextInput, StyleSheet} from 'react-native';
import {useForm, Controller} from 'react-hook-form';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import ScreenContainer from '@components/layout/ScreenContainer';
import Heading from '@components/typography/Heading';
import PrimaryButton from '@components/buttons/PrimaryButton';
import {useLoginMutation} from '@api/authApi';
import {useAppDispatch} from '@store/hooks';
import {setAuthStart, setAuthSuccess, setAuthFailure} from '@store/slices/authSlice';

interface LoginFormValues {
  email: string;
  password: string;
}

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(4, 'Too short').required('Password is required'),
});

const LoginScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const [login, {isLoading}] = useLoginMutation();

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<LoginFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      email: 'admin@system.com',
      password: 'Admin@123',
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      console.log("login values...", values)
      dispatch(setAuthStart());
      const result = await login({
        email: values.email,
        password: values.password,
        // deviceId: 'device-id-placeholder',
        // deviceType: 'android',
      }).unwrap();

      console.log("Login Response Result:", result)
      dispatch(
        setAuthSuccess({
          user: result.user,
          accessToken: result.data.accessToken,
          refreshToken: result.data.refreshToken,
        }),
      );
    } catch (error: any) {
      console.log("login error...",error)
      dispatch(setAuthFailure(error?.data?.message ?? 'Login failed'));
    }
  };

  return (
    <ScreenContainer>
      <Heading level={1}>Welcome Back</Heading>
      <View style={styles.field}>
        <Text style={styles.label}>Email</Text>
        <Controller
          control={control}
          name="email"
          render={({field: {onChange, onBlur, value}}) => (
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              autoCapitalize="none"
              keyboardType="email-address"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.email && <Text style={styles.error}>{errors.email.message}</Text>}
      </View>
      <View style={styles.field}>
        <Text style={styles.label}>Password</Text>
        <Controller
          control={control}
          name="password"
          render={({field: {onChange, onBlur, value}}) => (
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              secureTextEntry
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.password && (
          <Text style={styles.error}>{errors.password.message}</Text>
        )}
      </View>

      <PrimaryButton
        title={isLoading ? 'Logging in...' : 'Login'}
        onPress={handleSubmit(onSubmit)}
        disabled={isLoading}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  field: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
  },
  error: {
    color: '#DC2626',
    marginTop: 4,
    fontSize: 12,
  },
});

export default LoginScreen;

