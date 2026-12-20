import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';

import { DishArtwork } from '../../../components/DishArtwork';
import { colors } from '../../../constants/theme';
import { menuItems, formatPriceUZS } from '../../../data/menuItems';
import { usePreOrderDraft } from '../../../contexts/PreOrderDraftContext';
import { useBookingDraft } from '../../../contexts/BookingDraftContext';
import { isPreOrderOpen } from '../../../data/bookingTime';

export function generateStaticParams() {
  return menuItems.map((item) => ({ id: item.id }));
}

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const menuItem = menuItems.find((item) => item.id === id);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [now, setNow] = useState(() => new Date());
  const { addItem } = usePreOrderDraft();
  const { selection } = useBookingDraft();
  const preOrderOpen = !selection || isPreOrderOpen(selection.date, selection.time, now);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  if (!menuItem) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
        <Pressable accessibilityRole="button" onPress={() => router.replace('/menu')} style={styles.backButton}>
          <Text style={styles.backText}>‹  Back to menu</Text>
        </Pressable>
        <Text style={styles.notFound}>Dish not found</Text>
      </SafeAreaView>
    );
  }

  function handleAddToPreOrder() {
    if (!menuItem) return;
    if (selection && !isPreOrderOpen(selection.date, selection.time)) {
      setMessage('Pre-orders close 2 hours before the booking.');
      return;
    }
    addItem(menuItem, quantity);
    setMessage(`${quantity} × ${menuItem.name} added to your pre-order.`);
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹  Menu</Text>
        </Pressable>

        <DishArtwork label={menuItem.name} photo={menuItem.photo} large />

        <View style={styles.titleRow}>
          <Text style={styles.title}>{menuItem.name}</Text>
          <Text style={styles.price}>{formatPriceUZS(menuItem.priceUZS)}</Text>
        </View>

        <View style={styles.prepCard}>
          <View style={styles.prepDot} />
          <View>
            <Text style={styles.prepLabel}>PREPARATION TIME</Text>
            <Text style={styles.prepValue}>{menuItem.prepMinutes} minutes</Text>
          </View>
        </View>

        <View style={styles.quantitySection}>
          <Text style={styles.quantityLabel}>Quantity</Text>
          <View style={styles.stepper}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Decrease quantity"
              accessibilityState={{ disabled: quantity === 1 || !preOrderOpen }}
              disabled={quantity === 1 || !preOrderOpen}
              onPress={() => setQuantity((current) => Math.max(1, current - 1))}
              style={[styles.stepButton, (quantity === 1 || !preOrderOpen) && styles.stepButtonDisabled]}
            >
              <Text style={styles.stepButtonText}>−</Text>
            </Pressable>
            <Text accessibilityLiveRegion="polite" style={styles.quantityValue}>{quantity}</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Increase quantity"
              accessibilityState={{ disabled: !preOrderOpen }}
              disabled={!preOrderOpen}
              onPress={() => setQuantity((current) => current + 1)}
              style={[styles.stepButton, !preOrderOpen && styles.stepButtonDisabled]}
            >
              <Text style={styles.stepButtonText}>+</Text>
            </Pressable>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !preOrderOpen }}
          disabled={!preOrderOpen}
          onPress={handleAddToPreOrder}
          style={({ pressed }) => [styles.addButton, !preOrderOpen && styles.addButtonDisabled, pressed && styles.buttonPressed]}
        >
          <Text style={[styles.addButtonText, !preOrderOpen && styles.addButtonTextDisabled]}>
            {preOrderOpen ? 'Add to pre-order' : 'Pre-order closed'}
          </Text>
        </Pressable>
        {selection && message ? (
          <Pressable accessibilityRole="button" onPress={() => router.replace('/bookings/pre-order')} style={styles.returnButton}>
            <Text style={styles.returnButtonText}>Return to pre-order</Text>
          </Pressable>
        ) : null}
        {!preOrderOpen ? (
          <Text accessibilityLiveRegion="polite" style={styles.cutoffMessage}>
            Pre-orders close 2 hours before the booking. You can still confirm your table without dishes.
          </Text>
        ) : null}
        {message ? <Text accessibilityLiveRegion="polite" style={styles.successMessage}>{message}</Text> : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 28,
  },
  backButton: {
    minHeight: 56,
    justifyContent: 'center',
    alignSelf: 'flex-start',
    paddingRight: 18,
  },
  backText: {
    color: colors.green,
    fontSize: 18,
    fontWeight: '700',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 18,
  },
  title: {
    flex: 1,
    color: colors.greenDeep,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '700',
  },
  price: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 5,
  },
  prepCard: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 18,
    paddingHorizontal: 16,
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  prepDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.gold,
  },
  prepLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  prepValue: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 3,
  },
  quantitySection: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  quantityLabel: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  stepButton: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.green,
  },
  stepButtonDisabled: {
    backgroundColor: '#F0EFE9',
    borderColor: colors.border,
  },
  stepButtonText: {
    color: colors.green,
    fontSize: 28,
    lineHeight: 32,
    fontWeight: '600',
  },
  quantityValue: {
    minWidth: 24,
    color: colors.ink,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
  addButton: {
    minHeight: 62,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    borderRadius: 16,
    backgroundColor: colors.green,
  },
  addButtonText: {
    color: colors.surface,
    fontSize: 20,
    fontWeight: '700',
  },
  addButtonDisabled: { backgroundColor: '#D8D8D0' },
  addButtonTextDisabled: { color: '#5E645F' },
  returnButton: { minHeight: 56, alignItems: 'center', justifyContent: 'center', marginTop: 10, borderRadius: 14, borderWidth: 1.5, borderColor: colors.green },
  returnButtonText: { color: colors.green, fontSize: 18, fontWeight: '700' },
  cutoffMessage: { color: '#8B321E', fontSize: 18, lineHeight: 25, textAlign: 'center', marginTop: 12 },
  buttonPressed: {
    opacity: 0.82,
  },
  successMessage: {
    color: colors.green,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 14,
  },
  notFound: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '700',
    marginTop: 16,
  },
});
