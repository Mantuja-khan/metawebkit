import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Sparkles, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing & Plans — MetaWebkit" },
      {
        name: "description",
        content:
          "Transparent pricing packages for website design, social media management, and integrated digital growth.",
      },
    ],
  }),
  component: PricingPage,
});

const packages = [
  {
    name: "Starter Web or Social",
    badge: "Essential Kickstart",
    description: "Ideal for early-stage brands looking to establish a professional web or social foundation.",
    features: [
      "5-Page Custom Responsive Website",
      "Mobile & Tablet Speed Optimization",
      "OR 12 Monthly Social Media Posts & Reels",
      "Basic SEO & Google Indexing",
      "Standard Turnaround (2 Weeks)",
      "Email & Chat Support",
    ],
    highlight: false,
    cta: "Get Price",
  },
  {
    name: "Pro Growth Engine",
    badge: "Most Popular",
    description: "Full synergy: A bespoke responsive website combined with active social media management.",
    features: [
      "Custom 10-Page High-Converting Website",
      "Full Mobile & Core Web Vitals Optimization",
      "Complete Social Management (20 Posts + 8 Reels)",
      "Daily Community & Comment Engagement",
      "Meta (Facebook/Instagram) Paid Ads Setup",
      "E-Commerce or CMS Integration",
      "Bi-Weekly Strategy & Analytics Reviews",
      "Priority WhatsApp & Slack Access",
    ],
    highlight: true,
    cta: "Get Price",
  },
  {
    name: "Enterprise Omnichannel",
    badge: "Maximum Scale",
    description: "Complete agency delegation for established businesses demanding market leadership.",
    features: [
      "Custom Enterprise Web Platform / Shopify",
      "Daily Viral Reels, TikToks & Carousels (30+ /mo)",
      "Multi-Channel Paid Ads (Meta, LinkedIn, Google)",
      "Full Brand Identity & Vector Asset Kits",
      "Advanced Conversion Rate Optimization (CRO)",
      "Dedicated Senior Account Director",
      "24/7 Priority Support & Maintenance",
    ],
    highlight: false,
    cta: "Get Price",
  },
];

function PricingPage() {
  return (
    <div className="w-full min-h-screen bg-[#FFF4F4] text-slate-800 font-sans selection:bg-[#619DC6] selection:text-white">
      <SiteHeader />

      {/* Hero Banner with Bottom Zigzag Curve */}
      <section className="w-full bg-gradient-to-r from-[#619DC6] via-[#A6C8E2] to-[#619DC6] text-white py-16 lg:py-24 text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-6 sm:pb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFF4F4] block mb-2 font-heading">
            INVESTMENT & PLANS
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight mb-4 uppercase">
            Simple, Transparent <br />
            <span className="text-slate-900">Pricing For Modern Brands</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-slate-100 leading-relaxed">
            Choose the package that aligns with your growth targets. No hidden surprises, just clear deliverables
            and proven digital ROI.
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

      {/* Pricing Cards */}
      <section className="w-full py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  pkg.highlight
                    ? "bg-white border-3 border-[#619DC6] shadow-2xl scale-[1.03] z-10"
                    : "bg-white border-2 border-[#A6C8E2]/60 shadow-md hover:border-[#619DC6]"
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#619DC6] text-white text-[11px] font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-md flex items-center gap-1.5">
                    <Sparkles size={12} />
                    <span>{pkg.badge}</span>
                  </div>
                )}

                <div>
                  <div className="mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#619DC6] block">
                      {pkg.badge}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-slate-900 mt-1">{pkg.name}</h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">{pkg.description}</p>
                  </div>

                  <div className="space-y-3 my-6 pb-6 border-b border-slate-100">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-900 block mb-2">
                      What's Included:
                    </span>
                    {pkg.features.map((feat) => (
                      <div key={feat} className="flex items-start space-x-2.5 text-xs text-slate-700">
                        <Check size={16} className="text-[#619DC6] flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  asChild
                  className="w-full py-3 rounded-none font-semibold uppercase tracking-wider text-xs shadow-md transition-colors bg-[#464B71] hover:bg-[#363a58] text-white"
                >
                  <Link to="/contact">{pkg.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="w-full bg-white py-20 border-t border-[#A6C8E2]/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#619DC6] block mb-1">
              Common Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="w-14 h-1.5 bg-[#619DC6] mx-auto rounded-full mt-2" />
          </div>

          <div className="space-y-6">
            {[
              {
                q: "How long does a custom website design take to complete?",
                a: "A typical custom responsive website takes between 2 to 4 weeks depending on scope, page count, and e-commerce integrations.",
              },
              {
                q: "Can you manage both our web design and ongoing social media?",
                a: "Yes! That is our core specialty. Bundling web design with social media management produces the highest ROI because your social channels drive traffic to a site built to convert.",
              },
              {
                q: "Who provides the content, photos, and video assets?",
                a: "We provide creative direction and copywriting. You can supply your raw footage/photos, or our team can produce high-quality graphics, reels, and video edits from scratch.",
              },
              {
                q: "Do you offer custom scopes for larger projects?",
                a: "Absolutely. If you have unique custom requirements, reach out via our contact page and we will prepare a bespoke tailored proposal within 24 hours.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="bg-[#FFF4F4] p-6 rounded-xl border border-[#A6C8E2]/60 shadow-xs"
              >
                <div className="flex items-start space-x-3">
                  <HelpCircle size={18} className="text-[#619DC6] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 mb-1">{faq.q}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
