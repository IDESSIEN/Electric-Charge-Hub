import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative h-screen overflow-hidden">
        {/* Video Background */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4"
          autoPlay
          muted
          loop
          playsInline
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-white/30" />

        {/* Content Wrapper */}
        <div className="relative h-full flex flex-col">
          {/* Navigation */}
          <nav className="w-full">
            <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
              {/* Brand */}
              <span className="text-2xl font-semibold text-gray-900 tracking-tight">
                VoltEdge
              </span>

              {/* Desktop Menu */}
              <div className="hidden md:flex items-center gap-8">
                {["Start", "Story", "Rates", "Benefits", "FAQ"].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-gray-900 hover:text-gray-700 transition-colors text-sm font-medium"
                  >
                    {item}
                  </a>
                ))}
              </div>

              {/* Mobile Hamburger */}
              <button
                className="md:hidden text-gray-900 hover:text-gray-700 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Mobile Dropdown */}
            {mobileMenuOpen && (
              <div className="md:hidden mx-4 rounded-2xl bg-white/95 backdrop-blur-sm shadow-lg py-4">
                {["Start", "Story", "Rates", "Benefits", "FAQ"].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="block px-6 py-3 text-gray-900 hover:text-gray-700 transition-colors text-sm font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
              </div>
            )}
          </nav>

          {/* Hero Content */}
          <div className="flex-1 flex items-center justify-center -mt-80">
            <div className="text-center px-4">
              {/* Label */}
              <p className="text-sm font-semibold text-gray-600 tracking-wider uppercase mb-4">
                EV CHARGING
              </p>

              {/* Heading */}
              <div className="mb-6">
                <h1
                  className="text-6xl md:text-7xl lg:text-8xl font-normal text-gray-500 leading-none tracking-tighter"
                >
                  Effortless.
                </h1>
                <h1
                  className="text-6xl md:text-7xl lg:text-8xl font-normal leading-none tracking-tighter"
                  style={{ color: "#202A36", marginTop: "-12px" }}
                >
                  Everywhere.
                </h1>
              </div>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
                Your electric journey deserves a seamless charge.
              </p>

              {/* CTA Buttons */}
              <div className="flex items-center justify-center gap-4">
                <a
                  href="#"
                  className="px-6 py-2.5 rounded-full bg-gray-300 text-gray-800 font-medium hover:bg-gray-400 transition-colors"
                >
                  Discover
                </a>
                <a
                  href="#"
                  className="px-6 py-2.5 rounded-full text-white font-medium transition-colors"
                  style={{ backgroundColor: "#202A36" }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.backgroundColor = "#1a2229")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.backgroundColor = "#202A36")
                  }
                >
                  Charge Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
