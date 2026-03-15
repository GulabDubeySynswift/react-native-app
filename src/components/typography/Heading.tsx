import React, {ReactNode} from 'react';
import {Text, StyleSheet, TextStyle} from 'react-native';

interface Props {
  children: ReactNode;
  level?: 1 | 2 | 3;
  style?: TextStyle;
}

const Heading: React.FC<Props> = ({children, level = 1, style}) => {
  const textStyle =
    level === 1 ? styles.h1 : level === 2 ? styles.h2 : styles.h3;
  return <Text style={[textStyle, style]}>{children}</Text>;
};

const styles = StyleSheet.create({
  h1: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  h2: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 6,
  },
  h3: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
});

export default Heading;

