import { Tabs } from 'expo-router';

const colors = {
  green: '#174B38',
  muted: '#6C756E',
  gold: '#B98A2D',
  paper: '#FFFEFA',
  line: '#E6E4DA',
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.green,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          width: '100%',
          height: 76,
          paddingTop: 10,
          paddingBottom: 10,
          backgroundColor: colors.paper,
          borderTopColor: colors.line,
        },
        tabBarLabelStyle: {
          fontSize: 16,
          fontWeight: '600',
          flexShrink: 1,
        },
        tabBarItemStyle: { flex: 1, minWidth: 0 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: () => null }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarIcon: () => null }} />
      <Tabs.Screen name="bookings" options={{ title: 'My Bookings', tabBarIcon: () => null }} />
    </Tabs>
  );
}
