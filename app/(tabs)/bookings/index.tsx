import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { formatPriceUZS } from '../../../data/menuItems';
import { formatBookingDate } from '../../../data/tables';
import { useBookingDraft, type ConfirmedBooking } from '../../../contexts/BookingDraftContext';
import { colors } from '../../../constants/theme';

function bookingDateTime(booking: ConfirmedBooking) {
  const [year, month, day] = booking.date.split('-').map(Number);
  const [hour, minute] = booking.time.split(':').map(Number);
  return new Date(year, month - 1, day, hour, minute);
}

function dateFromKey(dateKey: string) {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export default function BookingsScreen() {
  const { bookings, cancelBooking, storageError } = useBookingDraft();
  const [now, setNow] = useState(() => new Date());
  const [pendingCancellation, setPendingCancellation] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const upcoming = useMemo(() => bookings
    .filter((booking) => booking.status === 'confirmed' && bookingDateTime(booking) > now)
    .sort((a, b) => bookingDateTime(a).getTime() - bookingDateTime(b).getTime()), [bookings, now]);
  const past = useMemo(() => bookings
    .filter((booking) => booking.status === 'cancelled' || bookingDateTime(booking) <= now)
    .sort((a, b) => bookingDateTime(b).getTime() - bookingDateTime(a).getTime()), [bookings, now]);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>YOUR VISITS</Text>
        <Text style={styles.title}>My bookings</Text>
        {storageError ? (
          <View accessibilityLiveRegion="polite" style={styles.errorCard}>
            <Text style={styles.errorText}>{storageError}</Text>
          </View>
        ) : null}

        {bookings.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.ornament} />
            <Text style={styles.emptyTitle}>Your table, your time.</Text>
            <Text style={styles.emptyText}>Your confirmed reservations will be easy to find here.</Text>
          </View>
        ) : (
          <>
            <Text style={styles.sectionTitle}>UPCOMING</Text>
            {upcoming.length === 0 ? (
              <View style={styles.emptySection}><Text style={styles.emptySectionText}>No upcoming bookings.</Text></View>
            ) : upcoming.map((booking) => (
              <BookingCard
                key={booking.confirmationNumber}
                booking={booking}
                statusLabel="Confirmed"
                canCancel
                pendingCancellation={pendingCancellation === booking.confirmationNumber}
                onRequestCancel={() => setPendingCancellation(booking.confirmationNumber)}
                onKeep={() => setPendingCancellation(null)}
                onConfirmCancel={async () => {
                  await cancelBooking(booking.confirmationNumber);
                  setPendingCancellation(null);
                }}
              />
            ))}

            <Text style={styles.sectionTitle}>PAST</Text>
            {past.length === 0 ? (
              <View style={styles.emptySection}><Text style={styles.emptySectionText}>Past visits will appear here.</Text></View>
            ) : past.map((booking) => (
              <BookingCard
                key={booking.confirmationNumber}
                booking={booking}
                statusLabel={booking.status === 'cancelled' ? 'Cancelled' : 'Past'}
                canCancel={false}
                pendingCancellation={false}
                onRequestCancel={() => undefined}
                onKeep={() => undefined}
                onConfirmCancel={() => undefined}
              />
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

type BookingCardProps = {
  booking: ConfirmedBooking;
  statusLabel: string;
  canCancel: boolean;
  pendingCancellation: boolean;
  onRequestCancel: () => void;
  onKeep: () => void;
  onConfirmCancel: () => void;
};

function BookingCard({
  booking,
  statusLabel,
  canCancel,
  pendingCancellation,
  onRequestCancel,
  onKeep,
  onConfirmCancel,
}: BookingCardProps) {
  return (
    <View style={styles.bookingCard}>
      <View style={styles.cardHeading}>
        <Text style={styles.bookingDate}>{formatBookingDate(dateFromKey(booking.date))}, {booking.time}</Text>
        <View style={[styles.statusBadge, booking.status === 'cancelled' && styles.cancelledBadge]}>
          <Text style={[styles.statusText, booking.status === 'cancelled' && styles.cancelledText]}>{statusLabel}</Text>
        </View>
      </View>
      <Text style={styles.detail}>{booking.guests} guests · Table {booking.tableNumber}</Text>
      <Text style={styles.confirmation}>Confirmation No. {booking.confirmationNumber}</Text>
      <View style={styles.orderDetails}>
        {booking.preOrder.length === 0 ? (
          <Text style={styles.orderLine}>No pre-order</Text>
        ) : booking.preOrder.map((item) => (
          <Text key={item.menuItem.id} style={styles.orderLine}>
            {item.quantity} × {item.menuItem.name}
          </Text>
        ))}
      </View>
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>{formatPriceUZS(booking.totalUZS)}</Text>
      </View>

      {canCancel ? (
        pendingCancellation ? (
          <View accessibilityLiveRegion="polite" style={styles.confirmCancelCard}>
            <Text style={styles.confirmCancelTitle}>Cancel this booking?</Text>
            <View style={styles.cancelActions}>
              <Pressable accessibilityRole="button" onPress={onKeep} style={styles.keepButton}>
                <Text style={styles.keepText}>Keep booking</Text>
              </Pressable>
              <Pressable accessibilityRole="button" onPress={onConfirmCancel} style={styles.confirmCancelButton}>
                <Text style={styles.confirmCancelText}>Cancel booking</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <Pressable accessibilityRole="button" onPress={onRequestCancel} style={styles.cancelButton}>
            <Text style={styles.cancelButtonText}>Cancel booking</Text>
          </Pressable>
        )
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  content: { paddingHorizontal: 24, paddingTop: 28, paddingBottom: 34 },
  eyebrow: { color: colors.gold, fontSize: 13, fontWeight: '800', letterSpacing: 1.8 },
  title: { color: colors.greenDeep, fontSize: 36, lineHeight: 42, fontWeight: '700', marginTop: 8, marginBottom: 8 },
  errorCard: { marginTop: 12, padding: 14, backgroundColor: '#FFF0E9', borderRadius: 14, borderWidth: 1, borderColor: '#E6B7A5' },
  errorText: { color: '#8B321E', fontSize: 18, lineHeight: 25 },
  emptyCard: { marginTop: 20, minHeight: 200, padding: 22, borderRadius: 20, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, justifyContent: 'center' },
  ornament: { width: 38, height: 4, borderRadius: 2, backgroundColor: colors.gold, marginBottom: 18 },
  emptyTitle: { color: colors.green, fontSize: 22, fontWeight: '700' },
  emptyText: { color: colors.muted, fontSize: 18, lineHeight: 26, marginTop: 10 },
  sectionTitle: { color: colors.green, fontSize: 14, fontWeight: '800', letterSpacing: 1.5, marginTop: 22, marginBottom: 10 },
  emptySection: { minHeight: 60, justifyContent: 'center', padding: 14, backgroundColor: colors.surface, borderRadius: 14, borderWidth: 1, borderColor: colors.border },
  emptySectionText: { color: colors.muted, fontSize: 18 },
  bookingCard: { marginBottom: 12, padding: 15, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  cardHeading: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 },
  bookingDate: { flex: 1, color: colors.ink, fontSize: 18, lineHeight: 24, fontWeight: '700' },
  statusBadge: { paddingHorizontal: 9, paddingVertical: 5, borderRadius: 12, backgroundColor: '#E8F1E9' },
  cancelledBadge: { backgroundColor: '#FFF0E9' },
  statusText: { color: colors.greenDeep, fontSize: 14, fontWeight: '700' },
  cancelledText: { color: '#8B321E' },
  detail: { color: colors.ink, fontSize: 18, marginTop: 7 },
  confirmation: { color: colors.muted, fontSize: 18, marginTop: 5 },
  orderDetails: { gap: 3, marginTop: 12 },
  orderLine: { color: colors.ink, fontSize: 18, lineHeight: 24 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: colors.border },
  totalLabel: { color: colors.ink, fontSize: 18, fontWeight: '700' },
  totalValue: { color: colors.greenDeep, fontSize: 18, fontWeight: '800' },
  cancelButton: { minHeight: 58, alignItems: 'center', justifyContent: 'center', marginTop: 12, borderRadius: 14, borderWidth: 1.5, borderColor: colors.green },
  cancelButtonText: { color: colors.green, fontSize: 18, fontWeight: '700' },
  confirmCancelCard: { marginTop: 12, padding: 12, backgroundColor: '#FFF0E9', borderRadius: 14, borderWidth: 1, borderColor: '#E6B7A5' },
  confirmCancelTitle: { color: '#8B321E', fontSize: 18, fontWeight: '700' },
  cancelActions: { flexDirection: 'row', gap: 8, marginTop: 10 },
  keepButton: { flex: 1, minHeight: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: colors.surface },
  keepText: { color: colors.greenDeep, fontSize: 18, fontWeight: '700' },
  confirmCancelButton: { flex: 1, minHeight: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: '#8B321E' },
  confirmCancelText: { color: colors.surface, fontSize: 18, fontWeight: '700' },
});
