import React, { useState } from 'react';
import { View, StyleSheet, FlatList, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useTheme } from '../context/ThemeContext';
import TextWrapper from '../components/textWrapper';

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const data = Array.from({ length: 20 }, (_, i) => ({
    id: `${i + 1}`,
    name: `Satyam${i === 0 ? '' : i + 1}`,
  }));

  const renderItem = ({
    item,
    index,
  }: {
    item: { id: string; name: string };
    index: number;
  }) => {
    return (
      <View
        testID={`item-container-${item.id}`}
        style={{ backgroundColor: 'red', height: 30, marginBottom: 20 }}
      >
        <TextWrapper>{item.name}</TextWrapper>
      </View>
    );
  };

  const [refreshing, setRefreshing] = useState<boolean>(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const onLoadMore = () => {
    console.log('>>>>value');
  };

  return (
    <FlatList
      testID="user-list"
      data={data}
      renderItem={renderItem}
      keyExtractor={item => item?.id}
      refreshing={refreshing}
      onRefresh={onRefresh}
      onEndReachedThreshold={0.5}
      onEndReached={onLoadMore}
    />
  );
};

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: 20,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.text,
      textAlign: 'center',
      marginBottom: 10,
    },
    subtitle: {
      fontSize: 16,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: 30,
    },
    form: {
      marginTop: 20,
    },
    buttonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 20,
    },
    button: {
      backgroundColor: colors.primary,
      color: colors.white,
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderRadius: 8,
      textAlign: 'center',
      fontSize: 16,
      fontWeight: '600',
      flex: 1,
      marginRight: 10,
    },
    themeButton: {
      backgroundColor: colors.secondary,
      color: colors.white,
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderRadius: 8,
      textAlign: 'center',
      fontSize: 16,
      fontWeight: '600',
      flex: 1,
      marginLeft: 10,
    },
  });

export default HomeScreen;
