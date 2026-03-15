import React from 'react';
import {FlatList, Text, View, StyleSheet} from 'react-native';
import ScreenContainer from '@components/layout/ScreenContainer';
import Heading from '@components/typography/Heading';
import {useGetLeaveRequestsQuery} from '@api/leaveApi';

const LeaveListScreen: React.FC = () => {
  const {data, isLoading} = useGetLeaveRequestsQuery();

  return (
    <ScreenContainer>
      <Heading level={1}>My Leaves</Heading>
      {isLoading && <Text>Loading...</Text>}
      <FlatList
        data={data ?? []}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.type}</Text>
            <Text>
              {item.startDate} - {item.endDate} ({item.days} days)
            </Text>
            <Text>Status: {item.status}</Text>
          </View>
        )}
        ListEmptyComponent={
          !isLoading ? <Text>No leave requests found.</Text> : null
        }
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    marginBottom: 8,
  },
  title: {
    fontWeight: '600',
    marginBottom: 4,
  },
});

export default LeaveListScreen;

