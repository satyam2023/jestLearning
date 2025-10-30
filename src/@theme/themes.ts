export interface IColors {
  primary: string;
  borderColor: string;
  white: string;
  disableButtonColor: string;
  black: string;
  red: string;
}

export const lightTheme: IColors = {
  primary: '#007AFF',
  borderColor: '#E1E1E1',
  white: '#FFFFFF',
  disableButtonColor: '#F5F5F5',
  black: '#000000',
  red: '#FF3B30',
};

export const darkTheme: IColors = {
  primary: '#0A84FF',
  borderColor: '#2C2C2E',
  white: '#1C1C1E',
  disableButtonColor: '#2C2C2E',
  black: '#FFFFFF',
  red: '#FF453A',
};
