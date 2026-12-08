export interface Envelope {
  name: string;
  budgetedCents: number;
  spentCents: number;
}

export function remainingCents(envelope: Envelope): number {
  return envelope.budgetedCents - envelope.spentCents;
}
