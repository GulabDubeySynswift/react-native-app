import React, {ReactNode} from 'react';
import {colors} from './colors';
import {spacing} from './spacing';
import {typography} from './typography';

export const theme = {
  colors,
  spacing,
  typography,
};

export const ThemeContext = React.createContext(theme);

export const ThemeProvider: React.FC<{children: ReactNode}> = ({children}) => {
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
};

