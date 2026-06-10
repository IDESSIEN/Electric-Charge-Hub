import { useState } from "react";
import { Menu, X, ChevronDown, ChevronUp, Zap, MapPin, Clock, Shield, Leaf, CreditCard } from "lucide-react";

const NAV_ITEMS = ["Start", "Story", "Rates", "Benefits", "FAQ"];

const RATES = [
  {
    name: "Essential",
    price: "$0.28",
    unit: "/ kWh",
    description: "Perfect for occasional charging needs.",
    features: ["Level 2 AC charging", "Up to 22 kW", "App access", "24/7 support"],
    highlight: false,
  },
  {
    name: "Pro",
    price: "$0.22",
    unit: "/ kWh",
    description: "Our most popular plan for daily drivers.",
    features: ["DC fast charging", "Up to 150 kW", "Priority queuing", "Roaming network", "Monthly invoice"],
    highlight: true,
  },
  {
    name: "Fleet",
    price: "Custom",
    unit: "",
    description: "Tailored solutions for business fleets.",
    features: ["Dedicated bays", "Unlimited kWh plans", "Fleet dashboard", "API integration", "Account manager"],
    highlight: false,
  },
];

const BENEFITS = [
  { icon: Zap, title: "Ultra-Fast Charging", body: "Our DC chargers deliver up to 150 kW, adding 100 miles of range in under 15 minutes." },
  { icon: MapPin, title: "Network of 2,000+ Stations", body: "Charge at thousands of locations nationwide — highways, malls, offices, and more." },
  { icon: Clock, title: "24 / 7 Availability", body: "Every VoltEdge station runs around the clock with real-time availability shown in our app." },
  { icon: Shield, title: "Secure & Reliable", body: "Encrypted payments, tamper-proof connectors, and 99.9% uptime backed by an SLA." },
  { icon: Leaf, title: "100 % Renewable Energy", body: "Every kWh you purchase is matched by certified renewable energy credits." },
  { icon: CreditCard, title: "Flexible Payment", body: "Pay-as-you-go, monthly subscription, or fleet billing — whatever suits your workflow." },
];

const FAQS = [
  { q: "Which connector types do VoltEdge stations support?", a: "Our stations support CCS, CHAdeMO, and Type 2 (AC) connectors, covering virtually all EVs on the market today." },
  { q: "How do I start a charging session?", a: "Simply tap your VoltEdge card, use the app to scan the QR code on the charger, or plug in if you have the auto-start feature enabled on your account." },
  { q: "What if a charger is occupied?", a: "The VoltEdge app shows live bay availability and lets you join a virtual queue so you're notified the moment a bay opens up." },
  { q: "Can I charge multiple vehicles on one account?", a: "Yes. Add up to 10 vehicles to a single account and track each vehicle's charging history, costs, and energy usage separately." },
  { q: "Is there a monthly fee?", a: "Our Essential plan is completely pay-as-you-go with no monthly fee. Pro and Fleet plans come with a monthly subscription that unlocks lower per-kWh rates and priority access." },
  { q: "How do I report a faulty charger?", a: "Tap 'Report Issue' in the app or call our 24/7 hotline. Our field teams aim to resolve hardware faults within 4 hours at most locations." },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-[Inter,sans-serif]">

      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative h-screen overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="https://cdn.coverr.co/videos/coverr-electric-car-driving-in-the-dark-woods-668/1080p.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-white/35" />

        <div className="relative h-full flex flex-col">
          {/* Nav */}
          <nav className="w-full">
            <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
              <span className="text-2xl font-semibold text-gray-900 tracking-tight">VoltEdge</span>

              <div className="hidden md:flex items-center gap-8">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollTo(item.toLowerCase())}
                    className="text-gray-900 hover:text-gray-700 transition-colors text-sm font-medium cursor-pointer bg-transparent border-0"
                  >
                    {item}
                  </button>
                ))}
              </div>

              <button
                className="md:hidden text-gray-900 hover:text-gray-700 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {mobileMenuOpen && (
              <div className="md:hidden mx-4 rounded-2xl bg-white/95 backdrop-blur-sm shadow-lg py-4">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollTo(item.toLowerCase())}
                    className="block w-full text-left px-6 py-3 text-gray-900 hover:text-gray-700 transition-colors text-sm font-medium bg-transparent border-0 cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </nav>

          {/* Hero text */}
          <div className="flex-1 flex items-center justify-center -mt-20">
            <div className="text-center px-4">
              <p className="text-sm font-semibold text-gray-600 tracking-wider uppercase mb-4">EV CHARGING</p>
              <div className="mb-6">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-normal text-gray-500 leading-none tracking-tighter">
                  Effortless.
                </h1>
                <h1
                  className="text-6xl md:text-7xl lg:text-8xl font-normal leading-none tracking-tighter"
                  style={{ color: "#202A36", marginTop: "-12px" }}
                >
                  Everywhere.
                </h1>
              </div>
              <p className="text-lg md:text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
                Your electric journey deserves a seamless charge.
              </p>
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => scrollTo("start")}
                  className="px-6 py-2.5 rounded-full bg-gray-300 text-gray-800 font-medium hover:bg-gray-400 transition-colors cursor-pointer border-0"
                >
                  Discover
                </button>
                <button
                  onClick={() => scrollTo("rates")}
                  className="px-6 py-2.5 rounded-full text-white font-medium transition-colors cursor-pointer border-0"
                  style={{ backgroundColor: "#202A36" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#1a2229")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#202A36")}
                >
                  Charge Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── START ────────────────────────────────────────────── */}
      <section id="start" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-gray-500 tracking-wider uppercase mb-3">Get Going</p>
            <h2 className="text-4xl md:text-5xl font-normal tracking-tighter" style={{ color: "#202A36" }}>
              Three steps to your first charge.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { step: "01", title: "Download the App", body: "Create your free VoltEdge account in minutes. Add your vehicle, payment method, and preferred stations." },
              { step: "02", title: "Find a Station", body: "Browse the live map to see nearby chargers, real-time bay availability, and current pricing." },
              { step: "03", title: "Plug In & Go", body: "Scan the QR code, connect your cable, and let VoltEdge handle the rest. Get notified when you're fully charged." },
            ].map(({ step, title, body }) => (
              <div key={step} className="relative p-8 rounded-2xl bg-gray-50 border border-gray-100">
                <span className="text-6xl font-bold tracking-tighter text-gray-100 absolute top-6 right-8 select-none">
                  {step}
                </span>
                <div className="relative">
                  <h3 className="text-xl font-semibold mb-3" style={{ color: "#202A36" }}>{title}</h3>
                  <p className="text-gray-600 leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => scrollTo("rates")}
              className="inline-block px-8 py-3 rounded-full text-white font-medium transition-colors cursor-pointer border-0"
              style={{ backgroundColor: "#202A36" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#1a2229")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "#202A36")}
            >
              View Rates
            </button>
          </div>
        </div>
      </section>

      {/* ─── STORY ────────────────────────────────────────────── */}
      <section id="story" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-semibold text-gray-500 tracking-wider uppercase mb-3">Our Story</p>
              <h2 className="text-4xl md:text-5xl font-normal tracking-tighter mb-6" style={{ color: "#202A36" }}>
                Built by drivers,<br />for drivers.
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                VoltEdge was founded in 2021 by a team of engineers and EV owners who were tired of range anxiety, broken chargers, and confusing pricing. We set out to build the charging network we wished existed.
              </p>
              <p className="text-gray-600 leading-relaxed mb-5">
                Today, VoltEdge operates over 2,000 stations across 48 states, powering more than 1 million sessions every month. We partner with property owners, municipalities, and fleet operators to place chargers exactly where drivers need them.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our mission is simple: make electric driving the obvious, stress-free choice for everyone — not just early adopters.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "2,000+", label: "Charging Stations" },
                { value: "1M+", label: "Sessions / Month" },
                { value: "48", label: "States Covered" },
                { value: "99.9%", label: "Uptime SLA" },
              ].map(({ value, label }) => (
                <div key={label} className="p-8 rounded-2xl bg-white border border-gray-100 text-center">
                  <p className="text-4xl font-semibold tracking-tight mb-1" style={{ color: "#202A36" }}>{value}</p>
                  <p className="text-sm text-gray-500 font-medium">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── RATES ────────────────────────────────────────────── */}
      <section id="rates" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-gray-500 tracking-wider uppercase mb-3">Pricing</p>
            <h2 className="text-4xl md:text-5xl font-normal tracking-tighter" style={{ color: "#202A36" }}>
              Simple, transparent rates.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RATES.map(({ name, price, unit, description, features, highlight }) => (
              <div
                key={name}
                className={`p-8 rounded-2xl border flex flex-col ${
                  highlight
                    ? "border-transparent text-white shadow-2xl"
                    : "border-gray-100 bg-gray-50"
                }`}
                style={highlight ? { backgroundColor: "#202A36" } : {}}
              >
                <div className="mb-6">
                  <h3 className={`text-lg font-semibold mb-1 ${highlight ? "text-white" : ""}`} style={!highlight ? { color: "#202A36" } : {}}>{name}</h3>
                  <p className={`text-sm mb-4 ${highlight ? "text-gray-300" : "text-gray-500"}`}>{description}</p>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-4xl font-semibold tracking-tight ${highlight ? "text-white" : ""}`} style={!highlight ? { color: "#202A36" } : {}}>{price}</span>
                    <span className={`text-sm ${highlight ? "text-gray-300" : "text-gray-500"}`}>{unit}</span>
                  </div>
                </div>
                <ul className="space-y-3 flex-1 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Zap size={14} className={highlight ? "text-green-400" : "text-green-600"} />
                      <span className={highlight ? "text-gray-200" : "text-gray-600"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-full font-medium transition-colors cursor-pointer border-0 ${
                    highlight
                      ? "bg-white text-gray-900 hover:bg-gray-100"
                      : "text-white hover:opacity-90"
                  }`}
                  style={!highlight ? { backgroundColor: "#202A36" } : {}}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BENEFITS ─────────────────────────────────────────── */}
      <section id="benefits" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-gray-500 tracking-wider uppercase mb-3">Why VoltEdge</p>
            <h2 className="text-4xl md:text-5xl font-normal tracking-tighter" style={{ color: "#202A36" }}>
              Everything you need to<br />charge with confidence.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BENEFITS.map(({ icon: Icon, title, body }) => (
              <div key={title} className="p-8 rounded-2xl bg-white border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ backgroundColor: "#202A36" }}>
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: "#202A36" }}>{title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ──────────────────────────────────────────────── */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-gray-500 tracking-wider uppercase mb-3">FAQ</p>
            <h2 className="text-4xl md:text-5xl font-normal tracking-tighter" style={{ color: "#202A36" }}>
              Questions? We've got answers.
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map(({ q, a }, i) => (
              <div key={i} className="rounded-2xl border border-gray-100 overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer border-0"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-medium text-sm pr-4" style={{ color: "#202A36" }}>{q}</span>
                  {openFaq === i ? (
                    <ChevronUp size={18} className="shrink-0 text-gray-500" />
                  ) : (
                    <ChevronDown size={18} className="shrink-0 text-gray-500" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-6 py-5 bg-white border-t border-gray-100">
                    <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────── */}
      <footer className="py-10 border-t border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-lg font-semibold text-gray-900 tracking-tight">VoltEdge</span>
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} VoltEdge Inc. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-900 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
