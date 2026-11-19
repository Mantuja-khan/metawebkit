import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Phone, Menu, X } from "lucide-react";

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const navItems = [
    { label: "HOME", to: "/" },
    { label: "ABOUT US", to: "/about" },
    { label: "SERVICES", to: "/services" },
    { label: "OUR WORKS", to: "/our-works" },
    { label: "PRICING", to: "/pricing" },
    { label: "CONTACT US", to: "/contact" },
  ];

  return (
    <header className="w-full bg-[#FFF4F4] border-b border-[#A6C8E2]/40 sticky top-0 z-40 backdrop-blur-sm bg-[#FFF4F4]/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo placeholder */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="w-36 h-10 bg-white border border-[#A6C8E2] rounded flex items-center justify-center font-heading font-bold text-[#619DC6] text-xs tracking-widest uppercase hover:bg-[#A6C8E2]/20 transition-colors shadow-xs"
              aria-label="MetaWebkit Home"
            >
              METAWEBKIT
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive =
                item.to === "/" ? currentPath === "/" : currentPath.startsWith(item.to);

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`text-xs font-semibold tracking-wider uppercase transition-all px-3.5 py-1.5 rounded-sm ${
                    isActive
                      ? "bg-[#619DC6] text-white shadow-xs"
                      : "text-slate-700 hover:text-[#619DC6] hover:bg-[#A6C8E2]/20"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Header Contact & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-xs font-medium text-slate-800">
              <span className="w-7 h-7 rounded-full bg-[#A6C8E2]/60 flex items-center justify-center text-[#619DC6]">
                <Phone size={13} />
              </span>
              <span>Call Us : +1-23456789</span>
            </div>
            <Link
              to="/contact"
              className="text-xs bg-[#464B71] hover:bg-[#363a58] text-white px-4 py-2 rounded-none font-semibold uppercase tracking-wider transition-colors shadow-xs"
            >
              Get Free Proposal
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-700 hover:text-[#619DC6] hover:bg-[#A6C8E2]/20"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#A6C8E2]/40 bg-[#FFF4F4] px-4 pt-3 pb-6 space-y-2 shadow-lg">
          {navItems.map((item) => {
            const isActive =
              item.to === "/" ? currentPath === "/" : currentPath.startsWith(item.to);

            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`block text-xs font-semibold tracking-wider uppercase px-3.5 py-2.5 rounded ${
                  isActive
                    ? "bg-[#619DC6] text-white"
                    : "text-slate-700 hover:bg-[#A6C8E2]/30 hover:text-[#619DC6]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-[#A6C8E2]/40 flex items-center justify-between">
            <span className="text-xs text-slate-700 font-medium">Call: +1-23456789</span>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs bg-[#464B71] text-white px-3 py-1.5 rounded-none font-semibold uppercase"
            >
              Get Proposal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
