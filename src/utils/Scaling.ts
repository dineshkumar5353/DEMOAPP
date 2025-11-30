
import { Dimensions, PixelRatio } from 'react-native';
import {
  moderateScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

type ScaleFactor = number;
type Percentage = number | string;

export const normalizeModerately = (
  size: number,
  factor: ScaleFactor = 0.5,
): number => {
  return PixelRatio.roundToNearestPixel(moderateScale(size, factor));
};

export const normalizeWidth = (size: number): number => {
  return PixelRatio.roundToNearestPixel(scale(size));
};

export const normalizeHeight = (size: number): number => {
  return PixelRatio.roundToNearestPixel(verticalScale(size));
};

export const widthPercentage = (size: Percentage): number => {
  return wp(size);
};

export const heightPercentage = (size: Percentage): number => {
  return hp(size);
};

export const capitalizeFirstLetter = (value: string): string => {
  if (!value) {
    return value;
  }

  return value.charAt(0).toUpperCase() + value.slice(1);
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) {
    return text;
  }

  return text.substring(0, maxLength) + '...';
};

const { width, height } = Dimensions.get('window');

export const screenWidth: number = width;
export const screenHeight: number = height;
