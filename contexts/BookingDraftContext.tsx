import { createContext, useContext, useState, type ReactNode } from 'react';

export type BookingSelection = {
  date: string;
  time: string;
  guests: number;
  tableNumber: number;
};

type BookingDraftContextValue = {
  selection: BookingSelection | null;
  setSelection: (selection: BookingSelection) => void;
};

const BookingDraftContext = createContext<BookingDraftContextValue | undefined>(undefined);

export function BookingDraftProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<BookingSelection | null>(null);

  return (
    <BookingDraftContext.Provider value={{ selection, setSelection }}>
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
