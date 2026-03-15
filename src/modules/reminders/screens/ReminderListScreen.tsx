import React from 'react';
import {FlatList, Text, View, StyleSheet} from 'react-native';
import ScreenContainer from '@components/layout/ScreenContainer';
import Heading from '@components/typography/Heading';
import {useGetRemindersQuery} from '@api/reminderApi';

const ReminderListScreen: React.FC = () => {
  const {data, isLoading} = useGetRemindersQuery();

  console.log("ReminderData:", data)

  return (
    <ScreenContainer>
      <Heading level={1}>Reminders</Heading>
      {isLoading && <Text>Loading...</Text>}
      <FlatList
        data={data ?? []}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.time}</Text>
            <Text>Repeat: {item.repeat}</Text>
          </View>
        )}
        ListEmptyComponent={
          !isLoading ? <Text>No reminders yet.</Text> : null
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

export default ReminderListScreen;

