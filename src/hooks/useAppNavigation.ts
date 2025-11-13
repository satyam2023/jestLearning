import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProps = NavigationProp<RootStackParamList>;

export const useAppNavigation = () => {
  return useNavigation<NavigationProps>();
};
