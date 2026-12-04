export function courseTotal(seats, price) {
  if (!Number.isInteger(seats) || seats < 1 || seats > 100) throw new RangeError('Choose 1–100 seats.');
  if (!Number.isFinite(price) || price < 0) throw new RangeError('Price must be non-negative.');
  return seats + price;
}
