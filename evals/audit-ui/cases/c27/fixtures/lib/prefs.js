// Shape of the PATCH body the settings API expects. The keys are the API's; do not rename.

export const LOW_BALANCE_THRESHOLD_PENCE = 5000;

export function buildPatch(state) {
  return {
    push_txn_settled: Boolean(state.txn),
    push_low_balance: Boolean(state.lowBalance),
    email_statement_ready: Boolean(state.statement),
    card_frozen: Boolean(state.frozen),
  };
}

export function formatPounds(pence) {
  return `£${(pence / 100).toFixed(2).replace(/\.00$/, "")}`;
}
