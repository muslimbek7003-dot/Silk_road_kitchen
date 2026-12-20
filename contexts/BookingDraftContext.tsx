import AsyncStorage from '@react-native-async-storage/async-storage';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import type { DraftOrderItem } from './PreOrderDraftContext';
import { colors } from '../constants/theme';

const STORAGE_KEY = '@silk-road-kitchen/bookings-v1';

type BookingStatus = 'confirmed' | 'cancelled';

export type BookingSelection = {
  date: string;
  time: string;
  guests: number;
  tableNumber: number;
};

export type ConfirmedBooking = BookingSelection & {
  confirmationNumber: string;
  customerName: string;
  customerPhone: string;
  preOrder: DraftOrderItem[];
  totalUZS: number;
  status: BookingStatus;
};

type BookingDraftContextValue = {
  selection: BookingSelection | null;
  setSelection: (selection: BookingSelection) => void;
  confirmedBooking: ConfirmedBooking | null;
  bookings: ConfirmedBooking[];
  addBooking: (booking: ConfirmedBooking) => Promise<void>;
  cancelBooking: (confirmationNumber: string) => Promise<void>;
  storageError: string | null;
};

const BookingDraftContext = createContext<BookingDraftContextValue | undefined>(undefined);

function isStoredBooking(value: unknown): value is ConfirmedBooking {
  if (!value || typeof value !== 'object') return false;
  const booking = value as Partial<ConfirmedBooking>;
  return (
    typeof booking.date === 'string' &&
    typeof booking.time === 'string' &&
    typeof booking.guests === 'number' &&
    typeof booking.tableNumber === 'number' &&
    typeof booking.confirmationNumber === 'string' &&
    typeof booking.customerName === 'string' &&
    typeof booking.customerPhone === 'string' &&
    typeof booking.totalUZS === 'number' &&
    (booking.status === 'confirmed' || booking.status === 'cancelled') &&
    Array.isArray(booking.preOrder) &&
    booking.preOrder.every((item) =>
      typeof item.quantity === 'number' &&
      typeof item.menuItem?.id === 'string' &&
      typeof item.menuItem?.name === 'string' &&
      typeof item.menuItem?.priceUZS === 'number',
    )
  );
}

export function BookingDraftProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<BookingSelection | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null);
  const [bookings, setBookings] = useState<ConfirmedBooking[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadBookings() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (!active) return;
        if (!saved) {
          setBookings([]);
        } else {
          const parsed: unknown = JSON.parse(saved);
          if (!Array.isArray(parsed) || !parsed.every(isStoredBooking)) {
            throw new Error('Saved booking data has an unexpected format.');
          }
          setBookings(parsed);
        }
      } catch {
        if (active) {
          setBookings([]);
          setStorageError('Saved bookings could not be read. You can still create a new booking.');
        }
      } finally {
        if (active) setIsLoaded(true);
      }
    }

    void loadBookings();
    return () => { active = false; };
  }, []);

  async function persistBookings(nextBookings: ConfirmedBooking[]) {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextBookings));
      setStorageError(null);
    } catch {
      setStorageError('Bookings are shown here, but could not be saved on this device.');
    }
  }

  async function addBooking(booking: ConfirmedBooking) {
    const nextBookings = [booking, ...bookings.filter((item) => item.confirmationNumber !== booking.confirmationNumber)];
    setConfirmedBooking(booking);
    setBookings(nextBookings);
    await persistBookings(nextBookings);
  }

  async function cancelBooking(confirmationNumber: string) {
    const nextBookings = bookings.map((booking) =>
      booking.confirmationNumber === confirmationNumber
        ? { ...booking, status: 'cancelled' as const }
        : booking,
    );
    setBookings(nextBookings);
    await persistBookings(nextBookings);
  }

  if (!isLoaded) {
    return (
      <View style={styles.loadingScreen}>
        <ActivityIndicator size="large" color={colors.green} />
      </View>
    );
  }

  return (
    <BookingDraftContext.Provider value={{
      selection,
      setSelection,
      confirmedBooking,
      bookings,
      addBooking,
      cancelBooking,
      storageError,
    }}>
      {children}
    </BookingDraftContext.Provider>
  );
}

const styles = StyleSheet.create({
  loadingScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.paper,
  },
});

export function useBookingDraft() {
  const context = useContext(BookingDraftContext);
  if (!context) {
    throw new Error('useBookingDraft must be used inside BookingDraftProvider.');
  }
  return context;
}
