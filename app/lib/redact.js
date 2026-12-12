// Remove contact details before any text leaves the server for an AI model.

const PATTERNS = [
  [/[\w.+-]+@[\w-]+\.[\w.-]+/g, '[email]'],
  [/(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}\b/g, '[phone]'],
  [/\b\d{3}-\d{2}-\d{4}\b/g, '[id number]'],
  // House number + street name + street type (English and Spanish forms).
  [/\b\d{1,6}\s+(?:[A-Za-zÀ-ÿ0-9.'-]+\s){0,4}(?:street|st|avenue|ave|road|rd|drive|dr|lane|ln|boulevard|blvd|court|ct|circle|cir|way|trail|trl|parkway|pkwy|place|pl|loop|calle|avenida|camino)\b\.?/gi, '[address]'],
  [/\b(?:apt|apartment|unit|suite|ste|#)\s*[\w-]+/gi, '[unit]'],
];

export function redact(text) {
  let out = String(text || '');
  for (const [re, label] of PATTERNS) out = out.replace(re, label);
  return out;
}
