const purposeText = {
  sell: "For Sale",
  lease: "For Lease",
  hire: "For Hire"
};

export default function ListingCard({ listing }) {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <img
        src={listing.image_url || "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1000&q=60"}
        alt={listing.title}
        className="h-48 w-full object-cover"
      />
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">{listing.title}</h3>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
            {purposeText[listing.purpose] || listing.purpose}
          </span>
        </div>

        <p className="text-sm text-slate-600">
          {listing.year} {listing.make} {listing.model}
        </p>

        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-slate-900">
            {listing.currency} {Number(listing.price).toLocaleString()}
          </span>
          <span className="text-slate-500">{listing.location}</span>
        </div>

        {listing.description && <p className="text-sm text-slate-600">{listing.description}</p>}
      </div>
    </article>
  );
}
