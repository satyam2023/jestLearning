export interface IColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  borderColor: string;
  white: string;
  disableButtonColor: string;
  black: string;
  red: string;
  green: string;
  blue: string;
  gray: string;
  text: string;
  textSecondary: string;
  success: string;
  warning: string;
  error: string;
}

export const lightTheme: IColors = {
  primary: '#007AFF',
  secondary: '#5856D6',
  background: '#FFFFFF',
  surface: '#F2F2F7',
  borderColor: '#E1E1E1',
  white: '#FFFFFF',
  disableButtonColor: '#F5F5F5',
  black: '#000000',
  red: '#FF3B30',
  green: '#34C759',
  blue: '#007AFF',
  gray: '#8E8E93',
  text: '#000000',
  textSecondary: '#6D6D70',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
};

export const darkTheme: IColors = {
  primary: '#0A84FF',
  secondary: '#5E5CE6',
  background: '#000000',
  surface: '#1C1C1E',
  borderColor: '#2C2C2E',
  white: '#1C1C1E',
  disableButtonColor: '#2C2C2E',
  black: '#FFFFFF',
  red: '#FF453A',
  green: '#30D158',
  blue: '#0A84FF',
  gray: '#98989D',
  text: '#FFFFFF',
  textSecondary: '#98989D',
  success: '#30D158',
  warning: '#FF9F0A',
  error: '#FF453A',
};
