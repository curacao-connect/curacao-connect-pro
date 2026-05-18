const pillars = [
  { icon: "🏨", label: "Hotels", desc: "Curated stays from boutique resorts to local guesthouses." },
  { icon: "🍽️", label: "Restaurants", desc: "From local krioyo cuisine to fine waterfront dining." },
  { icon: "🚗", label: "Car Rentals", desc: "Explore the island at your own pace with trusted local providers." },
  { icon: "🎶", label: "Bars & Nightlife", desc: "Sunset cocktails, live music, and the best spots after dark." },
];

const mvpItems = [
  { done: true,  label: "GitHub repo created" },
  { done: true,  label: "Next.js app initialized" },
  { done: false, label: "Vercel deployment" },
  { done: false, label: "Cloudflare Worker API" },
  { done: false, label: "Neon Postgres" },
  { done: false, label: "Notion CRM" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-500 to-cyan-400 text-white px-6 py-20 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest mb-4 opacity-80">
          Curaçao Connect Pro
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight max-w-3xl mx-auto">
          Curaçao&apos;s AI Concierge for Hotels, Restaurants, Cars &amp; Nightlife
        </h1>
        <p className="mt-6 text-lg sm:text-xl max-w-xl mx-auto opacity-90">
          Help visitors discover and book the best of Curaçao through WhatsApp and the web.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#business"
            className="rounded-full bg-white text-sky-600 font-semibold px-8 py-3 hover:bg-sky-50 transition"
          >
            Join as a Local Business
          </a>
          <a
            href="#business"
            className="rounded-full border-2 border-white text-white font-semibold px-8 py-3 hover:bg-white/10 transition"
          >
            Join as a Travel Agent
          </a>
        </div>
      </section>

      {/* Tourism Pillars */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">
          Everything the island has to offer
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map(({ icon, label, desc }) => (
            <div
              key={label}
              className="rounded-2xl border border-gray-200 p-6 text-center hover:shadow-md transition"
            >
              <div className="text-4xl mb-3">{icon}</div>
              <h3 className="text-lg font-bold mb-2">{label}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Business Model */}
      <section id="business" className="bg-gray-50 px-6 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">How it works</h2>
          <p className="text-gray-600 mb-10">
            A simple model that rewards local businesses and travel agents alike.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
            <div className="rounded-2xl bg-white border border-gray-200 p-6">
              <div className="text-3xl mb-3">🏪</div>
              <h3 className="text-lg font-bold mb-2">Local Businesses</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Hotels, restaurants, car rental companies, and nightlife venues pay a monthly
                subscription to be listed and bookable through the platform.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-gray-200 p-6">
              <div className="text-3xl mb-3">✈️</div>
              <h3 className="text-lg font-bold mb-2">Travel Agents</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Registered travel agents earn commissions from every confirmed booking they
                refer through Curaçao Connect Pro.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MVP Status */}
      <section className="px-6 py-16 max-w-2xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">MVP Roadmap</h2>
        <ul className="space-y-3">
          {mvpItems.map(({ done, label }) => (
            <li key={label} className="flex items-center gap-3">
              <span
                className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                  done
                    ? "bg-green-100 text-green-600"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {done ? "✓" : "·"}
              </span>
              <span className={done ? "text-gray-900" : "text-gray-400"}>{label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 px-6 py-8 text-center text-sm text-gray-500">
        <p className="font-semibold text-gray-700">Curaçao Connect Pro</p>
        <p className="mt-1">Built by GPT Innovation by Attaf</p>
      </footer>
    </div>
  );
}
