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
import { useNavigation, useRoute } from '@react-navigation/native';

import { FONTS } from '../constants/Fonts';
import { heightPercentage, screenWidth } from '../utils/Scaling';
import CustomInput from '../components/ui/CustomInputs';
import CustomButton from '../components/ui/CustomButton';
import { resetAndNavigate } from '../utils/NavigationUtil';
import { Colors } from '../theme/colors';
import { supabase } from '../services/supabaseClient';
import Toast from 'react-native-toast-message'; 
import { authStorage } from '../services/authStorage';

type OtpFormValues = {
  otp: string;
};

type OtpFormErrors = {
  otp?: string;
};

const OtpScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const email: string = route?.params?.email ?? '';

  const [values, setValues] = useState<OtpFormValues>({ otp: '' });
  const [errors, setErrors] = useState<OtpFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (value: string) => {
    // allow only digits
    const numeric = value.replace(/[^0-9]/g, '');
    setValues({ otp: numeric });

    if (errors.otp) {
      setErrors(prev => ({ ...prev, otp: undefined }));
    }
  };

  const validate = () => {
    const nextErrors: OtpFormErrors = {};
    const otp = values.otp.trim();

    if (!otp) {
      nextErrors.otp = 'OTP is required';
    } else if (otp.length < 6) {
      nextErrors.otp = 'OTP must be 6 digits';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleVerify = async () => {
   
    const isValid = validate();
    if (!isValid) {
      Toast.show({
        type: 'error',
        text1: 'Validation error',
        text2: 'Please enter a valid 6-digit OTP.',
      });
      return;
    }

    if (!email) {
      Toast.show({
        type: 'error',
        text1: 'Missing email',
        text2: 'Please go back and request a new code.',
      });
      return;
    }

    try {
      setIsSubmitting(true);

      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token: values.otp.trim(),
        type: 'email', // Email OTP
      });

      if (error) {
        console.log('OTP verify error:', error);
        Toast.show({
          type: 'error',
          text1: 'OTP verification failed',
          text2: error.message || 'Invalid or expired code.',
        });
        return;
      }

      console.log('OTP verify success:', data);
  authStorage.setLoggedIn(email);
      Toast.show({
        type: 'success',
        text1: 'Login successful',
        text2: 'Welcome to BAASHYAAM!',
      });

    
 
     resetAndNavigate('Dashboard')
    } catch (err: any) {
      console.log('Unexpected OTP error', err);
      Toast.show({
        type: 'error',
        text1: 'Something went wrong',
        text2: 'Please try again.',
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

        
        <View
          style={[
            styles.formWrapper,
            { borderTopLeftRadius: screenWidth / 8 },
          ]}
        >
          <View style={styles.formInner}>
            <Text style={[styles.title, { fontSize: RFValue(26) }]}>
              ENTER OTP
            </Text>

            {email ? (
              <Text style={styles.subtitle}>
                We have sent a 6-digit code to{' '}
                <Text style={styles.subtitleEmail}>{email}</Text>
              </Text>
            ) : (
              <Text style={styles.subtitle}>
                Enter the 6-digit code sent to your email.
              </Text>
            )}

            
            <Text style={styles.label}>One-Time Passcode</Text>
            <CustomInput
              keyboardType="number-pad"
              autoCapitalize="none"
              value={values.otp}
              error={errors.otp}
              onChangeText={handleChange}
              placeholderText="Enter 6-digit code"
              maxLength={6}
              onSubmitEditing={handleVerify}
            />

            <View style={styles.buttonContainer}>
              <CustomButton
                loading={isSubmitting}
                disabled={isSubmitting}
                onPress={handleVerify}
                text="Verify & Continue"
              />
            </View>

            <View style={styles.infoContainer}>
              <Text style={styles.infoText}>
                Didn&apos;t receive the code? Check your spam folder or request a new
                one from the login screen.
              </Text>
            </View>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default OtpScreen;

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
  subtitle: {
    marginTop: RFValue(8),
    fontSize: RFValue(13),
    fontFamily: FONTS.Inter_28_Medium,
    color: '#555',
  },
  subtitleEmail: {
    color: Colors.B_Color,
    fontFamily: FONTS.Inter_28_Medium,
  },
  label: {
    fontSize: RFValue(16),
    fontFamily: FONTS.Inter_28_Medium,
    color: Colors.black,
    marginTop: '8%',
  },
  buttonContainer: {
    paddingVertical: '5%',
  },
  infoContainer: {
    marginTop: RFValue(4),
  },
  infoText: {
    fontSize: RFValue(11),
    color: '#777',
    fontFamily: FONTS.Inter_28_Medium,
  },
});
