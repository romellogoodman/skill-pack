export const extension = 'json';

export function serialize(snapshot) {
  return `${JSON.stringify(snapshot, null, 2)}\n`;
}
