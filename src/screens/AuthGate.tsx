import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { authStorage } from '../services/authStorage';
import { resetAndNavigate } from '../utils/NavigationUtil';
import { Colors } from '../theme/colors';
import { FONTS } from '../constants/Fonts';
import { RFValue } from 'react-native-responsive-fontsize';

const AuthGate: React.FC = () => {
  useEffect(() => {
    const checkLogin = async () => {
      const loggedIn = await authStorage.isLoggedIn();
      console.log(loggedIn,'adkjadk')
      resetAndNavigate(loggedIn ? 'Dashboard' : 'Login');
    };

    checkLogin();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logoWrapper}>
        <Text style={styles.logoLetter}>B</Text>
        <Text style={styles.logoWord}>BAASHYAAM</Text>
      </View>

      <ActivityIndicator size="large" color={Colors.white} style={styles.loader} />
    </View>
  );
};

export default AuthGate;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.B_Color,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoWrapper: {
    alignItems: 'center',
    marginBottom: RFValue(20),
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
    fontSize: RFValue(24),
    fontFamily: FONTS.Inter_28_Medium,
    color: Colors.white,
    letterSpacing: 4,
  },

  loader: {
    marginTop: RFValue(10),
  },
});
