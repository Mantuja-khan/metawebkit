import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Globe, Share2, Target, Award, Users, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — MetaWebkit Web Design & Social Media Agency" },
      {
        name: "description",
        content:
          "Discover how MetaWebkit combines responsive web architecture and social media strategy to help brands scale.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="w-full min-h-screen bg-[#FFF4F4] text-slate-800 font-sans selection:bg-[#619DC6] selection:text-white">
      <SiteHeader />

      {/* Hero Banner with Bottom Zigzag Curve */}
      <section className="w-full bg-gradient-to-r from-[#619DC6] to-[#A6C8E2] text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pb-6 sm:pb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFF4F4] block mb-2 font-heading">
            ABOUT METAWEBKIT
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight mb-4 uppercase">
            Crafting Digital Experiences <br />
            <span className="text-slate-900">That Fuel Exponential Growth</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-slate-100 leading-relaxed">
            We are a creative agency engineered at the intersection of modern website design, responsive
            architecture, and viral social media management.
          </p>
        </div>
        <div
          className="absolute -bottom-6 -right-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Bottom Zigzag Curve Divider */}
        <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none z-10 pointer-events-none">
          <svg
            viewBox="0 0 1200 40"
            preserveAspectRatio="none"
            className="relative block w-full h-5 sm:h-8 md:h-10 text-white fill-current"
          >
            <path d="M0,0 L40,25 L80,0 L120,25 L160,0 L200,25 L240,0 L280,25 L320,0 L360,25 L400,0 L440,25 L480,0 L520,25 L560,0 L600,25 L640,0 L680,25 L720,0 L760,25 L800,0 L840,25 L880,0 L920,25 L960,0 L1000,25 L1040,0 L1080,25 L1120,0 L1160,25 L1200,0 L1200,40 L0,40 Z" />
          </svg>
        </div>
      </section>

      {/* Part 1: Responsive Web Design Showcase (User Image 1) */}
      <section className="w-full bg-white py-20 border-b border-[#A6C8E2]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image on Left */}
            <div className="relative max-w-md mx-auto w-full">
              <div className="absolute -top-3 -left-3 w-32 h-32 border-t-4 border-l-4 border-[#619DC6] z-0 rounded-tl-xl pointer-events-none" />
              <div className="rounded-none overflow-hidden shadow-2xl border-2 border-[#A6C8E2] relative z-10 bg-white flex items-center justify-center">
                <img
                  src="/images/website.webp"
                  alt="Responsive Web Design Example"
                  className="w-full h-auto max-h-[380px] object-contain block"
                />
              </div>
            </div>

            {/* Text on Right */}
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#619DC6] block mb-2">
                Core Specialty #01
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-heading text-slate-900 mb-4 leading-tight">
                Responsive Website Design & Performance Architecture
              </h2>
              <div className="w-16 h-1.5 bg-[#619DC6] rounded-full mb-6" />
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                Your website is the single most critical touchpoint in your digital ecosystem. At MetaWebkit,
                every website we create—from luxury showcase experiences to e-commerce platforms—is built
                mobile-first with responsive layout precision, ultra-fast loading speeds, and intuitive UI/UX.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  "Mobile-First Responsive Layouts",
                  "Pixel-Perfect UI/UX Design",
                  "Lightning-Fast Core Web Vitals",
                  "Conversion-Engineered Architecture",
                  "SEO-Ready Clean Semantic Code",
                  "Full Device Cross-Browser Testing",
                ].map((point) => (
                  <div key={point} className="flex items-center space-x-2 text-xs text-slate-700">
                    <span className="w-5 h-5 rounded-full bg-[#619DC6]/20 text-[#619DC6] flex items-center justify-center font-bold">
                      ✓
                    </span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <Button asChild className="bg-[#464B71] hover:bg-[#363a58] text-white rounded-none">
                <Link to="/services">Explore Web Services <ArrowRight size={14} /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Part 2: Social Media Marketing Management Showcase (User Image 2) */}
      <section className="w-full bg-[#FFF4F4] py-20 border-b border-[#A6C8E2]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text on Left */}
            <div className="order-2 lg:order-1">
              <span className="text-xs font-bold uppercase tracking-widest text-[#619DC6] block mb-2">
                Core Specialty #02
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-heading text-slate-900 mb-4 leading-tight">
                Social Media Marketing, Management & Viral Content
              </h2>
              <div className="w-16 h-1.5 bg-[#619DC6] rounded-full mb-6" />
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                Driving sustained brand affinity requires continuous, compelling storytelling across the platforms
                where your audience spends their time. We produce high-converting Instagram reels, LinkedIn authority
                posts, viral TikToks, and targeted paid ad campaigns that turn followers into brand advocates.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  "Content Planning & Copywriting",
                  "Aesthetic Grid & Brand Voice Design",
                  "Reels & Short-Form Video Editing",
                  "Meta & LinkedIn Advertising",
                  "Active Daily Community Engagement",
                  "Weekly KPI & Analytics Audits",
                ].map((point) => (
                  <div key={point} className="flex items-center space-x-2 text-xs text-slate-700">
                    <span className="w-5 h-5 rounded-full bg-[#619DC6]/20 text-[#619DC6] flex items-center justify-center font-bold">
                      ✓
                    </span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <Button asChild className="bg-[#464B71] hover:bg-[#363a58] text-white rounded-none">
                <Link to="/services">Explore Social Management <ArrowRight size={14} /></Link>
              </Button>
            </div>

            {/* Image on Right */}
            <div className="relative order-1 lg:order-2 max-w-md mx-auto w-full">
              <div className="absolute -bottom-3 -right-3 w-32 h-32 border-b-4 border-r-4 border-[#619DC6] z-0 rounded-br-xl pointer-events-none" />
              <div className="rounded-none overflow-hidden shadow-2xl border-2 border-[#A6C8E2] relative z-10 bg-white flex items-center justify-center">
                <img
                  src="/images/social_media.webp"
                  alt="Social Media Marketing Management"
                  className="w-full h-auto max-h-[380px] object-contain block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Agency Pillars */}
      <section className="w-full bg-[#1e293b] text-white py-20 border-b-4 border-[#619DC6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A6C8E2] block mb-1">
              Our Core Pillars
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-heading text-white tracking-tight">
              Why Brands Choose MetaWebkit
            </h2>
            <div className="w-14 h-1.5 bg-[#619DC6] mx-auto rounded-full mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                icon: Target,
                title: "Strategy-First",
                desc: "We never design in a vacuum. Every layout and post is engineered for specific business targets.",
              },
              {
                icon: Award,
                title: "Award-Winning Quality",
                desc: "Obsessive attention to detail, typography, animations, and responsive reliability.",
              },
              {
                icon: Users,
                title: "Dedicated Partnership",
                desc: "Direct communication with senior designers and strategists dedicated to your brand.",
              },
              {
                icon: ShieldCheck,
                title: "Measurable ROI",
                desc: "Clear conversion tracking and analytics showing exactly how your web and social assets perform.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="bg-[#FFF4F4] text-slate-900 p-6 rounded-xl border border-[#A6C8E2] shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-[#619DC6] text-white flex items-center justify-center mb-4">
                    <pillar.icon size={24} />
                  </div>
                  <h3 className="font-bold text-base mb-2 font-heading">{pillar.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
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
