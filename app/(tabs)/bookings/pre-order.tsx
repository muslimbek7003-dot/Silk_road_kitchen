import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { formatPriceUZS } from '../../../data/menuItems';
import { isPreOrderOpen } from '../../../data/bookingTime';
import { formatBookingDate } from '../../../data/tables';
import { useBookingDraft } from '../../../contexts/BookingDraftContext';
import { usePreOrderDraft } from '../../../contexts/PreOrderDraftContext';
import { colors } from '../../../constants/theme';

function dateFromKey(dateKey: string) {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export default function PreOrderScreen() {
  const { selection, addBooking } = useBookingDraft();
  const { items, setQuantity, removeItem } = usePreOrderDraft();
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  const preOrderOpen = selection ? isPreOrderOpen(selection.date, selection.time, now) : false;
  const totalUZS = useMemo(
    () => items.reduce((total, item) => total + item.menuItem.priceUZS * item.quantity, 0),
    [items],
  );

  function canEditPreOrder() {
    if (!selection || !isPreOrderOpen(selection.date, selection.time)) {
      setNow(new Date());
      return false;
    }
    return true;
  }

  function changeDishQuantity(menuItemId: string, quantity: number) {
    if (canEditPreOrder()) setQuantity(menuItemId, quantity);
  }

  function removeDish(menuItemId: string) {
    if (canEditPreOrder()) removeItem(menuItemId);
  }

  async function confirmBooking() {
    if (!selection) return;
    if (!customerName.trim()) {
      setFormMessage('Please enter the guest name.');
      return;
    }
    if (customerPhone.replace(/\D/g, '').length < 7) {
      setFormMessage('Please enter a phone number with at least 7 digits.');
      return;
    }

    const confirmationNumber = `SRK-${String(Date.now()).slice(-6)}`;
    await addBooking({
      ...selection,
      confirmationNumber,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      preOrder: items.map((item) => ({ ...item })),
      totalUZS,
      status: 'confirmed',
    });
    router.replace('/bookings/confirmed');
  }

  if (!selection) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
        <View style={styles.emptyState}>
          <Text style={styles.title}>Choose a table first</Text>
          <Pressable accessibilityRole="button" onPress={() => router.push('/bookings/book')} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Book a table</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹  Back to booking</Text>
        </Pressable>
        <Text style={styles.eyebrow}>YOUR VISIT</Text>
        <Text style={styles.title}>Pre-order</Text>
        <View style={styles.bookingCard}>
          <Text style={styles.bookingDate}>{formatBookingDate(dateFromKey(selection.date))} · {selection.time}</Text>
          <Text style={styles.bookingDetail}>{selection.guests} guests · Table {selection.tableNumber}</Text>
        </View>

        {!preOrderOpen ? (
          <View accessibilityLiveRegion="polite" style={styles.cutoffCard}>
            <Text style={styles.cutoffTitle}>Pre-orders are closed</Text>
            <Text style={styles.cutoffText}>Dishes can only be added or changed up to 2 hours before your booking. You can still confirm your table.</Text>
          </View>
        ) : null}

        <Text style={styles.sectionTitle}>DISHES</Text>
        {items.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No dishes added yet</Text>
            <Text style={styles.emptyText}>You can confirm the table without a pre-order.</Text>
          </View>
        ) : (
          <View style={styles.orderItems}>
            {items.map((item) => {
              const subtotal = item.menuItem.priceUZS * item.quantity;
              return (
                <View key={item.menuItem.id} style={styles.orderItem}>
                  <View style={styles.itemHeading}>
                    <Text style={styles.itemName}>{item.menuItem.name}</Text>
                    <Text style={styles.itemPrice}>{formatPriceUZS(subtotal)}</Text>
                  </View>
                  <Text style={styles.unitPrice}>{formatPriceUZS(item.menuItem.priceUZS)} each</Text>
                  <View style={styles.quantityRow}>
                    <Text style={styles.quantityLabel}>Quantity</Text>
                    <View style={styles.stepper}>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Decrease ${item.menuItem.name} quantity`}
                        accessibilityState={{ disabled: !preOrderOpen || item.quantity === 1 }}
                        disabled={!preOrderOpen || item.quantity === 1}
                        onPress={() => changeDishQuantity(item.menuItem.id, item.quantity - 1)}
                        style={[styles.stepButton, (!preOrderOpen || item.quantity === 1) && styles.stepDisabled]}
                      ><Text style={styles.stepText}>−</Text></Pressable>
                      <Text style={styles.quantity}>{item.quantity}</Text>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Increase ${item.menuItem.name} quantity`}
                        accessibilityState={{ disabled: !preOrderOpen }}
                        disabled={!preOrderOpen}
                        onPress={() => changeDishQuantity(item.menuItem.id, item.quantity + 1)}
                        style={[styles.stepButton, !preOrderOpen && styles.stepDisabled]}
                      ><Text style={styles.stepText}>+</Text></Pressable>
                    </View>
                  </View>
                  {preOrderOpen ? (
                    <Pressable accessibilityRole="button" onPress={() => removeDish(item.menuItem.id)} style={styles.removeButton}>
                      <Text style={styles.removeText}>Remove dish</Text>
                    </Pressable>
                  ) : null}
                </View>
              );
            })}
          </View>
        )}

        {preOrderOpen ? (
          <Pressable accessibilityRole="button" onPress={() => router.push('/menu')} style={styles.addDishButton}>
            <Text style={styles.addDishText}>+ Add dish from menu</Text>
          </Pressable>
        ) : null}

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatPriceUZS(totalUZS)}</Text>
        </View>

        <Text style={styles.sectionTitle}>GUEST DETAILS</Text>
        <Text style={styles.fieldLabel}>Name</Text>
        <TextInput
          accessibilityLabel="Guest name"
          autoCapitalize="words"
          onChangeText={(value) => { setCustomerName(value); setFormMessage(''); }}
          placeholder="Your name"
          placeholderTextColor={colors.muted}
          returnKeyType="next"
          style={styles.input}
          value={customerName}
        />
        <Text style={styles.fieldLabel}>Phone</Text>
        <TextInput
          accessibilityLabel="Guest phone number"
          keyboardType="phone-pad"
          onChangeText={(value) => { setCustomerPhone(value); setFormMessage(''); }}
          placeholder="+998 90 123 45 67"
          placeholderTextColor={colors.muted}
          style={styles.input}
          value={customerPhone}
        />
        {formMessage ? <Text accessibilityLiveRegion="polite" style={styles.formMessage}>{formMessage}</Text> : null}

        <Pressable accessibilityRole="button" onPress={confirmBooking} style={({ pressed }) => [styles.confirmButton, pressed && styles.pressed]}>
          <Text style={styles.confirmText}>Confirm booking</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  content: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 34 },
  backButton: { minHeight: 56, justifyContent: 'center', alignSelf: 'flex-start', paddingRight: 16 },
  backText: { color: colors.green, fontSize: 18, fontWeight: '700' },
  eyebrow: { color: colors.gold, fontSize: 13, fontWeight: '800', letterSpacing: 1.8, marginTop: 10 },
  title: { color: colors.greenDeep, fontSize: 34, lineHeight: 40, fontWeight: '700', marginTop: 5 },
  bookingCard: { marginTop: 16, padding: 15, backgroundColor: colors.surface, borderRadius: 15, borderWidth: 1, borderColor: colors.border },
  bookingDate: { color: colors.greenDeep, fontSize: 18, fontWeight: '700' },
  bookingDetail: { color: colors.ink, fontSize: 18, marginTop: 5 },
  cutoffCard: { marginTop: 14, padding: 15, backgroundColor: '#FFF0E9', borderRadius: 14, borderWidth: 1, borderColor: '#E6B7A5' },
  cutoffTitle: { color: '#8B321E', fontSize: 18, fontWeight: '700' },
  cutoffText: { color: colors.ink, fontSize: 18, lineHeight: 25, marginTop: 6 },
  sectionTitle: { color: colors.green, fontSize: 14, fontWeight: '800', letterSpacing: 1.4, marginTop: 22, marginBottom: 10 },
  emptyCard: { padding: 15, backgroundColor: colors.surface, borderRadius: 14, borderWidth: 1, borderColor: colors.border },
  emptyTitle: { color: colors.ink, fontSize: 18, fontWeight: '700' },
  emptyText: { color: colors.muted, fontSize: 18, lineHeight: 25, marginTop: 5 },
  orderItems: { gap: 10 },
  orderItem: { padding: 15, backgroundColor: colors.surface, borderRadius: 14, borderWidth: 1, borderColor: colors.border },
  itemHeading: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  itemName: { flex: 1, color: colors.ink, fontSize: 18, fontWeight: '700' },
  itemPrice: { color: colors.ink, fontSize: 18, fontWeight: '700' },
  unitPrice: { color: colors.muted, fontSize: 18, marginTop: 4 },
  quantityRow: { minHeight: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  quantityLabel: { color: colors.ink, fontSize: 18 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  stepButton: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center', borderRadius: 14, borderWidth: 1.5, borderColor: colors.green },
  stepDisabled: { backgroundColor: '#F0EFE9', borderColor: colors.border },
  stepText: { color: colors.green, fontSize: 27, fontWeight: '600' },
  quantity: { minWidth: 24, color: colors.ink, fontSize: 20, fontWeight: '700', textAlign: 'center' },
  removeButton: { minHeight: 56, justifyContent: 'center', alignSelf: 'flex-start' },
  removeText: { color: '#8B321E', fontSize: 18, fontWeight: '600' },
  addDishButton: { minHeight: 58, alignItems: 'center', justifyContent: 'center', marginTop: 12, borderRadius: 14, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.green },
  addDishText: { color: colors.green, fontSize: 18, fontWeight: '700' },
  totalRow: { minHeight: 66, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, paddingHorizontal: 14, backgroundColor: '#EEE9D9', borderRadius: 14 },
  totalLabel: { color: colors.ink, fontSize: 19, fontWeight: '700' },
  totalValue: { color: colors.greenDeep, fontSize: 19, fontWeight: '800' },
  fieldLabel: { color: colors.ink, fontSize: 18, fontWeight: '600', marginTop: 10, marginBottom: 6 },
  input: { minHeight: 58, paddingHorizontal: 14, color: colors.ink, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 13, fontSize: 18 },
  formMessage: { color: '#8B321E', fontSize: 18, marginTop: 10 },
  confirmButton: { minHeight: 62, alignItems: 'center', justifyContent: 'center', marginTop: 18, borderRadius: 16, backgroundColor: colors.green },
  confirmText: { color: colors.surface, fontSize: 20, fontWeight: '700' },
  pressed: { opacity: 0.82 },
  emptyState: { flex: 1, justifyContent: 'center', paddingHorizontal: 24, gap: 20 },
  primaryButton: { minHeight: 62, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: colors.green },
  primaryButtonText: { color: colors.surface, fontSize: 20, fontWeight: '700' },
});
