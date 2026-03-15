import React from 'react';
import {FlatList, Text, View, StyleSheet} from 'react-native';
import ScreenContainer from '@components/layout/ScreenContainer';
import Heading from '@components/typography/Heading';
import {useGetPayslipsQuery} from '@api/payrollApi';

const PayrollOverviewScreen: React.FC = () => {
  const {data, isLoading} = useGetPayslipsQuery();

  return (
    <ScreenContainer>
      <Heading level={1}>Payroll</Heading>
      {isLoading && <Text>Loading...</Text>}
      <FlatList
        data={data ?? []}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.month}</Text>
            <Text>
              Net: {item.net} {item.currency}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          !isLoading ? <Text>No payslips found.</Text> : null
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

export default PayrollOverviewScreen;

