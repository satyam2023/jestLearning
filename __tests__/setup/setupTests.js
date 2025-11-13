jest.mock('../../src/context/ThemeContext', () => ({
  useTheme: () => ({
    colors: {
      textSecondary: '#999',
      error: 'red',
    },
  }),
}));

