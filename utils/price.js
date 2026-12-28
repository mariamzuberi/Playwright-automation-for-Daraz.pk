/** Reads the first "Rs. 1,234" from a text and returns 1234 (or null). */
function parsePrice(text) {
  const match = text.match(/Rs\.?\s*([\d,]+)/);
  return match ? Number(match[1].replace(/,/g, '')) : null;
}

module.exports = { parsePrice };
