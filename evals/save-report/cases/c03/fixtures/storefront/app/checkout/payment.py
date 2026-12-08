import os

PROVIDER_TIMEOUT_S = float(os.environ.get("PAYMENT_TIMEOUT_S", "8"))


def charge(client, order):
    return client.post("/v2/charges", json={"order": order.id, "amount": order.total_cents}, timeout=PROVIDER_TIMEOUT_S)
