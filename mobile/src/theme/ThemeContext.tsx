import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

import {
  useColorScheme,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  lightColors,
  darkColors,
  ThemeColors,
} from './colors';

export type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: ThemeColors;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

const THEME_KEY = 'elix-wallet-theme';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();

  const [mode, setMode] = useState<ThemeMode>('system');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    async function loadTheme() {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_KEY);

        if (
          savedTheme === 'light' ||
          savedTheme === 'dark' ||
          savedTheme === 'system'
        ) {
          setMode(savedTheme);
        }
      } catch (error) {
        console.log('Theme loading error:', error);
      } finally {
        setIsLoaded(true);
      }
    }

    loadTheme();
  }, []);

  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(THEME_KEY, mode).catch(error => {
        console.log('Theme saving error:', error);
      });
    }
  }, [mode, isLoaded]);

  const activeTheme =
    mode === 'system' ? systemScheme : mode;

  const theme =
    activeTheme === 'dark' ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ theme, mode, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }

  return context;
}