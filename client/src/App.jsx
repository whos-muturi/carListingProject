import { useEffect, useState } from "react";
import { createListing, getListings } from "./api";
import ListingCard from "./components/ListingCard";
import ListingForm from "./components/ListingForm";

const initialFilters = {
  purpose: "",
  q: "",
  location: "",
  minPrice: "",
  maxPrice: ""
};

export default function App() {
  const [listings, setListings] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [loadingList, setLoadingList] = useState(false);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState("");

  async function loadListings(activeFilters = filters) {
    setLoadingList(true);
    setError("");
    try {
      const data = await getListings(activeFilters);
      setListings(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingList(false);
    }
  }

  useEffect(() => {
    loadListings();
  }, []);

  function updateFilter(event) {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  }

  async function applyFilters(event) {
    event.preventDefault();
    loadListings(filters);
  }

  async function handleCreate(payload) {
    setPosting(true);
    setError("");
    try {
      await createListing(payload);
      await loadListings(filters);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setPosting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 via-slate-50 to-white">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <h1 className="text-3xl font-bold text-slate-900">AutoHub Marketplace</h1>
          <p className="mt-1 text-slate-600">Buy, sell, lease, or hire vehicles in one place.</p>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-3">
        <section className="lg:col-span-1">
          <ListingForm onSubmit={handleCreate} loading={posting} />
        </section>

        <section className="space-y-4 lg:col-span-2">
          <form onSubmit={applyFilters} className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2">
            <input className="rounded-lg border p-2" name="q" placeholder="Search make/model/description" value={filters.q} onChange={updateFilter} />
            <select className="rounded-lg border p-2" name="purpose" value={filters.purpose} onChange={updateFilter}>
              <option value="">All purposes</option>
              <option value="sell">Sell</option>
              <option value="lease">Lease</option>
              <option value="hire">Hire</option>
            </select>
            <input className="rounded-lg border p-2" name="location" placeholder="Location" value={filters.location} onChange={updateFilter} />
            <div className="grid grid-cols-2 gap-2">
              <input className="rounded-lg border p-2" name="minPrice" placeholder="Min Price" type="number" min="0" value={filters.minPrice} onChange={updateFilter} />
              <input className="rounded-lg border p-2" name="maxPrice" placeholder="Max Price" type="number" min="0" value={filters.maxPrice} onChange={updateFilter} />
            </div>
            <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-800 sm:col-span-2">
              Apply Filters
            </button>
          </form>

          {error && <p className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}

          {loadingList ? (
            <p className="text-slate-600">Loading listings...</p>
          ) : listings.length === 0 ? (
            <p className="rounded-lg border border-slate-200 bg-white p-4 text-slate-600">No listings yet. Be the first to post one.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {listings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
