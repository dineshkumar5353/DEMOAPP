// src/Global/CustomButton.tsx
import React, { FC, useEffect, useRef } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  View,
  StyleProp,
  ViewStyle,
} from 'react-native';
// import TouchableRipple from 'react-native-material-ripple';
import * as Animatable from 'react-native-animatable';
import { RFValue } from 'react-native-responsive-fontsize';
import { useTheme } from '@react-navigation/native';
import { TouchableRipple } from 'react-native-paper';

import { FONTS } from '../../constants/Fonts';
// import { Colors } from 'src/theme/colors';
import { Colors } from '../../theme/colors';


type CustomButtonProps = {
  text: string;
  loading?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  backgroundColor?: string;
  border?: boolean;
  textColor?: string;
  badgeValue?: string | number; // optional badge on the right
  animation?: Animatable.Animation;
};

const CustomButton: FC<CustomButtonProps> = ({
  text,
  loading = false,
  disabled = false,
  onPress,
  style,
  backgroundColor,
  border = false,
  textColor,
  badgeValue,
  animation,
}) => {
  const { colors, dark } = useTheme();
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!loading) {
      return;
    }

    animatedValue.setValue(0);

    const animationLoop = Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 1800,
        useNativeDriver: true,
      }),
    );

    animationLoop.start();

    return () => {
      animationLoop.stop();
    };
  }, [loading, animatedValue]);

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-500, 500],
  });

  const resolvedBackgroundColor =
    loading || disabled
      ? dark
        ? colors.card
        : '#DFDFDF'
      : backgroundColor || Colors.Button_color_Yellow;

  const resolvedTextColor = textColor || Colors.black;

  return (
    <Animatable.View
      style={[
        styles.buttonContainer,
        {
          backgroundColor: resolvedBackgroundColor,
          borderWidth: border ? 2 : 0,
          borderColor: border ? Colors.Stoke : 'transparent',
        },
        style,
      ]}
      animation={animation}
    >
      <TouchableRipple
  disabled={disabled || loading}
  onPress={onPress}
  rippleColor="#ffffff"
  style={styles.touchable}
>
  <View style={{ width: '100%', alignItems: 'center' }}>
    {badgeValue !== undefined ? (
      <View style={styles.badgeRow}>
        <Text
          style={[
            styles.text,
            {
              color: resolvedTextColor,
            },
          ]}
        >
          {text}
        </Text>
        <Text style={styles.badge}>{badgeValue}</Text>
      </View>
    ) : (
      <Text
        style={[
          styles.text,
          {
            color: resolvedTextColor,
          },
        ]}
      >
        {text}
      </Text>
    )}

    {loading && (
      <Animated.View
        style={[
          styles.loadingIndicator,
          {
            transform: [{ translateX }],
          },
        ]}
      />
    )}
  </View>
</TouchableRipple>

    </Animatable.View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    width: '100%',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  touchable: {
    width: '100%',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    padding: 18,
  },
  text: {
    fontFamily: FONTS.Inter_28_semi,
    fontSize: RFValue(15),
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    color: Colors.white,
    fontFamily: FONTS.Inter_28_semi,
    fontSize: RFValue(15),
    backgroundColor: Colors.green,
    paddingHorizontal: 10,
    borderRadius: 5,
    marginLeft: 10,
  },
  loadingIndicator: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: 2,
    backgroundColor: Colors.Button_color_Yellow,
    width: '100%',
  },
});

export default CustomButton;
