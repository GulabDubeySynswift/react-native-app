import React from 'react';
import {Text} from 'react-native';
import ScreenContainer from '@components/layout/ScreenContainer';
import Heading from '@components/typography/Heading';

const ForgotPasswordScreen: React.FC = () => {
  return (
    <ScreenContainer>
      <Heading level={1}>Forgot Password</Heading>
      <Text>Implement OTP / reset link flow here.</Text>
    </ScreenContainer>
  );
};

export default ForgotPasswordScreen;

