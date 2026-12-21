import { useState } from 'react';
import { createField, validate } from './fieldFactory.jsx';
import { getStrategy } from './paymentStrategies.js';
import { formatPrice } from './totals.js';

const FIELDS = [
  { name: 'cardholder', label: 'Name on card', type: 'text', autoComplete: 'cc-name', rules: { required: true } },
  { name: 'cardNumber', label: 'Card number', type: 'text', inputMode: 'numeric', autoComplete: 'cc-number', rules: { required: true, pattern: /^[\d ]{13,19}$/ } },
  { name: 'expiry', label: 'Expiry (MM/YY)', type: 'text', autoComplete: 'cc-exp', rules: { required: true, pattern: /^\d{2}\/\d{2}$/ } },
  { name: 'cvc', label: 'Security code', type: 'text', inputMode: 'numeric', autoComplete: 'cc-csc', rules: { required: true, minLength: 3 } },
];

const fieldComponents = FIELDS.map((config) => ({ config, Field: createField(config) }));

export default function PaymentForm({ amountPence, onPaid }) {
  const [details, setDetails] = useState({ cardholder: '', cardNumber: '', expiry: '', cvc: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  function change(name, value) {
    setDetails((current) => ({ ...current, [name]: value }));
  }

  async function submit(event) {
    event.preventDefault();

    const nextErrors = {};
    for (const { config } of fieldComponents) {
      const message = validate(config, details[config.name]);
      if (message) nextErrors[config.name] = message;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const strategy = getStrategy('card');
    setStatus('paying');
    try {
      const response = await fetch(strategy.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(strategy.buildPayload(details, amountPence)),
      });
      if (!response.ok) throw new Error('Payment failed');
      setStatus('idle');
      onPaid();
    } catch {
      setStatus('failed');
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      {fieldComponents.map(({ config, Field }) => (
        <Field key={config.name} value={details[config.name]} error={errors[config.name]} onChange={change} />
      ))}
      <button type="submit" disabled={status === 'paying'}>
        {status === 'paying' ? 'Paying…' : `Pay ${formatPrice(amountPence)}`}
      </button>
      {status === 'failed' && <p role="alert">The payment did not go through. Nothing was charged.</p>}
    </form>
  );
}
