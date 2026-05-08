const BASE_URL = "https://69fe3a1b8c70b15fa3ca56b7.mockapi.io/api";
// later you can switch to render URL

export async function api(endpoint, options = {}) {
  const res = await fetch(BASE_URL + endpoint, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    throw new Error("API Error");
  }

  return res.json();
}