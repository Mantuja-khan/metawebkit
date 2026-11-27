import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Globe,
  Share2,
  Video,
  ShoppingBag,
  TrendingUp,
  Search,
  Palette,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services — MetaWebkit Web Design & Social Media Management" },
      {
        name: "description",
        content:
          "Explore MetaWebkit's specialized digital services: custom responsive web design, viral reels, e-commerce stores, SEO, and paid social campaigns.",
      },
    ],
  }),
  component: ServicesPage,
});

const serviceList = [
  {
    icon: Globe,
    title: "Custom Website Design",
    category: "Web Architecture",
    description:
      "Bespoke UI/UX digital design crafted from scratch. We build responsive, intuitive, and conversion-focused websites that reflect your brand identity and captivate visitors.",
    features: [
      "Custom Figma UI/UX prototyping",
      "Mobile-first responsive development",
      "Tailwind CSS & modern React framework",
      "Interactive micro-animations & transitions",
      "Fast page load speed (< 1s)",
    ],
  },
  {
    icon: Share2,
    title: "Social Media Management",
    category: "Organic Growth",
    description:
      "Complete hands-off social media management across Instagram, Facebook, and LinkedIn. We plan, design, write, schedule, and optimize your entire social channel presence.",
    features: [
      "Monthly content calendar & copy",
      "Aesthetic grid layout & carousel graphics",
      "Hashtag research & trend strategy",
      "Daily community engagement & DM support",
      "Monthly detailed analytics reports",
    ],
  },
  {
    icon: Video,
    title: "Reels & Short-Form Video",
    category: "Viral Content",
    description:
      "Hook-driven short-form video production optimized for Instagram Reels, TikTok, and YouTube Shorts to maximize viral algorithmic reach and audience retention.",
    features: [
      "Scroll-stopping opening hooks",
      "Dynamic captions, sound design & VFX",
      "Brand storytelling & educational videos",
      "Vertical 9:16 high-definition exports",
      "Trend identification & rapid turnaround",
    ],
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce Development",
    category: "Online Stores",
    description:
      "High-converting Shopify, WooCommerce, and custom online storefronts engineered to maximize average order value (AOV) and reduce cart abandonment.",
    features: [
      "Custom Shopify 2.0 theme design",
      "Frictionless checkout optimization",
      "Inventory, payment gateway & CRM integration",
      "Mobile shopping experience perfection",
      "Cross-sell & up-sell setup",
    ],
  },
  {
    icon: TrendingUp,
    title: "Paid Social Ad Campaigns",
    category: "Performance Marketing",
    description:
      "Laser-targeted Meta (Facebook/Instagram) and LinkedIn ad funnels designed to deliver immediate qualified leads and scalable e-commerce returns (ROAS).",
    features: [
      "Full funnel strategy (Top/Mid/Bottom)",
      "High-converting ad creative & copy testing",
      "Pixel tracking, CAPI & conversion setup",
      "Lookalike & custom audience retargeting",
      "Weekly budget & ROAS optimization",
    ],
  },
  {
    icon: Search,
    title: "SEO & Performance Optimization",
    category: "Search Visibility",
    description:
      "Technical on-page and off-page search engine optimization to boost your domain authority and secure page-one rankings for high-intent keywords on Google.",
    features: [
      "Comprehensive site SEO & speed audit",
      "Technical Core Web Vitals optimization",
      "Keyword research & metadata architecture",
      "Local SEO & Google Business Profile sync",
      "Schema markup & semantic markup",
    ],
  },
  {
    icon: Palette,
    title: "Brand Identity & Digital Kits",
    category: "Branding",
    description:
      "Complete visual brand systems that establish immediate credibility and ensure consistency across your website, socials, and offline assets.",
    features: [
      "Primary & secondary logo variations",
      "Custom color palettes & font pairings",
      "Comprehensive brand guidelines book",
      "Editable Canva / Figma social post templates",
      "Vector asset pack & icon library",
    ],
  },
];

function ServicesPage() {
  return (
    <div className="w-full min-h-screen bg-[#FFF4F4] text-slate-800 font-sans selection:bg-[#619DC6] selection:text-white">
      <SiteHeader />

      {/* Hero Banner with Bottom Zigzag Curve Divider */}
      <section className="w-full bg-gradient-to-r from-[#619DC6] via-[#A6C8E2] to-[#619DC6] text-white py-16 lg:py-24 text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-6 sm:pb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFF4F4] block mb-2 font-heading">
            WHAT WE DO
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight mb-4 uppercase">
            Specialized Services For <br />
            <span className="text-slate-900">Modern Digital Growth</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-slate-100 leading-relaxed">
            From bespoke website development to full-suite social media management, we engineer every touchpoint
            for peak brand engagement and revenue.
          </p>
        </div>

        {/* Bottom Zigzag Curve Divider */}
        <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
          <svg
            viewBox="0 0 1200 40"
            preserveAspectRatio="none"
            className="relative block w-full h-5 sm:h-8 md:h-10 text-[#FFF4F4] fill-current"
          >
            <path d="M0,0 L40,25 L80,0 L120,25 L160,0 L200,25 L240,0 L280,25 L320,0 L360,25 L400,0 L440,25 L480,0 L520,25 L560,0 L600,25 L640,0 L680,25 L720,0 L760,25 L800,0 L840,25 L880,0 L920,25 L960,0 L1000,25 L1040,0 L1080,25 L1120,0 L1160,25 L1200,0 L1200,40 L0,40 Z" />
          </svg>
        </div>
      </section>

      {/* Services Grid */}
      <section className="w-full py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceList.map((svc) => (
              <div
                key={svc.title}
                className="bg-white rounded-xl p-8 border-2 border-[#A6C8E2]/60 shadow-md hover:shadow-xl hover:border-[#619DC6] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-lg bg-[#A6C8E2]/40 text-[#619DC6] flex items-center justify-center">
                      <svc.icon size={26} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FFF4F4] text-[#619DC6] px-3 py-1 rounded-full border border-[#A6C8E2]">
                      {svc.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">{svc.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6">{svc.description}</p>

                  <div className="space-y-2 border-t border-slate-100 pt-4 mb-6">
                    {svc.features.map((feat) => (
                      <div key={feat} className="flex items-center space-x-2 text-xs text-slate-700">
                        <CheckCircle size={14} className="text-[#619DC6] flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  asChild
                  className="w-full bg-[#464B71] hover:bg-[#363a58] text-white text-xs font-semibold py-2 rounded-none transition-colors"
                >
                  <Link to="/contact">Get A Quote For This Service</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Process */}
      <section className="w-full bg-[#1e293b] text-white py-20 border-b-4 border-[#619DC6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A6C8E2] block mb-1">
              How We Work
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-heading text-white tracking-tight">
              Our 4-Step Proven Process
            </h2>
            <div className="w-14 h-1.5 bg-[#619DC6] mx-auto rounded-full mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery & Strategy",
                desc: "We analyze your audience, competitors, and goals to build a custom roadmap.",
              },
              {
                step: "02",
                title: "Design & Wireframing",
                desc: "We craft interactive Figma prototypes and feed grids with your feedback.",
              },
              {
                step: "03",
                title: "Development & Creation",
                desc: "We code the responsive website and produce compelling reels and graphics.",
              },
              {
                step: "04",
                title: "Launch & Growth",
                desc: "We deploy the website, start social publishing, and run targeted ad campaigns.",
              },
            ].map((st) => (
              <div
                key={st.step}
                className="bg-[#FFF4F4] text-slate-900 p-6 rounded-xl border border-[#A6C8E2] relative shadow-md"
              >
                <span className="text-3xl font-black font-heading text-[#619DC6] block mb-2">
                  {st.step}
                </span>
                <h3 className="font-bold text-sm mb-2 font-heading">{st.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
