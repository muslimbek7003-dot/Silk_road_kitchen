import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { BookingDraftProvider } from '../contexts/BookingDraftContext';
import { PreOrderDraftProvider } from '../contexts/PreOrderDraftContext';

export default function RootLayout() {
  return (
    <BookingDraftProvider>
      <PreOrderDraftProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
      </PreOrderDraftProvider>
    </BookingDraftProvider>
  );
}
