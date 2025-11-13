import { IColors } from "../../@theme/themes";
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";

interface ICustomTextInputStyle {
  inputContainerStyle: ViewStyle;
  textInputStyle: TextStyle;
  errorText: TextStyle;
  crossIcon: ImageStyle;
}

export const createTextInputStyle = (colors: IColors, editable?: boolean) => {
  return StyleSheet.create<ICustomTextInputStyle>({
    inputContainerStyle: {
      borderColor: colors.borderColor,
      borderRadius: 8,
      borderWidth: 1,
      height: 48,
      width: "100%",
      paddingHorizontal: 16,
      alignItems: "center",
      justifyContent: "space-between",
      flexDirection: "row",
      marginBottom: 16,
      backgroundColor: editable ? colors.background : colors.disableButtonColor,
    },
    textInputStyle: {
      color: colors.text,
      paddingVertical: 0,
      flexShrink: 1,
      flexGrow: 1,
      height: 40,
      fontSize: 14,
    },
    errorText: {
      marginTop: -12,
      marginBottom: 12,
      color: colors.error,
      fontSize: 12,
    },
    crossIcon: {
      width: 20,
      height: 20,
      marginLeft: 8,
    },
  });
};