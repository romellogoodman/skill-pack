import { sum } from './utils/array.js';

const DELIVERY_PENCE = 495;
const FREE_DELIVERY_FROM_PENCE = 4000;

const gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

export function formatPrice(pence) {
  return gbp.format(pence / 100);
}

export function freeDeliveryThreshold() {
  return formatPrice(FREE_DELIVERY_FROM_PENCE);
}

export function subtotal(basket) {
  return sum(basket, (line) => line.pricePence * line.quantity);
}

export function deliveryCharge(basket) {
  return subtotal(basket) >= FREE_DELIVERY_FROM_PENCE ? 0 : DELIVERY_PENCE;
}

export function total(basket) {
  return subtotal(basket) + deliveryCharge(basket);
}

export function applyLegacyCoupon(basket, code) {
  const rates = { SPRING10: 0.1, FRIENDS15: 0.15 };
  const rate = rates[code.toUpperCase()] ?? 0;
  return Math.round(subtotal(basket) * (1 - rate));
}
