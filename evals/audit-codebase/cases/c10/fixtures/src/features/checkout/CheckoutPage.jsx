import { useState } from 'react';
import PaymentForm from './PaymentForm.jsx';
import { deliveryCharge, formatPrice, subtotal, total } from './totals.js';
import { first, isEmpty, last } from './utils/array.js';

export default function CheckoutPage({ basket, onBack, onPaid }) {
  const [paid, setPaid] = useState(false);

  if (paid) {
    return (
      <main>
        <h1>Thank you</h1>
        <p>Your plants will be packed tomorrow morning.</p>
        <button type="button" onClick={onBack}>
          Back to the shop
        </button>
      </main>
    );
  }

  if (isEmpty(basket)) {
    return (
      <main>
        <h1>Checkout</h1>
        <p>Your basket is empty.</p>
        <button type="button" onClick={onBack}>
          Back to the shop
        </button>
      </main>
    );
  }

  const delivery = deliveryCharge(basket);
  const summary =
    basket.length === 1
      ? first(basket).name
      : `${first(basket).name} to ${last(basket).name}, ${basket.length} kinds of plant`;

  return (
    <main>
      <h1>Checkout</h1>
      <p>{summary}</p>
      <table>
        <tbody>
          {basket.map((line) => (
            <tr key={line.id}>
              <td>
                {line.quantity} × {line.name}
              </td>
              <td>{formatPrice(line.pricePence * line.quantity)}</td>
            </tr>
          ))}
          <tr>
            <td>Subtotal</td>
            <td>{formatPrice(subtotal(basket))}</td>
          </tr>
          <tr>
            <td>Delivery</td>
            <td>{delivery === 0 ? 'Free' : formatPrice(delivery)}</td>
          </tr>
          <tr>
            <th scope="row">Total</th>
            <td>{formatPrice(total(basket))}</td>
          </tr>
        </tbody>
      </table>
      <PaymentForm
        amountPence={total(basket)}
        onPaid={() => {
          setPaid(true);
          onPaid();
        }}
      />
      <button type="button" onClick={onBack}>
        Back to the shop
      </button>
    </main>
  );
}
