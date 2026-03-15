import React from 'react';
import {FlatList, Text, View, StyleSheet} from 'react-native';
import ScreenContainer from '@components/layout/ScreenContainer';
import Heading from '@components/typography/Heading';
import {useGetAttendanceHistoryQuery} from '@api/attendanceApi';

const AttendanceHistoryScreen: React.FC = () => {
  // For demo, using fixed date range. In production, wire to date picker.
  const {data, isLoading} = useGetAttendanceHistoryQuery({
    from: '2026-03-01',
    to: '2026-03-31',
  });

  return (
    <ScreenContainer>
      <Heading level={1}>Attendance History</Heading>
      {isLoading && <Text>Loading...</Text>}
      <FlatList
        data={data ?? []}
        keyExtractor={item => item.date}
        renderItem={({item}) => (
          <View style={styles.row}>
            <Text style={styles.date}>{item.date}</Text>
            <Text>{item.status}</Text>
          </View>
        )}
        ListEmptyComponent={
          !isLoading ? <Text>No attendance records.</Text> : null
        }
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
  date: {
    fontWeight: '500',
  },
});

export default AttendanceHistoryScreen;

