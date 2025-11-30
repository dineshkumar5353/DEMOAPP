// src/screens/DashboardScreen.tsx

import React, { useRef } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Pressable,
  Animated,
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import { RFValue } from 'react-native-responsive-fontsize';

import { Colors } from '../theme/colors';
import { FONTS } from '../constants/Fonts';
import { screenWidth, heightPercentage } from '../utils/Scaling';
import { navigate } from '../utils/NavigationUtil';

type DashboardCardProps = {
  title: string;
  description: string;
  onPress: () => void;
  animation?: Animatable.Animation;
};

const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  description,
  onPress,
  animation = 'fadeInUp',
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      friction: 6,
      tension: 80,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 6,
      tension: 80,
    }).start();
  };

  return (
    <Animatable.View animation={animation} duration={700}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.cardPressable}
      >
        <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
          <View style={styles.cardAccent} />
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{title}</Text>
            <Text style={styles.cardDescription}>{description}</Text>
          </View>
        </Animated.View>
      </Pressable>
    </Animatable.View>
  );
};

const DashboardScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={Colors.B_Color} barStyle="light-content" />

      {/* Top header / background */}
      <View style={styles.headerContainer}>
        <Animatable.View
          animation="slideInDown"
          duration={800}
          style={[
            styles.headerInner,
            { borderBottomRightRadius: screenWidth / 2.3 },
          ]}
        >
          <View style={styles.headerContent}>
            <Text style={styles.appTitle}>BAASHYAAM</Text>
            <Text style={styles.welcomeText}>Welcome back "DINESH" 👋</Text>
           
          </View>
        </Animatable.View>
      </View>

      {/* Main content */}
      <View
        style={[
          styles.bodyWrapper,
          { borderTopLeftRadius: screenWidth / 6 },
        ]}
      >
        <View style={styles.bodyInner}>
          <DashboardCard
            title="Profile"
            description="View and update your personal details."
            onPress={() => navigate('Profile')}
            animation="fadeInUp"
          />

          <DashboardCard
            title="Tasks"
            description="Check and manage your assigned tasks."
            onPress={() => navigate('Tasks')}
            animation="fadeInUp"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.B_Color, // same brand color as login/OTP
  },
  headerContainer: {
    width: screenWidth,
    backgroundColor: Colors.white,
  },
  headerInner: {
    width: screenWidth,
    backgroundColor: Colors.B_Color,
    paddingVertical: heightPercentage(4),
    paddingHorizontal: '7%',
  },
  headerContent: {
    marginTop: heightPercentage(2),
  },
  appTitle: {
    fontFamily: FONTS.Inter_28,
    fontSize: RFValue(20),
    color: Colors.white,
    letterSpacing: 3,
  },
  welcomeText: {
    marginTop: RFValue(10),
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(15),
    color: Colors.white,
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
  },
  cardPressable: {
    marginBottom: heightPercentage(2.5),
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    paddingVertical: heightPercentage(3),
    paddingHorizontal: '5%',
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  cardAccent: {
    width: 6,
    height: '80%',
    borderRadius: 999,
    backgroundColor: Colors.B_Color,
    marginRight: 14,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(18),
    color: Colors.black,
    marginBottom: RFValue(4),
  },
  cardDescription: {
    fontFamily: FONTS.Inter_28_Medium,
    fontSize: RFValue(12),
    color: '#777',
  },
});
