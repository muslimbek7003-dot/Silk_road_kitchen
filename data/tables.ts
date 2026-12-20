export type RestaurantTable = {
  number: number;
  seats: number;
};

export const restaurantTables: RestaurantTable[] = [
  { number: 1, seats: 2 },
  { number: 2, seats: 4 },
  { number: 3, seats: 4 },
  { number: 4, seats: 6 },
  { number: 5, seats: 8 },
  { number: 6, seats: 12 },
];

function localDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function findFreeTable(date: Date, time: string, guests: number): RestaurantTable | undefined {
  const saturdayAtSeven = date.getDay() === 6 && time === '19:00';
  if (saturdayAtSeven) {
    return undefined;
  }

  return restaurantTables.find((table) => table.seats >= guests);
}

export function formatBookingDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function toBookingDateKey(date: Date): string {
  return localDateKey(date);
}
