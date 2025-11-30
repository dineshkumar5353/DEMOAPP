import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';
import { navigationRef } from './src/utils/NavigationUtil';
import Toast from 'react-native-toast-message';

const App = () => {
  return (
    <>
      <NavigationContainer ref={navigationRef}>
        <RootNavigator />
      </NavigationContainer>

      <Toast />
    </>
  );
};

export default App;
