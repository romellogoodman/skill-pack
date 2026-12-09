-- trying to find the rows the old convert() got wrong
SELECT id, amount, from_ccy, to_ccy FROM conversions
WHERE created_at > '2026-10-28' AND from_ccy = 'EUR';
