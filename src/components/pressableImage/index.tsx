import React from 'react';
import { Image, ImageSourcePropType, ImageStyle, Pressable, ViewStyle } from 'react-native';

interface IPressableImageProps {
  src: ImageSourcePropType;
  containerStyle?: ViewStyle;
  imageStyle?: ImageStyle;
  onPress?: () => void;
}

const PressableImage: React.FC<IPressableImageProps> = ({
  src,
  containerStyle,
  imageStyle,
  onPress,
}) => {
  const defaultImageStyle: ImageStyle = {
    width: 20,
    height: 20,
    ...imageStyle,
  };

  return (
    <Pressable style={containerStyle} onPress={onPress}>
      <Image source={src} style={defaultImageStyle} />
    </Pressable>
  );
};

export default PressableImage;
