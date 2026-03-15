import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {MainTabParamList} from './types';
import AttendanceNavigator from './AttendanceNavigator';
import LeaveListScreen from '@modules/leave/screens/LeaveListScreen';
import PayrollOverviewScreen from '@modules/payroll/screens/PayrollOverviewScreen';
import ReminderListScreen from '@modules/reminders/screens/ReminderListScreen';
import AiChatScreen from '@modules/aiChat/screens/AiChatScreen';
import NotificationListScreen from '@modules/notifications/screens/NotificationListScreen';
import ScreenContainer from '@components/layout/ScreenContainer';
import Heading from '@components/typography/Heading';

const Tab = createBottomTabNavigator<MainTabParamList>();

const HomeScreen = () => (
  <ScreenContainer>
    <Heading level={1}>HRMS Dashboard</Heading>
  </ScreenContainer>
);

const MoreScreen = () => (
  <ScreenContainer>
    <ReminderListScreen />
    <AiChatScreen />
    <NotificationListScreen />
  </ScreenContainer>
);

const MainTabNavigator = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen
        name="AttendanceStack"
        component={AttendanceNavigator}
        options={{title: 'Attendance'}}
      />
      <Tab.Screen
        name="Leave"
        component={LeaveListScreen}
        options={{title: 'Leave'}}
      />
      <Tab.Screen
        name="Payroll"
        component={PayrollOverviewScreen}
        options={{title: 'Payroll'}}
      />
      <Tab.Screen
        name="More"
        component={MoreScreen}
        options={{title: 'More'}}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
