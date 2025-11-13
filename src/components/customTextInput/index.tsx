import { InputModeOptions, TextInput, View, ViewStyle } from "react-native";
import React, { useState } from "react";
import { ValidationError } from "../../core/useForm";
import { createTextInputStyle } from "./Style";
import Glyphs from "../../assets/Glyphs";
import { useTheme } from "../../context/ThemeContext";
import TextWrapper from "../textWrapper";
import PressableImage from "../pressableImage";

interface ICustomTextInputProps {
  onChangeText: (value: string) => void;
  placeholder: string;
  textContainerStyle?: ViewStyle;
  maxLength?: number;
  inputMode?: InputModeOptions;
  secureText?: boolean;
  value?: string;
  errors?: ValidationError[];
  inputBoxId?: string;
  inputRef?: React.RefObject<TextInput>;
  isCrossRequired?: boolean;
  autoFocus?: boolean;
  editable?: boolean;
}

const CustomTextInput: React.FC<ICustomTextInputProps> = ({
  placeholder,
  onChangeText,
  textContainerStyle,
  maxLength = 20,
  inputMode = "text",
  secureText,
  value,
  errors,
  inputBoxId,
  inputRef,
  isCrossRequired,
  autoFocus,
  editable = true,
}) => {
  const [enteredText, setEnteredText] = useState<string>(value || "");
  
  const onTextChange = (text: string) => {
    onChangeText(text);
    setEnteredText(text);
  };
  
  const handleClearText = () => {
    setEnteredText("");
    onChangeText("");
  };
  
  const { colors } = useTheme();

  const style = createTextInputStyle(colors, editable);
  return (
    <React.Fragment>
      <View style={[style.inputContainerStyle, textContainerStyle]}>
        <TextInput
          ref={inputRef}
          onChangeText={onTextChange}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          style={style.textInputStyle}
          maxLength={maxLength}
          inputMode={inputMode}
          secureTextEntry={secureText}
          value={enteredText}
          autoFocus={autoFocus}
          editable={editable}
        />
        {enteredText.length > 0 && isCrossRequired && (
          <PressableImage
            src={Glyphs.Cross}
            containerStyle={style.crossIcon}
            onPress={handleClearText}
          />
        )}
      </View>
      {errors?.map(
        (error, index) =>
          error?.field === inputBoxId && (
            <TextWrapper style={style.errorText} key={index.toString()}>
              {error?.message}
            </TextWrapper>
          ),
      )}
    </React.Fragment>
  );
};

export default React.memo(CustomTextInput);