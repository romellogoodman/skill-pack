// textkit: small string helpers
function titleCase(str) {
  return String(str).replace(/\b\w/g, c => c.toUpperCase());
}

module.exports = { titleCase };
