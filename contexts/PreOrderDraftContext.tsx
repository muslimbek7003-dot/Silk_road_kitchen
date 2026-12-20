import { createContext, useContext, useState, type ReactNode } from 'react';

import type { MenuItem } from '../data/menuItems';

export type DraftOrderItem = {
  menuItem: MenuItem;
  quantity: number;
};

type PreOrderDraftContextValue = {
  items: DraftOrderItem[];
  addItem: (menuItem: MenuItem, quantity: number) => void;
  setQuantity: (menuItemId: string, quantity: number) => void;
  removeItem: (menuItemId: string) => void;
};

const PreOrderDraftContext = createContext<PreOrderDraftContextValue | undefined>(undefined);

export function PreOrderDraftProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<DraftOrderItem[]>([]);

  function addItem(menuItem: MenuItem, quantity: number) {
    setItems((currentItems) => {
      const matchingItem = currentItems.find((item) => item.menuItem.id === menuItem.id);
      if (matchingItem) {
        return currentItems.map((item) =>
          item.menuItem.id === menuItem.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...currentItems, { menuItem, quantity }];
    });
  }

  function setQuantity(menuItemId: string, quantity: number) {
    setItems((currentItems) => currentItems.map((item) =>
      item.menuItem.id === menuItemId
        ? { ...item, quantity: Math.max(1, quantity) }
        : item,
    ));
  }

  function removeItem(menuItemId: string) {
    setItems((currentItems) => currentItems.filter((item) => item.menuItem.id !== menuItemId));
  }

  return (
    <PreOrderDraftContext.Provider value={{ items, addItem, setQuantity, removeItem }}>
      {children}
    </PreOrderDraftContext.Provider>
  );
}

export function usePreOrderDraft() {
  const context = useContext(PreOrderDraftContext);
  if (!context) {
    throw new Error('usePreOrderDraft must be used inside PreOrderDraftProvider.');
  }
  return context;
}
