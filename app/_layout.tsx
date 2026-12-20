import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { PreOrderDraftProvider } from '../contexts/PreOrderDraftContext';

export default function RootLayout() {
  return (
    <PreOrderDraftProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </PreOrderDraftProvider>
  );
}
