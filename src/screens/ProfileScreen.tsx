
import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import { RFValue } from 'react-native-responsive-fontsize';

import { Colors } from '../theme/colors';
import { FONTS } from '../constants/Fonts';
import { screenWidth, heightPercentage } from '../utils/Scaling';
import { navigate, resetAndNavigate } from '../utils/NavigationUtil';
import { supabase } from '../services/supabaseClient';
import { clearMMKV, MMKV } from '../storage/mmkv';

const CANDIDATE_NAME = 'DINESH KUMAR';
const CANDIDATE_EMAIL = 'dineshkumar.dev5353@gmail.com';

const ProfileScreen: React.FC = () => {
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  const handleLogoutPress = () => {
    setLogoutModalVisible(true);
  };

  const handleCancelLogout = () => {
    setLogoutModalVisible(false);
  };


  
const handleConfirmLogout = async () => {
  setLogoutModalVisible(false);

  try {
  
    // await supabase.auth.signOut();
console.log('salakhlkdha')
  await clearMMKV();

    
    resetAndNavigate('Login');
  } catch (error) {
    console.log('Logout error:', error);
  }
};

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={Colors.B_Color} barStyle="light-content" />

      <View style={styles.headerContainer}>
        <Animatable.View
          animation="slideInDown"
          duration={700}
          useNativeDriver
          style={[
            styles.headerInner,
            { borderBottomRightRadius: screenWidth / 2.3 },
          ]}
        >
          <View style={styles.headerContent}>
            <Text style={styles.pageTitle}>Profile</Text>
            <Text style={styles.subtitleText}>
              Your account information at a glance.
            </Text>
          </View>
        </Animatable.View>
      </View>

      <View
        style={[
          styles.bodyWrapper,
          { borderTopLeftRadius: screenWidth / 6 },
        ]}
      >
        <View style={styles.bodyInner}>
          <Animatable.View
            animation="fadeInUp"
            duration={400}
            useNativeDriver
            style={styles.profileCard}
          >
            <View style={styles.avatarWrapper}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarInitial}>D</Text>
              </View>
            </View>

            <View style={styles.profileInfo}>
              <Text style={styles.nameText}>{CANDIDATE_NAME}</Text>
              <Text style={styles.emailText}>{CANDIDATE_EMAIL}</Text>
            </View>
          </Animatable.View>

          <Animatable.View
            animation="fadeInUp"
            duration={400}
            delay={120}
            useNativeDriver
            style={styles.logoutWrapper}
          >
            <Pressable
              onPress={handleLogoutPress}
              style={({ pressed }) => [
                styles.logoutButton,
                pressed && styles.logoutButtonPressed,
              ]}
            >
              <Text style={styles.logoutText}>Log out</Text>
            </Pressable>
          </Animatable.View>
        </View>
      </View>

      <Modal
        visible={logoutModalVisible}
        transparent
        animationType="fade"
        onRequestClose={handleCancelLogout}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Log out</Text>
            <Text style={styles.modalMessage}>
              Are you sure you want to log out?
            </Text>

            <View style={styles.modalActions}>
              <Pressable
                onPress={handleCancelLogout}
                style={({ pressed }) => [
                  styles.modalButtonSecondary,
                  pressed && styles.modalButtonSecondaryPressed,
                ]}
              >
                <Text style={styles.modalButtonSecondaryText}>Cancel</Text>
              </Pressable>

              <Pressable
                onPress={handleConfirmLogout}
                style={({ pressed }) => [
                  styles.modalButtonPrimary,
                  pressed && styles.modalButtonPrimaryPressed,
                ]}
              >
                <Text style={styles.modalButtonPrimaryText}>Log out</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.B_Color,
  },
  headerContainer: {
    width: screenWidth,
    backgroundColor: Colors.white,
  },
  headerInner: {
    width: screenWidth,
    backgroundColor: Colors.B_Color,
    paddingVertical: heightPercentage(3.5),
    paddingHorizontal: '7%',
  },
  headerContent: {
    marginTop: heightPercentage(2),
  },
  pageTitle: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(20),
    color: Colors.white,
    letterSpacing: 1.5,
  },
  subtitleText: {
    marginTop: RFValue(6),
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(12),
    color: 'rgba(255,255,255,0.85)',
  },
  bodyWrapper: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  bodyInner: {
    flex: 1,
    width: '90%',
    alignSelf: 'center',
    paddingTop: heightPercentage(4),
    paddingBottom: heightPercentage(2),
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingVertical: heightPercentage(2.5),
    paddingHorizontal: '6%',
    backgroundColor: Colors.white,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  avatarWrapper: {
    marginRight: 16,
  },
  avatarCircle: {
    width: RFValue(64),
    height: RFValue(64),
    borderRadius: RFValue(32),
    backgroundColor: Colors.B_Color,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(28),
    color: Colors.white,
  },
  profileInfo: {
    flex: 1,
  },
  nameText: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(18),
    color: Colors.black,
    marginBottom: RFValue(4),
  },
  emailText: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(12),
    color: '#777',
  },
  logoutWrapper: {
    marginTop: heightPercentage(4),
  },
  logoutButton: {
    borderRadius: 999,
    paddingVertical: heightPercentage(1.8),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ff4d4f',
  },
  logoutButtonPressed: {
    opacity: 0.85,
  },
  logoutText: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(14),
    color: Colors.white,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: '8%',
  },
  modalContainer: {
    width: '100%',
    borderRadius: 18,
    backgroundColor: Colors.white,
    paddingVertical: heightPercentage(3),
    paddingHorizontal: '7%',
  },
  modalTitle: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(16),
    color: Colors.black,
    marginBottom: RFValue(8),
  },
  modalMessage: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(12),
    color: '#666',
    marginBottom: heightPercentage(2.5),
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modalButtonSecondary: {
    paddingVertical: heightPercentage(1.2),
    paddingHorizontal: 18,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 10,
  },
  modalButtonSecondaryPressed: {
    backgroundColor: '#f5f5f5',
  },
  modalButtonSecondaryText: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(12),
    color: '#555',
  },
  modalButtonPrimary: {
    paddingVertical: heightPercentage(1.2),
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: '#ff4d4f',
  },
  modalButtonPrimaryPressed: {
    opacity: 0.9,
  },
  modalButtonPrimaryText: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(12),
    color: Colors.white,
  },
});
