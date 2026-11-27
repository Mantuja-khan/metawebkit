import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Linkedin,
  ArrowRight,
  Send,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="w-full bg-[#1e293b] text-white relative pt-16 sm:pt-20 pb-8 mt-12 sm:mt-16">
      {/* Top Zigzag Curve Divider */}
      <div className="w-full overflow-hidden leading-none absolute -top-5 sm:-top-8 md:-top-10 left-0 right-0 z-10 pointer-events-none">
        <svg
          viewBox="0 0 1200 40"
          preserveAspectRatio="none"
          className="block w-full h-5 sm:h-8 md:h-10 text-[#1e293b] fill-current"
        >
          <path d="M0,40 L40,15 L80,40 L120,15 L160,40 L200,15 L240,40 L280,15 L320,40 L360,15 L400,40 L440,15 L480,40 L520,15 L560,40 L600,15 L640,40 L680,15 L720,40 L760,15 L800,40 L840,15 L880,40 L920,15 L960,40 L1000,15 L1040,40 L1080,15 L1120,40 L1160,15 L1200,40 L1200,40 L0,40 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* 4-Column Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Logo + About + Social Links */}
          <div>
            <div className="w-36 h-10 bg-[#FFF4F4] rounded-none border border-[#A6C8E2] flex items-center justify-center font-heading font-bold text-[#619DC6] text-xs tracking-widest uppercase mb-4 shadow-sm">
              METAWEBKIT
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-5 max-w-xs">
              Full-service digital growth agency specializing in high-converting custom website design and
              data-driven social media management.
            </p>

            {/* Social Icons Bar (Instagram, Facebook, LinkedIn) */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2 font-heading">
                Connect With Us
              </span>
              <div className="flex items-center space-x-2.5">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-none bg-white/10 border border-white/20 flex items-center justify-center text-slate-200 hover:text-white hover:bg-[#E1306C] hover:border-[#E1306C] transition-all shadow-xs"
                  aria-label="Instagram"
                >
                  <Instagram size={15} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-none bg-white/10 border border-white/20 flex items-center justify-center text-slate-200 hover:text-white hover:bg-[#1877F2] hover:border-[#1877F2] transition-all shadow-xs"
                  aria-label="Facebook"
                >
                  <Facebook size={15} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-none bg-white/10 border border-white/20 flex items-center justify-center text-slate-200 hover:text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] transition-all shadow-xs"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={15} />
                </a>
              </div>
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
                    className="hover:text-[#A6C8E2] hover:underline transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-[#619DC6] text-[10px]">▸</span>
                    <span>{link.label}</span>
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
                  <Link
                    to="/services"
                    className="hover:text-[#A6C8E2] hover:underline transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-[#619DC6] text-[10px]">▸</span>
                    <span>{service}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get In Touch & Newsletter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-4 font-heading text-[#A6C8E2]">
              Get In Touch
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300 mb-5">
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
                <a href="tel:+12345678900" className="hover:text-[#A6C8E2] transition-colors">
                  +1-234-567-8900
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-5 h-5 rounded bg-[#619DC6]/30 flex items-center justify-center flex-shrink-0 text-[#A6C8E2]">
                  <Mail size={11} />
                </span>
                <a href="mailto:contact@metawebkit.com" className="hover:text-[#A6C8E2] transition-colors">
                  contact@metawebkit.com
                </a>
              </li>
            </ul>

            {/* Newsletter Subscription */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5 font-heading">
                Free Growth Audit
              </span>
              {subscribed ? (
                <div className="bg-[#619DC6]/20 border border-[#619DC6] text-[#A6C8E2] text-xs p-2 flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-[#619DC6]" />
                  <span>Thank you! We will reach out shortly.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter business email"
                    className="w-full bg-[#0f172a] text-xs text-white px-3 py-2 border border-slate-700 rounded-none focus:outline-none focus:border-[#619DC6]"
                  />
                  <button
                    type="submit"
                    className="bg-[#464B71] hover:bg-[#363a58] text-white px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center"
                    aria-label="Subscribe"
                  >
                    <Send size={12} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Trust Divider */}
        <div className="border-t border-slate-700/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <p>© 2026 MetaWebkit. All Rights Reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-slate-400">100% Client Satisfaction</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400">Mobile-First Architecture</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400">Rapid Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
