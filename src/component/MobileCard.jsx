import data from "../data.json";

const MobileCard = () => {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold tracking-tight text-slate-900">
          Mobile phones
        </h1>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {data.map((mobile) => (
            <article
              key={mobile.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-56 items-center justify-center bg-slate-50 p-5">
                <img
                  src={mobile.image}
                  alt={mobile.name}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="space-y-4 p-5">
                <h2 className="min-h-12 text-lg font-semibold leading-6 text-slate-900">
                  {mobile.name}
                </h2>

                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-emerald-700 px-2 py-1 text-sm font-semibold text-white">
                    {mobile.rating} ★
                  </span>
                  <span className="text-sm text-slate-500">
                    {mobile.ratingsCount.toLocaleString("en-IN")} ratings
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-2xl font-bold text-slate-900">
                    {mobile.price != null
                      ? `₹${mobile.price.toLocaleString("en-IN")}`
                      : "Price unavailable"}
                  </span>
                  {mobile.originalPrice != null && (
                    <span className="text-sm text-slate-500 line-through">
                      ₹{mobile.originalPrice.toLocaleString("en-IN")}
                    </span>
                  )}
                  {mobile.discountPercent != null && (
                    <span className="text-sm font-semibold text-emerald-700">
                      {mobile.discountPercent}% off
                    </span>
                  )}
                </div>

                <ul className="space-y-1 border-t border-slate-100 pt-4 text-sm text-slate-600">
                  {mobile.specs.map((spec) => (
                    <li key={`${mobile.id}-${spec}`}>{spec}</li>
                  ))}
                </ul>

                <div className="rounded-lg bg-emerald-50 p-3">
                  <h3 className="mb-1 text-sm font-semibold text-emerald-900">
                    Offers
                  </h3>
                  {mobile.offers.length > 0 ? (
                    <ul className="list-inside list-disc space-y-1 text-sm text-emerald-800">
                      {mobile.offers.map((offer) => (
                        <li key={`${mobile.id}-${offer}`}>{offer}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-600">No offers listed.</p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
};

export default MobileCard;
