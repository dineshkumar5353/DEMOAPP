// src/utils/NavigationUtil.ts
import { CommonActions, createNavigationContainerRef } from '@react-navigation/native';

// 🔴 SINGLE SOURCE OF TRUTH – match RootNavigator routes
export type RootStackParamList = {
  Login: undefined;
  Dashboard: { userName?: string } | undefined;
  Profile: undefined;
  Tasks: undefined;
  OtpScreen: { email: string } | undefined;
  AuthGate: undefined;
};

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export function navigate<RouteName extends keyof RootStackParamList>(
  routeName: RouteName,
  params?: RootStackParamList[RouteName]
) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.navigate({
        name: routeName,
        params,
      })
    );
  }
}

export function resetAndNavigate<RouteName extends keyof RootStackParamList>(
  routeName: RouteName,
  params?: RootStackParamList[RouteName]
) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: routeName, params }],
      })
    );
  }
}

export function goBack() {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(CommonActions.goBack());
  }
}

export function prepareNavigation() {
  return navigationRef.isReady();
}
