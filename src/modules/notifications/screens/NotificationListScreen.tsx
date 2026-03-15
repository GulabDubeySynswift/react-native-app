import React from 'react';
import {FlatList, Text, View, StyleSheet} from 'react-native';
import ScreenContainer from '@components/layout/ScreenContainer';
import Heading from '@components/typography/Heading';
import {
  useGetNotificationsQuery,
  useMarkNotificationsReadMutation,
} from '@api/notificationApi';
import PrimaryButton from '@components/buttons/PrimaryButton';

const NotificationListScreen: React.FC = () => {
  const {data, isLoading, refetch} = useGetNotificationsQuery();
  const [markRead, {isLoading: isMarking}] =
    useMarkNotificationsReadMutation();

  const handleMarkAllRead = async () => {
    const ids = (data ?? []).filter(n => !n.read).map(n => n.id);
    if (!ids.length) {
      return;
    }
    await markRead({ids}).unwrap();
    refetch();
  };

  return (
    <ScreenContainer>
      <Heading level={1}>Notifications</Heading>
      <PrimaryButton
        title={isMarking ? 'Marking...' : 'Mark all as read'}
        onPress={handleMarkAllRead}
        disabled={isMarking}
      />
      {isLoading && <Text>Loading...</Text>}
      <FlatList
        data={data ?? []}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.body}</Text>
            <Text style={styles.meta}>{item.createdAt}</Text>
          </View>
        )}
        ListEmptyComponent={
          !isLoading ? <Text>No notifications.</Text> : null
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
  meta: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
});

export default NotificationListScreen;

