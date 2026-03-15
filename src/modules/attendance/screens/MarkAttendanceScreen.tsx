import React from 'react';
import {Text} from 'react-native';
import ScreenContainer from '@components/layout/ScreenContainer';
import Heading from '@components/typography/Heading';

const MarkAttendanceScreen: React.FC = () => {
  return (
    <ScreenContainer>
      <Heading level={1}>Mark Attendance</Heading>
      <Text>Implement clock-in / clock-out UI here.</Text>
    </ScreenContainer>
  );
};

export default MarkAttendanceScreen;

