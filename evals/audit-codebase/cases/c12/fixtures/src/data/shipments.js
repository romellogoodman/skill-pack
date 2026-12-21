const PORTS = ['Rotterdam', 'Felixstowe', 'Gdansk', 'Bilbao', 'Gothenburg', 'Antwerp', 'Le Havre', 'Hamburg'];
const CARRIERS = ['Northsea Lines', 'Baltica', 'Atlantic Feeder', 'Kestrel Marine', 'Orwell Shipping'];
const STATUSES = ['at berth', 'in yard', 'customs', 'held', 'released'];

function pick(list, seed) {
  return list[seed % list.length];
}

export function loadShipments(count = 5000) {
  return Array.from({ length: count }, (_, index) => ({
    id: `DK-${String(100000 + index)}`,
    container: `${pick(['MSKU', 'TCLU', 'GESU', 'CMAU'], index * 7)}${String(1000000 + ((index * 7919) % 8999999))}`,
    carrier: pick(CARRIERS, index * 3),
    origin: pick(PORTS, index * 5),
    status: pick(STATUSES, index * 11),
    weightKg: 2200 + ((index * 613) % 26000),
    etaHours: (index * 37) % 96,
  }));
}
