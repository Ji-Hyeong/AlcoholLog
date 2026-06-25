import '@/global.css';

import { GowunDodum_400Regular } from '@expo-google-fonts/gowun-dodum';
import {
  NotoSansKR_400Regular,
  NotoSansKR_500Medium,
  NotoSansKR_700Bold,
} from '@expo-google-fonts/noto-sans-kr';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { AppProviders } from '@/providers/app-providers';
import { colors } from '@/theme/tokens';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    GowunDodum: GowunDodum_400Regular,
    NotoSansKR: NotoSansKR_400Regular,
    NotoSansKRMedium: NotoSansKR_500Medium,
    NotoSansKRBold: NotoSansKR_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <AppProviders>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: colors.paper },
          headerStyle: { backgroundColor: colors.paper },
          headerShadowVisible: false,
          headerTintColor: colors.ink,
          headerTitleStyle: { fontFamily: 'NotoSansKRBold' },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="setup" options={{ title: '연결 설정', presentation: 'modal' }} />
        <Stack.Screen name="friends/new" options={{ title: '친구 추가', presentation: 'modal' }} />
        <Stack.Screen name="sessions/new" options={{ title: '술자리 기록' }} />
        <Stack.Screen name="sessions/[id]" options={{ title: '기록 상세' }} />
      </Stack>
    </AppProviders>
  );
}
