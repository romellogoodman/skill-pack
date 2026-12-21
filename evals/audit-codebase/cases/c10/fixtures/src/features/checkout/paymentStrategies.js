const strategies = {
  card: {
    label: 'Pay by card',
    endpoint: '/api/payments/card',
    buildPayload(details, amountPence) {
      return {
        amountPence,
        cardholder: details.cardholder,
        number: details.cardNumber.replace(/\s+/g, ''),
        expiry: details.expiry,
        cvc: details.cvc,
      };
    },
  },
};

export function getStrategy(name) {
  const strategy = strategies[name];
  if (!strategy) {
    throw new Error(`Unknown payment strategy: ${name}`);
  }
  return strategy;
}

export function listStrategies() {
  return Object.keys(strategies);
}
