import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { formatPriceUZS } from '../../../data/menuItems';
import { formatBookingDate } from '../../../data/tables';
import { useBookingDraft } from '../../../contexts/BookingDraftContext';
import { colors } from '../../../constants/theme';

function dateFromKey(dateKey: string) {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export default function BookingConfirmedScreen() {
  const { confirmedBooking } = useBookingDraft();

  if (!confirmedBooking) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
        <View style={styles.content}>
          <Text style={styles.title}>No confirmed booking found</Text>
          <Pressable accessibilityRole="button" onPress={() => router.replace('/bookings/book')} style={styles.button}>
            <Text style={styles.buttonText}>Book a table</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.checkCircle}><Text style={styles.checkMark}>✓</Text></View>
        <Text style={styles.title}>Your table is booked!</Text>
        <Text style={styles.confirmation}>Confirmation No. {confirmedBooking.confirmationNumber}</Text>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>{formatBookingDate(dateFromKey(confirmedBooking.date))} · {confirmedBooking.time}</Text>
          <Text style={styles.detail}>{confirmedBooking.guests} guests · Table {confirmedBooking.tableNumber}</Text>
          <Text style={styles.detail}>{confirmedBooking.customerName}</Text>
          <Text style={styles.detail}>{confirmedBooking.customerPhone}</Text>
          <View style={styles.divider} />
          {confirmedBooking.preOrder.length === 0 ? (
            <Text style={styles.detail}>No pre-order added</Text>
          ) : confirmedBooking.preOrder.map((item) => (
            <Text key={item.menuItem.id} style={styles.detail}>
              {item.quantity} × {item.menuItem.name} · {formatPriceUZS(item.menuItem.priceUZS * item.quantity)}
            </Text>
          ))}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPriceUZS(confirmedBooking.totalUZS)}</Text>
          </View>
        </View>
        <Pressable accessibilityRole="button" onPress={() => router.navigate('/bookings')} style={styles.button}>
          <Text style={styles.buttonText}>My bookings</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  content: { flexGrow: 1, alignItems: 'center', paddingHorizontal: 24, paddingTop: 34, paddingBottom: 32 },
  checkCircle: { width: 82, height: 82, alignItems: 'center', justifyContent: 'center', borderRadius: 41, borderWidth: 2, borderColor: colors.green, backgroundColor: colors.surface },
  checkMark: { color: colors.green, fontSize: 44, fontWeight: '600' },
  title: { color: colors.greenDeep, fontSize: 26, lineHeight: 32, fontWeight: '700', textAlign: 'center', marginTop: 19 },
  confirmation: { color: colors.muted, fontSize: 18, textAlign: 'center', marginTop: 7 },
  summaryCard: { width: '100%', marginTop: 22, padding: 18, backgroundColor: colors.surface, borderRadius: 16, borderWidth: 1, borderColor: colors.border },
  summaryTitle: { color: colors.ink, fontSize: 19, fontWeight: '700' },
  detail: { color: colors.ink, fontSize: 18, lineHeight: 25, marginTop: 7 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 12 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.border },
  totalLabel: { color: colors.ink, fontSize: 19, fontWeight: '700' },
  totalValue: { color: colors.greenDeep, fontSize: 19, fontWeight: '800' },
  button: { width: '100%', minHeight: 62, alignItems: 'center', justifyContent: 'center', marginTop: 20, borderRadius: 16, backgroundColor: colors.green },
  buttonText: { color: colors.surface, fontSize: 20, fontWeight: '700' },
});
