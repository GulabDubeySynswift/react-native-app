import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import type {BottomTabScreenProps} from '@react-navigation/bottom-tabs';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type AttendanceStackParamList = {
  AttendanceDashboard: undefined;
  MarkAttendance: undefined;
  AttendanceHistory: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  AttendanceStack: undefined;
  Leave: undefined;
  Payroll: undefined;
  More: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

export type AttendanceStackScreenProps<
  T extends keyof AttendanceStackParamList,
> = NativeStackScreenProps<AttendanceStackParamList, T>;

export type MainTabScreenProps<T extends keyof MainTabParamList> =
  BottomTabScreenProps<MainTabParamList, T>;

