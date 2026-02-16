import { useState } from "react";

const initialState = {
  title: "",
  make: "",
  model: "",
  year: "",
  purpose: "sell",
  price: "",
  currency: "USD",
  mileage: "",
  location: "",
  imageUrl: "",
  description: ""
};

export default function ListingForm({ onSubmit, loading }) {
  const [form, setForm] = useState(initialState);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await onSubmit(form);
    setForm(initialState);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Post a Vehicle</h2>

      <div className="grid gap-3 sm:grid-cols-2">
        <input className="rounded-lg border p-2" placeholder="Listing title*" name="title" value={form.title} onChange={updateField} required />
        <select className="rounded-lg border p-2" name="purpose" value={form.purpose} onChange={updateField}>
          <option value="sell">Sell</option>
          <option value="lease">Lease</option>
          <option value="hire">Hire</option>
        </select>
        <input className="rounded-lg border p-2" placeholder="Make*" name="make" value={form.make} onChange={updateField} required />
        <input className="rounded-lg border p-2" placeholder="Model*" name="model" value={form.model} onChange={updateField} required />
        <input className="rounded-lg border p-2" placeholder="Year*" name="year" type="number" min="1900" value={form.year} onChange={updateField} required />
        <input className="rounded-lg border p-2" placeholder="Price*" name="price" type="number" min="0" value={form.price} onChange={updateField} required />
        <input className="rounded-lg border p-2" placeholder="Mileage" name="mileage" type="number" min="0" value={form.mileage} onChange={updateField} />
        <input className="rounded-lg border p-2" placeholder="Location*" name="location" value={form.location} onChange={updateField} required />
      </div>

      <input className="w-full rounded-lg border p-2" placeholder="Image URL" name="imageUrl" value={form.imageUrl} onChange={updateField} />
      <textarea className="w-full rounded-lg border p-2" placeholder="Description" name="description" rows={3} value={form.description} onChange={updateField} />

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-brand-600 px-4 py-2 font-medium text-white transition hover:bg-brand-700 disabled:opacity-60"
      >
        {loading ? "Posting..." : "Post Vehicle"}
      </button>
    </form>
  );
}
