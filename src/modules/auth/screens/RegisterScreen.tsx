import React from 'react';
import {Text} from 'react-native';
import ScreenContainer from '@components/layout/ScreenContainer';
import Heading from '@components/typography/Heading';

const RegisterScreen: React.FC = () => {
  return (
    <ScreenContainer>
      <Heading level={1}>Register</Heading>
      <Text>Employee registration form goes here.</Text>
    </ScreenContainer>
  );
};

export default RegisterScreen;

