// src/navigation/RootNavigator.tsx

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import ProfileScreen from '../screens/ProfileScreen';
import TasksScreen from '../screens/TasksScreen';
import OtpScreen from '../screens/OtpScreen';
import AuthGate from '../screens/AuthGate';

export type RootStackParamList = {
  Login: undefined;
  Dashboard: { userName?: string } | undefined;
  Profile: undefined;
  Tasks: undefined;
  OtpScreen: { email: string } | undefined;
  AuthGate:undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  return (

    <Stack.Navigator
      initialRouteName="AuthGate"
      screenOptions={{
        headerShown: false,  // 👈 THIS hides headers on ALL screens
      }

      }
    >



      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="AuthGate"
        component={AuthGate}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          title: 'Dashboard',
        }}
      />

      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
        }}
      />

      <Stack.Screen
        name="Tasks"
        component={TasksScreen}
        options={{
          title: 'Tasks',
        }}
      />
      <Stack.Screen
        name="OtpScreen"
        component={OtpScreen}
        options={{
          title: 'OtpScreen',
        }}
      />
    </Stack.Navigator>

  );
};

export default RootNavigator;
