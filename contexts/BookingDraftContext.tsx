import { createContext, useContext, useState, type ReactNode } from 'react';

import type { DraftOrderItem } from './PreOrderDraftContext';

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
};

type BookingDraftContextValue = {
  selection: BookingSelection | null;
  setSelection: (selection: BookingSelection) => void;
  confirmedBooking: ConfirmedBooking | null;
  setConfirmedBooking: (booking: ConfirmedBooking) => void;
};

const BookingDraftContext = createContext<BookingDraftContextValue | undefined>(undefined);

export function BookingDraftProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<BookingSelection | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null);

  return (
    <BookingDraftContext.Provider value={{ selection, setSelection, confirmedBooking, setConfirmedBooking }}>
      {children}
    </BookingDraftContext.Provider>
  );
}

export function useBookingDraft() {
  const context = useContext(BookingDraftContext);
  if (!context) {
    throw new Error('useBookingDraft must be used inside BookingDraftProvider.');
  }
  return context;
}
