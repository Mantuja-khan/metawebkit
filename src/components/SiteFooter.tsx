import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="w-full bg-[#1e293b] text-white pt-16 pb-8 border-t-4 border-[#619DC6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Logo + About */}
          <div>
            <div className="w-36 h-10 bg-[#FFF4F4] rounded flex items-center justify-center font-heading font-bold text-[#619DC6] text-xs tracking-widest uppercase mb-4 shadow-sm">
              METAWEBKIT
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-6 max-w-xs">
              Full-service digital growth agency specializing in high-converting custom website design and
              data-driven social media management.
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-400">Social handle:</span>
              <span className="text-xs text-[#A6C8E2] font-semibold">@metawebkit</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4 font-heading text-[#A6C8E2]">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
                { label: "Services", to: "/services" },
                { label: "Our Works", to: "/our-works" },
                { label: "Pricing & Plans", to: "/pricing" },
                { label: "Contact Us", to: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="hover:text-[#A6C8E2] hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4 font-heading text-[#A6C8E2]">
              Our Capabilities
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {[
                "Responsive Website Design",
                "Social Media Management",
                "Viral Reels & Content Creation",
                "E-Commerce & Shopify Stores",
                "Paid Meta & LinkedIn Ads",
                "SEO & Performance Tuning",
              ].map((service) => (
                <li key={service}>
                  <Link to="/services" className="hover:text-[#A6C8E2] hover:underline transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get In Touch */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4 font-heading text-[#A6C8E2]">
              Get In Touch
            </h4>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start space-x-2">
                <span className="w-5 h-5 rounded bg-[#619DC6]/30 flex items-center justify-center flex-shrink-0 mt-0.5 text-[#A6C8E2]">
                  <MapPin size={11} />
                </span>
                <span>123 Creative Boulevard, Suite 400, New York, NY 10001</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-5 h-5 rounded bg-[#619DC6]/30 flex items-center justify-center flex-shrink-0 text-[#A6C8E2]">
                  <Phone size={11} />
                </span>
                <span>+1-234-567-8900</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-5 h-5 rounded bg-[#619DC6]/30 flex items-center justify-center flex-shrink-0 text-[#A6C8E2]">
                  <Mail size={11} />
                </span>
                <span>contact@metawebkit.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-5 h-5 rounded bg-[#619DC6]/30 flex items-center justify-center flex-shrink-0 text-[#A6C8E2]">
                  <Clock size={11} />
                </span>
                <span>Mon - Fri : 9:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Divider */}
        <div className="border-t border-slate-700 pt-6 text-center text-xs text-slate-400">
          <p>Copyright © 2026 MetaWebkit. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
