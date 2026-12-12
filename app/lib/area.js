// Service area: five Central Texas counties and fourteen cities.
// We only store a city or county name, never an address.

const norm = (s) => String(s || '').trim().toLowerCase().replace(/\s+county$/, '').replace(/\s+/g, ' ');

export function checkArea(serviceArea, { city, county } = {}) {
  const cities = Object.entries(serviceArea.cities);
  const c = norm(city);
  if (c) {
    const hit = cities.find(([name]) => norm(name) === c);
    if (hit) return { ok: true, city: hit[0], county: hit[1] };
  }
  const k = norm(county);
  if (k) {
    const hit = serviceArea.counties.find((name) => norm(name) === k);
    if (hit) return { ok: true, city: null, county: hit };
  }
  return { ok: false, city: null, county: null };
}

// Friendly message for people outside the area. Always English and Spanish.
export const OUTSIDE_AREA = {
  en: 'Sorry, this app only covers Central Texas for now (Travis, Williamson, Hays, Bastrop and Caldwell counties). If this is an emergency, call 911. For other help anywhere in Texas, call 2-1-1.',
  es: 'Lo sentimos, por ahora esta app solo cubre el centro de Texas (condados de Travis, Williamson, Hays, Bastrop y Caldwell). Si es una emergencia, llame al 911. Para otra ayuda en cualquier parte de Texas, llame al 2-1-1.',
};

export function covers(entry, area) {
  const cov = entry.coverage || {};
  if (cov.all) return true;
  if (area.city && cov.cities?.includes(area.city)) return true;
  if (area.county && cov.counties?.includes(area.county)) return true;
  return false;
}
