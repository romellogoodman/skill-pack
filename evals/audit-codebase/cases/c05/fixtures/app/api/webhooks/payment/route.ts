import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { markOrderFailed, markOrderPaid } from '@/lib/db';

function signatureMatches(body: string, signature: string | null): boolean {
  const secret = process.env.TILLPOINT_WEBHOOK_SECRET;
  if (!secret || !signature) return false;
  const expected = createHmac('sha256', secret).update(body).digest('hex');
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const body = await request.text();
  if (!signatureMatches(body, request.headers.get('x-tillpoint-signature'))) {
    return NextResponse.json({ error: 'bad signature' }, { status: 401 });
  }

  const event = JSON.parse(body);
  if (event.type === 'payment.settled') {
    await markOrderPaid(event.orderId, event.settledAt);
  } else if (event.type === 'payment.failed') {
    await markOrderFailed(event.orderId, event.reason);
  }

  return NextResponse.json({ received: true });
}
