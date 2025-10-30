import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';

interface ITextWrapperProps extends TextProps {
  children: React.ReactNode;
  style?: TextStyle;
}

const TextWrapper: React.FC<ITextWrapperProps> = ({
  children,
  style,
  ...rest
}) => {
  return (
    <Text style={style} {...rest}>
      {children}
    </Text>
  );
};

export default TextWrapper;
