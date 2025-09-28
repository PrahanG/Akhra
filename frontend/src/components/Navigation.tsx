// src/components/Navigation.tsx
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import CartDrawer from "./marketplace/CartDrawer";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Overview", href: "/dashboard", isExternal: false },
    { label: "Destinations", href: "/destinations", isExternal: true },
    { label: "Local Marketplace", href: "/marketplace", isExternal: false },
    { label: "Plan Trip", href: "/plan", isExternal: false },
    { label: "About", href: "/About", isExternal: false },
  ];

  const handleSOSClick = () => {
    const confirmSOS = window.confirm("🚨 Are you sure you want to send an SOS?");
    if (!confirmSOS) return;

    if (!navigator.geolocation) {
      alert("❌ Geolocation not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        try {
          const res = await fetch("http://localhost:5000/sos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              user: "React User",
              lat: latitude,
              lng: longitude,
            }),
          });

          const data = await res.json();
          alert("✅ SOS sent successfully!");
        } catch (err) {
          console.error(err);
          alert("❌ Failed to send SOS");
        }
      },
      (err) => {
        console.error(err);
        alert("❌ Unable to get location");
      }
    );
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F5F2EC]/90 backdrop-blur-md border-b border-[#E0DCD5] shadow-md">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src="/logo-1.png"
              alt="Akhra Logo"
              className="w-20 h-20 rounded-lg object-cover"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) =>
              item.isExternal ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[#333333] hover:text-[#B25F4C] transition-colors text-base font-medium"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-[#333333] hover:text-[#B25F4C] transition-colors text-base font-medium"
                >
                  {item.label}
                </Link>
              )
            )}

            {/* SOS image beside About */}
            <img
              src="/alarm.png"
              alt="SOS"
              className="w-10 h-10 cursor-pointer hover:scale-110 transition-transform"
              onClick={handleSOSClick}
            />

            {/* Cart Drawer */}
            <CartDrawer />
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-3 text-[#333333] hover:text-[#B25F4C] transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
  <div className="md:hidden absolute top-20 left-0 right-0 bg-[#F5F2EC] z-40 shadow-lg border-t border-[#E0DCD5] animate-slide-down">
    <div className="flex flex-col space-y-4 px-6 py-6">
      {navItems.map((item) =>
        item.isExternal ? (
          <a
            key={item.label}
            href={item.href}
            className="text-[#333333] hover:text-[#B25F4C] transition-colors py-3 text-lg font-medium"
            onClick={() => setIsMenuOpen(false)}
          >
            {item.label}
          </a>
        ) : (
          <Link
            key={item.label}
            to={item.href}
            className="text-[#333333] hover:text-[#B25F4C] transition-colors py-3 text-lg font-medium"
            onClick={() => setIsMenuOpen(false)}
          >
            {item.label}
          </Link>
        )
      )}

      {/* Mobile CTA: Cart + SOS */}
      <div className="pt-4 border-t border-[#E0DCD5] flex items-center justify-between">
        <CartDrawer />
        <img
          src="/alarm.png"
          alt="SOS"
          className="w-12 h-12 cursor-pointer hover:scale-110 transition-transform"
          onClick={() => {
            setIsMenuOpen(false);
            handleSOSClick();
          }}
        />
      </div>
    </div>
  </div>
)}

      </div>
    </nav>
  );
};

export default Navigation;
