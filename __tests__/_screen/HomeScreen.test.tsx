import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import HomeScreen from '../../src/screens/HomeScreen';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../src/navigation/AppNavigator';

jest.mock('../../src/components/textWrapper', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return ({ children, ...props }: any) => (
    <Text {...props}>{children}</Text>
  );
});



type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
type HomeScreenRouteProp = RouteProp<RootStackParamList, 'Home'>;

const mockNavigate = jest.fn();
const mockNavigation = {
  navigate: mockNavigate,
  goBack: jest.fn(),
  dispatch: jest.fn(),
  setParams: jest.fn(),
  setOptions: jest.fn(),
  isFocused: jest.fn(() => true),
  canGoBack: jest.fn(() => false),
  getId: jest.fn(() => 'HomeScreen'),
  getParent: jest.fn(),
  getState: jest.fn(),
  addListener: jest.fn(),
  removeListener: jest.fn(),
  reset: jest.fn(),
  replace: jest.fn(),
  push: jest.fn(),
  pop: jest.fn(),
  popToTop: jest.fn(),
} as unknown as HomeScreenNavigationProp;

const mockRoute = {
  key: 'Home',
  name: 'Home',
  params: undefined,
} as HomeScreenRouteProp;

describe('HomeScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.clearAllTimers();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  const defaultProps = {
    navigation: mockNavigation,
    route: mockRoute,
  };

  describe('Component Rendering', () => {
    it('render successfully', () => {
      expect(() => {
        render(<HomeScreen {...defaultProps} />);
      }).not.toThrow();
    });

    it('render FlatList with given TestId', () => {
      const { getByTestId } = render(<HomeScreen {...defaultProps} />);
      const flatList = getByTestId('user-list');
      expect(flatList).toBeTruthy();
    });

    it('render all list items', () => {
      const { getByText } = render(<HomeScreen {...defaultProps} />);
      expect(getByText('Satyam')).toBeTruthy();
      expect(getByText('Satyam2')).toBeTruthy();
      expect(getByText('Satyam3')).toBeTruthy();
    });

    it('have correct data length', () => {
      const { getByTestId } = render(<HomeScreen {...defaultProps} />);
      const flatList = getByTestId('user-list');
      expect(flatList.props.data).toHaveLength(20);
    });
  });

  describe('FlatList Configuration', () => {
    it('should have correct keyExtractor', () => {
      const { getByTestId } = render(<HomeScreen {...defaultProps} />);
      const flatList = getByTestId('user-list');
      const keyExtractor = flatList.props.keyExtractor;
      const testItem = { id: '1', name: 'Test' };
      expect(keyExtractor(testItem)).toBe('1');
    });

    it('renderItem function', () => {
      const { getByTestId } = render(<HomeScreen {...defaultProps} />);
      const flatList = getByTestId('user-list');
      expect(typeof flatList.props.renderItem).toBe('function');
    });

    it('correct onEndReachedThreshold', () => {
      const { getByTestId } = render(<HomeScreen {...defaultProps} />);
      const flatList = getByTestId('user-list');
      expect(flatList.props.onEndReachedThreshold).toBe(0.5);
    });

    it('should have onEndReached function', () => {
      const { getByTestId } = render(<HomeScreen {...defaultProps} />);
      const flatList = getByTestId('user-list');
      expect(typeof flatList.props.onEndReached).toBe('function');
    });
  });

  describe('Pull to Refresh', () => {
   it('should handle refresh correctly', async () => {
  const { getByTestId } = render(<HomeScreen {...defaultProps} />);
  const flatList = getByTestId('user-list');
  expect(flatList.props.refreshing).toBe(false);
  fireEvent(flatList, 'refresh');
  await waitFor(() => {
    const updatedFlatList = getByTestId('user-list');
    expect(updatedFlatList.props.refreshing).toBe(true);
  });
});

    it('should stop refreshing after timeout', async () => {
      const { getByTestId } = render(<HomeScreen {...defaultProps} />);
      const flatList = getByTestId('user-list');
      const refreshControl = flatList.props.refreshControl;
      fireEvent(refreshControl, 'refresh');
      jest.advanceTimersByTime(1500);
      await waitFor(() => {
        const updatedFlatList = getByTestId('user-list');
        expect(updatedFlatList.props.refreshing).toBe(false);
      });
    });
  });

  describe('Infinite Scroll', () => {
    it('handle onEndReached', () => {
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
      const { getByTestId } = render(<HomeScreen {...defaultProps} />);
      const flatList = getByTestId('user-list');
      fireEvent(flatList, 'endReached');
      expect(consoleSpy).toHaveBeenCalledWith('>>>>value');
      consoleSpy.mockRestore();
    });
  });

  describe('List Item Styling', () => {
   it('should render items with correct styling', () => {
  const { getByTestId } = render(<HomeScreen {...defaultProps} />);
  const itemContainer = getByTestId('item-container-1');
  expect(itemContainer.props.style).toEqual({
    backgroundColor: 'red',
    height: 30,
    marginBottom: 20,
  });
});
  });

  describe('Data Structure', () => {
    it('should have correct data format', () => {
      const { getByTestId } = render(<HomeScreen {...defaultProps} />);
      const flatList = getByTestId('user-list');
      const data = flatList.props.data;
      expect(data[0]).toEqual({ id: '1', name: 'Satyam' });
      expect(data[19]).toEqual({ id: '20', name: 'Satyam20' });
    });

    it('should have unique IDs for all items', () => {
      const { getByTestId } = render(<HomeScreen {...defaultProps} />);
      const flatList = getByTestId('user-list');
      const data = flatList.props.data;
      const ids = data.map((item: any) => item.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(data.length);
    });
  });

  describe('Component State', () => {
it('should manage refreshing state correctly', async () => {
  const { getByTestId } = render(<HomeScreen {...defaultProps} />);
  const flatList = getByTestId('user-list');
  expect(flatList.props.refreshing).toBe(false);
  fireEvent(flatList, 'refresh');
  await waitFor(() => {
    const refreshingFlatList = getByTestId('user-list');
    expect(refreshingFlatList.props.refreshing).toBe(true);
  });
  jest.advanceTimersByTime(1500);
  await waitFor(() => {
    const finalFlatList = getByTestId('user-list');
    expect(finalFlatList.props.refreshing).toBe(false);
  });
});
  });

  describe('Theme Integration', () => {
    it('should integrate with theme context', () => {
      expect(() => {
        render(<HomeScreen {...defaultProps} />);
      }).not.toThrow();
    });
  });

  describe('Navigation Integration', () => {
    it('should receive navigation props', () => {
      const { getByTestId } = render(<HomeScreen {...defaultProps} />);
      expect(getByTestId('user-list')).toBeTruthy();
      expect(mockNavigation).toBeDefined();
    });
  });

  describe('Performance', () => {
    it('should handle large data efficiently', () => {
      expect(() => {
        render(<HomeScreen {...defaultProps} />);
      }).not.toThrow();
      const { getByTestId } = render(<HomeScreen {...defaultProps} />);
      const flatList = getByTestId('user-list');
      expect(flatList.props.data).toHaveLength(20);
    });
  });

})