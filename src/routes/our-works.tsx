import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/our-works")({
  head: () => ({
    meta: [
      { title: "Our Works & Portfolio — MetaWebkit" },
      {
        name: "description",
        content:
          "Browse MetaWebkit's featured website design and digital development projects. Hover over each project to preview the full interactive webpage.",
      },
    ],
  }),
  component: OurWorksPage,
});

const allProjects = [
  {
    id: 1,
    title: "Emerald Avenue",
    category: "Real Estate",
    url: "emeraldavenue.com",
    tagline: "Government Housing & Luxury Real Estate Portal",
    image: "/images/projects/project-1-realestate.jpg",
    tags: ["UI/UX", "Real Estate", "Custom CMS", "Responsive"],
  },
  {
    id: 2,
    title: "Sunshine Opticals",
    category: "E-Commerce",
    url: "sunshineopticals.com",
    tagline: "D2C Luxury Eyewear & Accessories Store",
    image: "/images/projects/project-2-optical.jpg",
    tags: ["Shopify Store", "E-Commerce", "Conversion CRO", "Mobile"],
  },
  {
    id: 3,
    title: "St. Kabir Public School",
    category: "Education",
    url: "stkabirschool.org",
    tagline: "K-12 Senior Secondary Institutional Web Architecture",
    image: "/images/projects/project-3-school.jpg",
    tags: ["Institutional", "Education", "Admissions Portal", "Fast Load"],
  },
  {
    id: 4,
    title: "Dubai Desert Safari",
    category: "Tourism",
    url: "desertsafaridubai.com",
    tagline: "Luxury Experience Bookings & Tourism Showcase",
    image: "/images/projects/project-4-safari.jpg",
    tags: ["Tourism", "Booking Funnel", "High Contrast", "Responsive"],
  },
  {
    id: 5,
    title: "Beneto",
    category: "E-Commerce",
    url: "beneto.com",
    tagline: "Luxury Fashion & Lifestyle E-Commerce Store",
    image: "/images/projects/beneto.png",
    tags: ["E-Commerce", "Shopify Store", "Luxury Fashion", "Mobile CRO"],
  },
  {
    id: 6,
    title: "Montdrive",
    category: "Automotive",
    url: "montdrive.com",
    tagline: "Exotic Car Fleet Rental & Booking Engine",
    image: "/images/projects/montdrive.png",
    tags: ["Automotive", "Booking Engine", "Mobile First", "Luxury"],
  },
];

const categories = ["All", "E-Commerce", "Real Estate", "Education", "Tourism", "Automotive", "Marketing"];

function OurWorksPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === selectedCategory);

  return (
    <div className="w-full min-h-screen bg-[#FFF4F4] text-slate-800 font-sans selection:bg-[#619DC6] selection:text-white">
      <SiteHeader />

      {/* Hero Banner with Bottom Zigzag Curve Divider */}
      <section className="w-full bg-gradient-to-r from-[#619DC6] via-[#A6C8E2] to-[#619DC6] text-white py-16 lg:py-24 text-center relative overflow-hidden animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-6 sm:pb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFF4F4] block mb-2 font-heading">
            FEATURED PORTFOLIO
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight mb-4 uppercase">
            Websites Crafted To <br />
            <span className="text-slate-900">Captivate & Convert</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-slate-100 leading-relaxed mb-4">
            Hover over any project card to slowly scroll through the full webpage layout. Every project is
            designed mobile-first and engineered for peak business performance.
          </p>

          {/* Interactive Hint */}
          <div className="inline-flex items-center gap-2 mt-4 px-4 py-1.5 rounded-none bg-white/20 backdrop-blur-xs text-xs font-medium text-white border border-white/30">
            <Sparkles size={14} className="text-yellow-300" />
            <span>Hover on any preview to scroll through the full site</span>
          </div>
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

      {/* Category Filter Bar (Sharp corners) */}
      <section className="w-full py-6 border-b border-[#A6C8E2]/40 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-none text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? "bg-[#464B71] text-white shadow-xs"
                  : "bg-[#FFF4F4] text-slate-700 hover:bg-[#A6C8E2]/30 border border-[#A6C8E2]/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid: 3 in row on desktop, 2 in row on small screens, zero curves */}
      <section className="w-full py-12 sm:py-16 lg:py-20 animate-fade-in">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group portfolio-scroll-card rounded-none overflow-hidden shadow-md border border-slate-300 hover:border-[#619DC6] transition-all bg-white flex flex-col justify-between"
              >
                {/* Browser Window Bar (Sharp corners) */}
                <div className="bg-slate-100 border-b border-slate-200 px-2.5 sm:px-3 py-1.5 sm:py-2 flex items-center justify-between rounded-none">
                  <div className="flex items-center space-x-1 sm:space-x-1.5">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-red-400 inline-block" />
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-yellow-400 inline-block" />
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-green-400 inline-block" />
                  </div>
                  <span className="text-[9px] sm:text-[10px] text-slate-500 font-mono truncate max-w-[90px] sm:max-w-[140px]">
                    https://{project.url}
                  </span>
                  <div className="flex items-center space-x-1 text-slate-400">
                    <ExternalLink size={11} />
                  </div>
                </div>

                {/* Slow Hover Scroll Image Container (Zero curve) */}
                <div className="portfolio-scroll-window bg-slate-50 cursor-pointer rounded-none">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="portfolio-scroll-image rounded-none"
                    loading="lazy"
                  />
                </div>

                {/* Project Footer Meta */}
                <div className="p-3 sm:p-4 bg-white border-t border-slate-100 flex items-center justify-between rounded-none">
                  <div className="min-w-0 pr-2">
                    <h3 className="font-bold text-xs sm:text-sm text-slate-900 font-heading truncate">
                      {project.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5 truncate">
                      {project.tagline}
                    </p>
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider bg-[#FFF4F4] text-[#619DC6] px-2 py-0.5 border border-[#A6C8E2] rounded-none flex-shrink-0">
                    {project.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Box (Sharp corners) */}
          <div className="mt-16 sm:mt-20 bg-gradient-to-r from-[#619DC6] to-[#A6C8E2] rounded-none p-8 sm:p-12 text-white text-center shadow-lg border border-white/50">
            <h3 className="text-xl sm:text-3xl font-black font-heading mb-3 uppercase">
              Want A Website Like These For Your Brand?
            </h3>
            <p className="max-w-xl mx-auto text-xs sm:text-sm text-slate-100 mb-6 leading-relaxed">
              We design custom high-converting websites and full-funnel social media campaigns tailored to your
              business goals.
            </p>
            <Button
              asChild
              className="bg-[#464B71] hover:bg-[#363a58] text-white px-8 py-3 rounded-none text-xs font-semibold uppercase tracking-wider shadow-md transition-colors inline-flex items-center gap-2"
            >
              <Link to="/contact">
                Start Your Project <ArrowRight size={14} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
