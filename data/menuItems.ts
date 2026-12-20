import type { ImageSourcePropType } from 'react-native';

export type MenuCategory = 'Mains' | 'Salads';

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  priceUZS: number;
  prepMinutes: number;
  photo?: ImageSourcePropType;
};

export const menuItems: MenuItem[] = [
  {
    id: 'plov',
    name: 'Plov',
    category: 'Mains',
    priceUZS: 65_000,
    prepMinutes: 60,
  },
  {
    id: 'lagman',
    name: 'Lagman',
    category: 'Mains',
    priceUZS: 48_000,
    prepMinutes: 30,
  },
  {
    id: 'shashlik',
    name: 'Shashlik',
    category: 'Mains',
    priceUZS: 55_000,
    prepMinutes: 35,
  },
  {
    id: 'achichuk-salad',
    name: 'Achichuk salad',
    category: 'Salads',
    priceUZS: 18_000,
    prepMinutes: 10,
  },
  {
    id: 'vinaigrette',
    name: 'Vinaigrette',
    category: 'Salads',
    priceUZS: 16_000,
    prepMinutes: 10,
  },
];

export function formatPriceUZS(priceUZS: number): string {
  const formatted = String(priceUZS).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} UZS`;
}
