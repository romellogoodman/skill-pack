const BASE = process.env.PARCELHUB_URL ?? 'http://localhost:8080';

const recipients = [
  'Asha Verma', 'Tom Okafor', 'Li Wei', 'Maria Santos', 'Jonas Berg', 'Niamh Doyle',
  'Kofi Mensah', 'Elena Petrova', 'Sam Whitlock', 'Yuki Tanaka', 'Omar Haddad', 'Greta Lund',
];
const bays = ['A', 'B', 'C', 'D'];

for (const [index, recipient] of recipients.entries()) {
  const response = await fetch(`${BASE}/parcels`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ recipient, bay: bays[index % bays.length] }),
  });
  if (!response.ok) {
    console.error(`could not seed ${recipient}: ${response.status}`);
    process.exitCode = 1;
  }
}
console.log(`seeded ${recipients.length} parcels at ${BASE}`);
