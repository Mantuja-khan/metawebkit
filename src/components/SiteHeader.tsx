import { useState, useEffect } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Phone, Menu, X } from "lucide-react";

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { label: "HOME", to: "/" },
    { label: "ABOUT US", to: "/about" },
    { label: "SERVICES", to: "/services" },
    { label: "OUR WORKS", to: "/our-works" },
    { label: "PRICING", to: "/pricing" },
    { label: "CONTACT US", to: "/contact" },
  ];

  const showSolidNav = isScrolled || mobileMenuOpen || currentPath !== "/";

  return (
    <header
      className={`w-full sticky top-0 z-40 transition-all duration-300 ${
        showSolidNav
          ? "bg-[#FFF4F4]/95 backdrop-blur-md border-b border-[#A6C8E2]/50 shadow-xs"
          : "bg-transparent border-b border-transparent shadow-none"
      }`}
    >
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

      {/* Full-Width & Full-Height Mobile Drawer opening from the left */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[100] md:hidden bg-[#FFF4F4] flex flex-col justify-between p-6 sm:p-8 animate-slide-in-left overflow-y-auto"
          style={{ height: "100dvh", width: "100vw" }}
        >
          {/* Top Bar with Brand Logo and Close Button */}
          <div className="flex items-center justify-between pb-5 border-b border-[#A6C8E2]/50">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="w-36 h-10 bg-white border border-[#A6C8E2] rounded flex items-center justify-center font-heading font-bold text-[#619DC6] text-xs tracking-widest uppercase shadow-xs"
            >
              METAWEBKIT
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-10 h-10 rounded-full bg-white border border-[#A6C8E2] flex items-center justify-center text-slate-800 hover:text-[#619DC6] hover:bg-[#A6C8E2]/20 shadow-xs transition-colors"
              aria-label="Close navigation menu"
            >
              <X size={22} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-3.5 py-6 my-auto" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const isActive =
                item.to === "/" ? currentPath === "/" : currentPath.startsWith(item.to);

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-bold tracking-wider uppercase px-4 py-3 rounded transition-colors ${
                    isActive
                      ? "bg-[#619DC6] text-white shadow-xs"
                      : "text-slate-800 hover:bg-[#A6C8E2]/25 hover:text-[#619DC6]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Bottom Contact & CTA Action */}
          <div className="pt-5 border-t border-[#A6C8E2]/50 space-y-4">
            <div className="flex items-center space-x-3 text-sm text-slate-700 font-medium">
              <span className="w-8 h-8 rounded-full bg-[#A6C8E2]/60 flex items-center justify-center text-[#619DC6]">
                <Phone size={15} />
              </span>
              <span>Call Us: +1-23456789</span>
            </div>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full block text-center text-xs bg-[#464B71] hover:bg-[#363a58] text-white py-3 rounded-none font-semibold uppercase tracking-wider shadow-md transition-colors"
            >
              Get Free Proposal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
