import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {AttendanceStackParamList} from './types';
import AttendanceDashboardScreen from '@modules/attendance/screens/AttendanceDashboardScreen';
import MarkAttendanceScreen from '@modules/attendance/screens/MarkAttendanceScreen';
import AttendanceHistoryScreen from '@modules/attendance/screens/AttendanceHistoryScreen';

const Stack = createNativeStackNavigator<AttendanceStackParamList>();

const AttendanceNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="AttendanceDashboard">
      <Stack.Screen
        name="AttendanceDashboard"
        component={AttendanceDashboardScreen}
        options={{title: 'Attendance'}}
      />
      <Stack.Screen
        name="MarkAttendance"
        component={MarkAttendanceScreen}
        options={{title: 'Mark Attendance'}}
      />
      <Stack.Screen
        name="AttendanceHistory"
        component={AttendanceHistoryScreen}
        options={{title: 'Attendance History'}}
      />
    </Stack.Navigator>
  );
};

export default AttendanceNavigator;
