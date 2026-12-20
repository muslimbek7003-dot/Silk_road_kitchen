export function isPreOrderOpen(dateKey: string, time: string, now = new Date()): boolean {
  const [year, month, day] = dateKey.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  const bookingStartsAt = new Date(year, month - 1, day, hour, minute);
  return bookingStartsAt.getTime() - now.getTime() > 2 * 60 * 60 * 1000;
}
