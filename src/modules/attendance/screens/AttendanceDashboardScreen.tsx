import React from 'react';
import {Text, View, StyleSheet} from 'react-native';
import ScreenContainer from '@components/layout/ScreenContainer';
import Heading from '@components/typography/Heading';
import PrimaryButton from '@components/buttons/PrimaryButton';
import {useGetTodayAttendanceQuery} from '@api/attendanceApi';

const AttendanceDashboardScreen: React.FC = () => {
  const {data, isLoading} = useGetTodayAttendanceQuery();

  return (
    <ScreenContainer>
      <Heading level={1}>Today&apos;s Attendance</Heading>
      {isLoading && <Text>Loading...</Text>}
      {data && (
        <View style={styles.card}>
          <Text style={styles.label}>Status: {data.status}</Text>
          <Text>Clock-in: {data.clockInTime ?? '-'}</Text>
          <Text>Clock-out: {data.clockOutTime ?? '-'}</Text>
          <Text>Hours: {data.workHours ?? 0}</Text>
        </View>
      )}
      <PrimaryButton title="Mark Attendance" onPress={() => {}} />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
  },
  label: {
    fontWeight: '600',
    marginBottom: 4,
  },
});

export default AttendanceDashboardScreen;

