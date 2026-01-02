
import React, { createContext, useContext, ReactNode, useState } from 'react';
import { useColorScheme } from 'react-native';

type Theme = {
  dark: boolean;
  colors: {
    background: string;
    text: string;
    primary: string;
    secondary: string;
    card: string;
    border: string;
  };
};

const lightTheme: Theme = {
  dark: false,
  colors: {
    background: '#ffffff',
    text: '#000000',
    primary: '#007AFF',
    secondary: '#5856D6',
    card: '#f2f2f7',
    border: '#c6c6c8',
  },
};

const darkTheme: Theme = {
  dark: true,
  colors: {
    background: '#000000',
    text: '#ffffff',
    primary: '#0A84FF',
    secondary: '#5E5CE6',
    card: '#1c1c1e',
    border: '#38383a',
  },
};

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
  isDarkMode: boolean;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: lightTheme,
  toggleTheme: () => {},
  isDarkMode: false,
});

export const useTheme = () => useContext(ThemeContext);

type ThemeProviderProps = {
  children: ReactNode;
};

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');
  
  console.log('ThemeProvider rendered, isDarkMode:', isDarkMode);
  
  const theme = isDarkMode ? darkTheme : lightTheme;

  const toggleTheme = () => {
    console.log('toggleTheme called, current isDarkMode:', isDarkMode);
    setIsDarkMode(prev => {
      console.log('Previous value:', prev, 'New value:', !prev);
      return !prev;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
};