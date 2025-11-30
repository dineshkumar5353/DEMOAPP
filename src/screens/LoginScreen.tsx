import React, { useState } from 'react';
import {
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import * as Animatable from 'react-native-animatable';
import { RFValue } from 'react-native-responsive-fontsize';

import { FONTS } from '../constants/Fonts';
import { heightPercentage, screenWidth } from '../utils/Scaling';
import CustomInput from '../components/ui/CustomInputs';
import CustomButton from '../components/ui/CustomButton';
import { navigate } from '../utils/NavigationUtil';
import { Colors } from '../theme/colors';
import { supabase } from '../services/supabaseClient';
import Toast from 'react-native-toast-message'; // 👈 import Toast

type LoginFormValues = {
  email: string;
  password: string;
};

type LoginFormErrors = {
  email?: string;
  password?: string;
};

const Login: React.FC = () => {
  const [values, setValues] = useState<LoginFormValues>({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: keyof LoginFormValues, value: string) => {
    setValues(prev => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const validate = async () => {
    const nextErrors: LoginFormErrors = {};
    const email = values.email.trim();
    const password = values.password;

    if (!email) {
      nextErrors.email = 'Email is required';
    } else {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        nextErrors.email = 'Enter a valid email address';
      }
    }

    if (!password) {
      nextErrors.password = 'Password is required';
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async () => {
    const isValid = await validate();
    if (!isValid) {
      Toast.show({
        type: 'error',
        text1: 'Validation error',
        text2: 'Please fix the highlighted fields.',
      });
      return;
    }

    try {
      setIsSubmitting(true);

      const email = values.email.trim().toLowerCase();

      const { error, data } = await supabase.auth.signInWithOtp({
        email,
      });
      console.log(data, 'OTP send result');

      if (error) {
        console.log('OTP send error', error);
        Toast.show({
          type: 'error',
          text1: 'OTP send failed',
          text2: error.message || 'Unable to send OTP. Please try again.',
        });
        return;
      }

      Toast.show({
        type: 'success',
        text1: 'OTP sent',
        text2: `We’ve sent a code to ${email}`,
      });

      console.log('Navigating to OtpScreen with email:', email);
      navigate('OtpScreen', { email });
    } catch (err: any) {
      console.log('Unexpected error', err);
      Toast.show({
        type: 'error',
        text1: 'Something went wrong',
        text2: 'Please try again in a moment.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={Colors.black} barStyle="light-content" />

      <KeyboardAwareScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        enableOnAndroid
        enableAutomaticScroll
        extraScrollHeight={Platform.select({ android: 120, ios: 80 })}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Top logo section */}
        <View style={styles.headerContainer}>
          <Animatable.View
            animation="slideInLeft"
            duration={800}
            style={[
              styles.headerInner,
              { borderBottomRightRadius: screenWidth / 2.7 },
            ]}
          >
            <View style={styles.containerLogo}>
              <Animatable.Text
                animation="bounceIn"
                duration={900}
                style={styles.logoLetter}
              >
                B
              </Animatable.Text>

              <Animatable.Text
                animation="fadeInUp"
                delay={250}
                duration={800}
                style={styles.logoWord}
              >
                BAASHYAAM
              </Animatable.Text>
            </View>
          </Animatable.View>
        </View>

        {/* Form section */}
        <View
          style={[
            styles.formWrapper,
            { borderTopLeftRadius: screenWidth / 8 },
          ]}
        >
          <View style={styles.formInner}>
            <Text style={[styles.title, { fontSize: RFValue(29) }]}>
              LOGIN
            </Text>

            {/* Email */}
            <Text style={styles.label}>Email</Text>
            <CustomInput
              keyboardType="email-address"
              autoCapitalize="none"
              value={values.email}
              error={errors.email}
              onChangeText={text => handleChange('email', text)}
              placeholderText="Enter your email"
              onSubmitEditing={handleSubmit}
            />

            {/* Password */}
            <Text style={styles.label}>Password</Text>
            <CustomInput
              value={values.password}
              error={errors.password}
              onChangeText={text => handleChange('password', text)}
              password
              placeholderText="Enter your password"
              onSubmitEditing={handleSubmit}
            />

            <View style={styles.buttonContainer}>
              <CustomButton
                loading={isSubmitting}
                disabled={isSubmitting}
                onPress={handleSubmit}
                text="Log In"
              />
            </View>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.B_Color,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  headerContainer: {
    width: screenWidth,
    backgroundColor: Colors.white,
  },
  headerInner: {
    width: screenWidth,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.B_Color,
    paddingVertical: heightPercentage(4),
  },
  containerLogo: {
    width: '70%',
    height: heightPercentage(35),
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoLetter: {
    fontSize: RFValue(90),
    fontFamily: FONTS.Inter_28,
    fontWeight: '800',
    color: Colors.white,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
  logoWord: {
    marginTop: RFValue(6),
    fontSize: RFValue(22),
    fontFamily: FONTS.Inter_28_Medium,
    color: Colors.white,
    letterSpacing: 4,
  },
  formWrapper: {
    width: screenWidth,
    backgroundColor: Colors.white,
  },
  formInner: {
    backgroundColor: Colors.white,
    width: '90%',
    marginTop: '15%',
    height: '100%',
    alignSelf: 'center',
  },
  title: {
    fontFamily: FONTS.Inter_28,
    color: Colors.black,
  },
  label: {
    fontSize: RFValue(16),
    fontFamily: FONTS.Inter_28_Medium,
    color: Colors.black,
    marginTop: '5%',
  },
  buttonContainer: {
    paddingVertical: '3%',
  },
});
