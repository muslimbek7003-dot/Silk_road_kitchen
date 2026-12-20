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
    photo: require('../assets/images/dishes/plov.jpg'),
  },
  {
    id: 'lagman',
    name: 'Lagman',
    category: 'Mains',
    priceUZS: 48_000,
    prepMinutes: 30,
    photo: require('../assets/images/dishes/lagman.jpg'),
  },
  {
    id: 'shashlik',
    name: 'Shashlik',
    category: 'Mains',
    priceUZS: 55_000,
    prepMinutes: 35,
    photo: require('../assets/images/dishes/shashlik.jpg'),
  },
  {
    id: 'achichuk-salad',
    name: 'Achichuk salad',
    category: 'Salads',
    priceUZS: 18_000,
    prepMinutes: 10,
    photo: require('../assets/images/dishes/achichuk-salad.jpg'),
  },
  {
    id: 'vinaigrette',
    name: 'Vinaigrette',
    category: 'Salads',
    priceUZS: 16_000,
    prepMinutes: 10,
    photo: require('../assets/images/dishes/vinaigrette.jpg'),
  },
];

export function formatPriceUZS(priceUZS: number): string {
  const formatted = String(priceUZS).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} UZS`;
}
