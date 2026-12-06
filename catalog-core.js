export const REQUIRED_FIELDS = ["product_id", "name", "category", "price", "stock"];

export function parseCSV(text) {
  const rows = [];
  let row = [], value = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i], next = text[i + 1];
    if (c === '"' && quoted && next === '"') { value += '"'; i++; }
    else if (c === '"') quoted = !quoted;
    else if (c === ',' && !quoted) { row.push(value); value = ""; }
    else if ((c === '\n' || c === '\r') && !quoted) {
      if (c === '\r' && next === '\n') i++;
      row.push(value); value = "";
      if (row.some(cell => cell.trim() !== "")) rows.push(row);
      row = [];
    } else value += c;
  }
  row.push(value);
  if (row.some(cell => cell.trim() !== "")) rows.push(row);
  if (!rows.length) return [];
  const headers = rows.shift().map(h => h.trim().replace(/^\uFEFF/, ""));
  return rows.map(cells => Object.fromEntries(headers.map((h, i) => [h, (cells[i] ?? "").trim()])));
}

export function validateProducts(records) {
  if (!Array.isArray(records)) return { valid: false, errors: ["Input must be an array of product records."] };
  if (records.length === 0) return { valid: true, errors: [], empty: true };
  const errors = [];
  records.forEach((p, i) => {
    REQUIRED_FIELDS.forEach(field => {
      if (!(field in p) || p[field] === "" || p[field] === null || p[field] === undefined)
        errors.push(`Record ${i + 1}: missing ${field}.`);
    });
    if (p.price !== "" && (!Number.isFinite(Number(p.price)) || Number(p.price) < 0))
      errors.push(`Record ${i + 1}: price must be a non-negative number.`);
    if (p.stock !== "" && (!Number.isInteger(Number(p.stock)) || Number(p.stock) < 0))
      errors.push(`Record ${i + 1}: stock must be a non-negative whole number.`);
  });
  return { valid: errors.length === 0, errors, empty: false };
}

export function normalizeProducts(records) {
  return records.map(p => ({ ...p, price: Number(p.price), stock: Number(p.stock) }));
}
