import React from 'react';
import { View, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useTheme } from '../context/ThemeContext';
import TextWrapper from '../components/textWrapper';


type ProfileScreenProps = NativeStackScreenProps<RootStackParamList, 'Profile'>;

const ProfileScreen: React.FC<ProfileScreenProps> = ({ route, navigation }) => {
  const { userId } = route.params;
  const { colors, isDark, toggleTheme } = useTheme();

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <TextWrapper style={styles.title}>
          Profile Screen
        </TextWrapper>
        
        <TextWrapper style={styles.subtitle}>
          User ID: {userId}
        </TextWrapper>

        <TextWrapper style={styles.themeInfo}>
          Current Theme: {isDark ? 'Dark Mode' : 'Light Mode'}
        </TextWrapper>

        <View style={styles.actionContainer}>
          <TextWrapper 
            style={styles.themeButton} 
            onPress={toggleTheme}
          >
            Switch to {isDark ? 'Light' : 'Dark'} Mode
          </TextWrapper>

          <TextWrapper 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            Go Back
          </TextWrapper>
        </View>
      </View>
    </View>
  );
};

const createStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    color: colors.primary,
    marginBottom: 20,
  },
  themeInfo: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 40,
    textAlign: 'center',
  },
  actionContainer: {
    width: '100%',
    gap: 15,
  },
  themeButton: {
    backgroundColor: colors.primary,
    color: colors.white,
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
  backButton: {
    backgroundColor: colors.secondary,
    color: colors.white,
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ProfileScreen;
