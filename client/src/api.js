const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function getListings(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== "" && value !== null && value !== undefined) {
      params.set(key, value);
    }
  });

  const res = await fetch(`${API_BASE}/listings?${params.toString()}`);
  if (!res.ok) throw new Error("Failed to load listings");
  return res.json();
}

export async function createListing(payload) {
  const res = await fetch(`${API_BASE}/listings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({ message: "Failed to create listing" }));
    throw new Error(data.message || "Failed to create listing");
  }
  return res.json();
}
