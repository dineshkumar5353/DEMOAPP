// src/Components/Inputs/CustomInput.tsx
import React, { FC, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Platform,
  StyleProp,
  ViewStyle,
  TextStyle,
  TextInputProps,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import { RFValue } from 'react-native-responsive-fontsize';
import { Eye, EyeOff, Info } from 'lucide-react-native';

import { Colors } from '../../theme/colors';
import { FONTS } from '../../constants/Fonts';

type CustomInputProps = TextInputProps & {
  label?: string;
  error?: string;
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
  disabled?: boolean;
  disabledBackground?: string;
  password?: boolean;
  rightText?: React.ReactNode;
  textTop?: boolean;
  required?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  textInputStyle?: StyleProp<TextStyle>;
  placeholderText?: string;
  numeric?: boolean;
};

const CustomInput: FC<CustomInputProps> = ({
  label,
  error,
  rightIcon,
  leftIcon,
  disabled,
  disabledBackground,
  password,
  rightText,
  textTop,
  required,
  containerStyle,
  textInputStyle,
  placeholderText,
  numeric,
  onFocus,
  onSubmitEditing,
  ...rest
}) => {
  const { colors, dark } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [hidePassword, setHidePassword] = useState(true);

 const handleFocus = (): void => {
  // onFocus?.();
  setIsFocused(true);
};
  const handleBlur = () => {
    setIsFocused(false);
  };

  const borderColor = error
    ? Colors.errorColor
    : isFocused
    ? Colors.profit
    : Colors.dark_border;

  const backgroundColor = disabled
    ? disabledBackground || '#f2f2f2'
    : 'transparent';

  return (
    <View style={styles.inputMainContainer}>
      {label && (
        <View style={styles.labelContainer}>
          <Text
            style={[
              styles.label,
              {
                color: colors.text,
                opacity: dark ? 1 : 0.4,
              },
            ]}
          >
            {label} {required && '*'}
          </Text>
          {rightText}
        </View>
      )}

      <View
        style={[
          styles.inputContainer,
          {
            borderColor,
            borderWidth: isFocused ? 2 : 1,
            backgroundColor,
          },
          containerStyle,
        ]}
      >
        {leftIcon}

        <TextInput
          placeholder={placeholderText}
          placeholderTextColor={dark ? '#dadbde' : '#cfd0d3'}
          style={[
            styles.textInput,
            {
              textAlignVertical: textTop ? 'top' : 'center',
              color: Colors.black,
            },
            textInputStyle,
          ]}
          secureTextEntry={password ? hidePassword : false}
          autoCorrect={false}
          keyboardType={numeric ? 'phone-pad' : rest.keyboardType || 'default'}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onSubmitEditing={onSubmitEditing}
          editable={!disabled}
          maxLength={256}
          blurOnSubmit
          {...rest}
        />

        {rightIcon}

        {password && (
          <EyeToggleIcon
            visible={hidePassword}
            onToggle={() => setHidePassword(prev => !prev)}
          />
        )}
      </View>

      {error && (
        <View style={styles.errorContainer}>
          <Info
            size={RFValue(13)}
            color={Colors.errorColor as any}
            style={{ marginRight: 2 }}
          />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
};

type EyeToggleIconProps = {
  visible: boolean;
  onToggle: () => void;
};

const EyeToggleIcon: FC<EyeToggleIconProps> = ({ visible, onToggle }) => {
  const IconComponent = visible ? EyeOff : Eye;
  return (
    <IconComponent
      size={RFValue(20)}
      color={Colors.black as string}
      style={styles.passwordIcon}
      onPress={onToggle}
    />
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  inputMainContainer: {
    marginVertical: 8,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
    gap: 5,
  },
  errorText: {
    color: Colors.errorColor,
    fontSize: RFValue(11),
    fontFamily: FONTS.Medium,
  },
  label: {
    fontSize: RFValue(9),
    fontFamily: FONTS.Regular,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
    justifyContent: 'space-between',
    borderRadius: 5,
    paddingHorizontal: 10,
  },
  textInput: {
    fontFamily: FONTS.Regular,
    fontSize: Platform.OS === 'ios' ? RFValue(11) : RFValue(13),
    height: 60,
    flex: 1,
    paddingVertical: 5,
    marginLeft: '3%',
  },
  passwordIcon: {
    marginRight: 10,
    opacity: 0.8,
  },
});
