import { sendJson } from '../lib/respond.js';

export default function health({ response }) {
  sendJson(response, 200, { ok: true });
}
