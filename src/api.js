const BASE = 'https://vpic.nhtsa.dot.gov/api/vehicles';

export async function fetchManufacturers(pages = 3) {
  const results = [];
  for (let p = 1; p <= pages; p++) {
    try {
      const res = await fetch(`${BASE}/GetAllManufacturers?format=json&page=${p}`);
      if (!res.ok) break;
      const json = await res.json();
      if (!json || !json.Results || json.Results.length === 0) break;
      results.push(...json.Results);
    } catch (err) {
      console.error('fetchManufacturers error', err);
      break;
    }
  }
  return results;
}

export async function fetchManufacturerDetails(idOrName) {
  try {
    const res = await fetch(`${BASE}/GetManufacturerDetails/${encodeURIComponent(idOrName)}?format=json`);
    if (!res.ok) throw new Error('Network response was not ok');
    const json = await res.json();
    return json.Results || json.Manufacturers || [];
  } catch (err) {
    console.error('fetchManufacturerDetails error', err);
    return [];
  }
}
