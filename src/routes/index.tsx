import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Globe,
  Share2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MetaWebkit — Website Design & Social Media Management" },
      {
        name: "description",
        content:
          "High-performance website design and strategic social media management. Scale your brand with MetaWebkit.",
      },
      { property: "og:title", content: "MetaWebkit — Website Design & Social Media Management" },
      {
        property: "og:description",
        content:
          "High-performance website design and strategic social media management. Scale your brand with MetaWebkit.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const featureCards = [
  {
    id: 1,
    title: "Custom Website Design",
    text: "Modern, responsive websites with bespoke UI/UX architecture, crafted to boost brand credibility and user engagement across all devices.",
  },
  {
    id: 2,
    title: "Social Media Strategy",
    text: "Tailored monthly content calendars, aesthetic grid architecture, and organic community growth across Instagram, LinkedIn, and Facebook.",
  },
  {
    id: 3,
    title: "Reels & Short-Form Video",
    text: "Viral short-form video editing, hook-driven storytelling, and trend-focused reel production that multiply your organic reach.",
  },
  {
    id: 4,
    title: "E-Commerce Development",
    text: "High-converting Shopify and custom online stores optimized for lightning-fast speeds, seamless mobile checkout, and high conversion.",
  },
  {
    id: 5,
    title: "Paid Social Ad Campaigns",
    text: "ROI-driven Meta (Instagram & Facebook) and LinkedIn advertising campaigns engineered for maximum ROAS and qualified lead generation.",
  },
  {
    id: 6,
    title: "SEO & Web Performance",
    text: "Technical search engine optimization, core web vitals tuning, and strategic keyword mapping to position your brand #1 on Google.",
  },
  {
    id: 7,
    title: "Brand Identity & Social Kits",
    text: "Cohesive logo systems, typography palettes, brand style guides, and customizable social media post templates for unified branding.",
  },
];

const projectWorks = [
  {
    id: 1,
    title: "Emerald Avenue Real Estate",
    url: "emeraldavenue.com",
    image: "/images/projects/project-1-realestate.jpg",
  },
  {
    id: 2,
    title: "Sunshine Opticals Store",
    url: "sunshineopticals.com",
    image: "/images/projects/project-2-optical.jpg",
  },
  {
    id: 3,
    title: "St. Kabir Public School",
    url: "stkabirschool.org",
    image: "/images/projects/project-3-school.jpg",
  },
  {
    id: 4,
    title: "Dubai Desert Safari",
    url: "desertsafaridubai.com",
    image: "/images/projects/project-4-safari.jpg",
  },
  {
    id: 5,
    title: "Beneto Luxury Lifestyle",
    url: "beneto.com",
    image: "/images/projects/beneto.png",
  },
  {
    id: 6,
    title: "Montdrive Exotic Car Rental",
    url: "montdrive.com",
    image: "/images/projects/montdrive.png",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Founder, Luxe Living",
    quote:
      "MetaWebkit completely redesigned our e-commerce website and took over our social media management. Within 90 days, our online sales doubled and our Instagram community grew by over 45,000 active followers. The ROI has been phenomenal!",
  },
  {
    id: 2,
    name: "David Chen",
    role: "CEO, Nexus Financial",
    quote:
      "Their team delivered a lightning-fast modern website that immediately increased our inbound client conversions by 130%. Coupled with their high-converting LinkedIn and Meta campaigns, our sales pipeline has never been stronger.",
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Marketing Director, Aura Studio",
    quote:
      "From aesthetic feed curation and viral reels to clean, responsive web design, MetaWebkit took our brand from overlooked to impossible to miss. They are true strategic partners in every sense.",
  },
];

function HomePage() {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const prevTestimonial = () => {
    setTestimonialIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setTestimonialIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full min-h-screen bg-[#FFF4F4] text-slate-800 font-sans selection:bg-[#619DC6] selection:text-white">
      {/* 1. TOP HEADER & NAVBAR */}
      <SiteHeader />

      {/* 2. HERO SECTION (FULL VIEWPORT HEIGHT WITH BLURRED BACKGROUND IMAGE) */}
      <section className="w-full min-h-[calc(100vh-5rem)] min-h-[calc(100svh-5rem)] flex items-center relative overflow-hidden py-12 lg:py-16 border-b border-[#619DC6]/30 animate-fade-in">
        {/* Background Image Container with Soft Blur */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/images/hero-bg.jpg"
            alt="Hero background workspace"
            className="w-full h-full object-cover object-center filter blur-[4px] scale-105"
          />
          {/* Soft light overlay tint for effortless reading */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-[#FFF4F4]/70 to-white/60" />
        </div>

        {/* Full-Width Hero Container */}
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
            {/* Left Content (Shows below image on small screens, left on large screens) */}
            <div className="order-2 lg:order-1 lg:col-span-7 relative py-2 sm:py-4 animate-fade-in">
              <span className="text-xs uppercase tracking-widest font-bold text-[#619DC6] block mb-2 font-heading drop-shadow-xs">
                CREATIVE DIGITAL AGENCY
              </span>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-slate-900 tracking-tight leading-tight uppercase mb-4 font-heading drop-shadow-xs">
                WEBSITE DESIGN & <br />
                <span className="text-[#619DC6]">SOCIAL MEDIA</span>
              </h1>
              <p className="text-xs sm:text-base text-slate-800 leading-relaxed max-w-2xl mb-6 sm:mb-8 font-medium drop-shadow-xs">
                We create high-converting modern websites and data-driven social media growth strategies.
                From bespoke UI/UX web development to viral reels, feed curation, and targeted ad
                campaigns—we scale your brand across every digital channel.
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-3.5">
                <Button
                  asChild
                  className="bg-[#464B71] hover:bg-[#363a58] text-white rounded-none text-xs sm:text-sm font-semibold px-6 sm:px-7 py-3 uppercase tracking-wider inline-flex items-center gap-2 shadow-md transition-colors"
                >
                  <Link to="/services">
                    Explore Services <ArrowRight size={15} />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-slate-800 text-slate-800 hover:bg-[#464B71] hover:text-white hover:border-[#464B71] bg-white/70 backdrop-blur-xs rounded-none text-xs sm:text-sm font-semibold px-5 sm:px-6 py-3 uppercase tracking-wider transition-colors shadow-xs"
                >
                  <Link to="/about">Learn More</Link>
                </Button>
              </div>
            </div>

            {/* Right Hero Graphic Showcase (Shows on TOP on small screens, right on large screens) */}
            <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end w-full mb-4 lg:mb-0 animate-fade-in">
              <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg aspect-[16/11] sm:aspect-[4/3] bg-white/85 backdrop-blur-md shadow-xl border-2 border-white/90 flex flex-col items-center justify-center text-slate-700 p-5 sm:p-8 relative overflow-hidden group">
                <div className="flex items-center space-x-3 mb-2 sm:mb-3 text-[#619DC6]">
                  <span className="p-2.5 sm:p-3 bg-[#FFF4F4] border border-[#A6C8E2] rounded-full shadow-xs">
                    <Globe size={24} className="sm:size-7" />
                  </span>
                  <span className="p-2.5 sm:p-3 bg-[#FFF4F4] border border-[#A6C8E2] rounded-full shadow-xs">
                    <Share2 size={24} className="sm:size-7" />
                  </span>
                </div>
                <span className="text-xs sm:text-base font-bold uppercase tracking-widest text-slate-900 text-center font-heading">
                  Web Design & Social Management
                </span>
                <span className="text-[11px] sm:text-xs text-[#619DC6] font-medium mt-1">Interactive Agency Showcase</span>
                <div className="mt-3 sm:mt-4 flex items-center space-x-2 text-[10px] sm:text-[11px] text-slate-600 bg-[#FFF4F4] px-3 sm:px-3.5 py-1.5 border border-[#A6C8E2]">
                  <Sparkles size={13} className="text-[#619DC6]" />
                  <span>Custom UI/UX · Reels · Paid Campaigns</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Accent Angled Polygon Slice */}
        <div
          className="hidden sm:block absolute bottom-0 right-[25%] lg:right-[32%] w-52 lg:w-72 h-8 lg:h-11 bg-[#619DC6] angled-stripe-bottom z-20 pointer-events-none"
          aria-hidden="true"
        />
      </section>

      {/* 3. ABOUT US SECTION (FEATURING USER-UPLOADED IMAGES) */}
      <section className="w-full bg-[#FFF4F4] py-16 sm:py-24 border-b border-[#A6C8E2]/40 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column Text Content */}
            <div>
              <div className="mb-6">
                <span className="text-xs font-bold tracking-widest uppercase text-[#619DC6] block mb-1">
                  Who We Are
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 font-heading">
                  About Us
                </h2>
                <div className="w-14 h-1.5 bg-[#619DC6] rounded-full mt-2" />
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed mb-8">
                <p>
                  At <strong className="text-slate-900">MetaWebkit</strong>, we believe exceptional web design
                  and strategic social media management go hand-in-hand. Founded with a vision to help modern
                  businesses stand out, our multidisciplinary team of designers, developers, and social growth
                  specialists creates digital ecosystems that captivate audiences and deliver measurable ROI.
                </p>
                <p>
                  From custom responsive web development with pixel-perfect precision to engaging social content
                  calendars, viral reels, and targeted ad campaigns—we tailor every deliverable to your brand’s
                  unique identity. We don't just build websites; we craft complete digital growth engines that
                  turn passive viewers into paying clients.
                </p>
              </div>

              <Button
                asChild
                className="bg-[#464B71] hover:bg-[#363a58] text-white rounded-none text-xs font-semibold px-6 py-2.5 uppercase tracking-wider inline-flex items-center gap-2 shadow-xs transition-colors"
              >
                <Link to="/about">
                  Read Full Story <ArrowRight size={14} />
                </Link>
              </Button>
            </div>

            {/* Right Column Layered Photo Composition (USER UPLOADED IMAGES - ONLY IMAGES DISPLAYED) */}
            <div className="relative pt-6 pr-6 sm:pr-8">
              {/* Wireframe Decorative Corner Frame */}
              <div
                className="absolute top-0 right-0 w-3/4 h-3/4 border-t-2 border-r-2 border-[#619DC6] z-0 pointer-events-none rounded-tr-lg"
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-[-70px] sm:space-y-[-90px]">
                {/* 1. User Uploaded Image for Responsive Web Design (Clean image with zero text overlay) */}
                <div className="w-4/5 rounded-none border-2 border-white shadow-xl overflow-hidden bg-white group hover:scale-[1.02] transition-transform duration-300">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 rounded-none">
                    <img
                      src="/images/responsive-design.jpg"
                      alt="Responsive Web Design Showcase - Luxora Drive"
                      className="w-full h-full object-cover object-top rounded-none"
                    />
                  </div>
                </div>

                {/* 2. User Uploaded Image for Social Media Marketing Management (Clean image with zero text overlay) */}
                <div className="w-4/5 rounded-none border-2 border-white shadow-2xl overflow-hidden bg-white ml-auto relative z-20 group hover:scale-[1.02] transition-transform duration-300">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 rounded-none">
                    <img
                      src="/images/social-media.jpg"
                      alt="Social Media Marketing Management Showcase"
                      className="w-full h-full object-cover object-center rounded-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR CORE SERVICES (WITH USER-UPLOADED DESKTOP BACKGROUND IMAGE) */}
      <section className="w-full relative overflow-hidden py-20 lg:py-24 border-b-4 border-[#619DC6]">
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/services-bg.jpg"
            alt="Our Core Services Background"
            className="w-full h-full object-cover object-center"
          />
          {/* Rich slate/teal overlay to blend background while making cards and text pop */}
          <div className="absolute inset-0 bg-[#0f172a]/82 backdrop-blur-[1px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Centered Heading */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A6C8E2] block mb-1">
              End-To-End Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-white tracking-tight">
              Our Core Services
            </h2>
            <div className="w-14 h-1.5 bg-[#619DC6] mx-auto rounded-full mt-2 mb-4" />
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
              Specialized website design and social media management solutions tailored to accelerate your brand's
              market presence.
            </p>
          </div>

          {/* Cards Grid: Row 1 (4 cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {featureCards.slice(0, 4).map((card) => (
              <div
                key={card.id}
                className="bg-[#FFF4F4]/95 backdrop-blur-sm text-slate-900 rounded-lg p-5 shadow-xl border border-white/80 flex flex-col justify-between hover:translate-y-[-4px] transition-all hover:border-[#619DC6]"
              >
                <div>
                  <h3 className="font-bold text-sm text-slate-900 mb-2 font-heading">{card.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.text}</p>
                </div>
                <div className="flex justify-end mt-4">
                  <Link
                    to="/services"
                    className="w-7 h-7 rounded-full bg-[#464B71] text-white flex items-center justify-center hover:bg-[#363a58] transition-colors shadow-xs"
                    aria-label={`View ${card.title}`}
                  >
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Cards Grid: Row 2 (3 cards centered) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto gap-6">
            {featureCards.slice(4, 7).map((card) => (
              <div
                key={card.id}
                className="bg-[#FFF4F4]/95 backdrop-blur-sm text-slate-900 rounded-lg p-5 shadow-xl border border-white/80 flex flex-col justify-between hover:translate-y-[-4px] transition-all hover:border-[#619DC6]"
              >
                <div>
                  <h3 className="font-bold text-sm text-slate-900 mb-2 font-heading">{card.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.text}</p>
                </div>
                <div className="flex justify-end mt-4">
                  <Link
                    to="/services"
                    className="w-7 h-7 rounded-full bg-[#464B71] text-white flex items-center justify-center hover:bg-[#363a58] transition-colors shadow-xs"
                    aria-label={`View ${card.title}`}
                  >
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.5. OUR WORKS SECTION (SHOWING ONLY IMAGES WITH SLOW HOVER-SCROLL) */}
      <section id="our-works" className="w-full bg-[#FFF4F4] py-20 lg:py-24 border-b border-[#A6C8E2]/40 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Heading */}
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#619DC6] block mb-1">
              Live Client Work
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-slate-900 tracking-tight">
              Our Works
            </h2>
            <div className="w-14 h-1.5 bg-[#619DC6] mx-auto rounded-full mt-2" />
          </div>

          {/* Grid of Projects (Showing ONLY images with slow hover scroll: 3 in desktop, 2 in small screens, zero curves) */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {projectWorks.map((work) => (
              <div
                key={work.id}
                className="group portfolio-scroll-card rounded-none overflow-hidden shadow-md border border-slate-300 hover:border-[#619DC6] transition-all bg-white"
              >
                {/* Browser Window Header (Sharp corners) */}
                <div className="bg-slate-100 border-b border-slate-200 px-2 sm:px-3 py-1.5 sm:py-2 flex items-center justify-between rounded-none">
                  <div className="flex items-center space-x-1 sm:space-x-1.5">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-red-400 inline-block" />
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-yellow-400 inline-block" />
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-green-400 inline-block" />
                  </div>
                  <span className="text-[9px] sm:text-[10px] text-slate-500 font-mono truncate max-w-[90px] sm:max-w-[140px]">
                    {work.url}
                  </span>
                  <span className="w-2" />
                </div>

                {/* Scrollable Image Viewport (Slow scroll on hover, resets on mouse leave, zero curve) */}
                <div className="portfolio-scroll-window bg-slate-50 cursor-pointer rounded-none">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="portfolio-scroll-image rounded-none"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* View All Works CTA */}
          <div className="text-center mt-12">
            <Button
              asChild
              className="bg-[#464B71] hover:bg-[#363a58] text-white rounded-none text-xs font-semibold px-8 py-3 uppercase tracking-wider shadow-md transition-colors inline-flex items-center gap-2"
            >
              <Link to="/our-works">
                Explore All Works <ArrowRight size={14} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 5. OTHER SECTION HEADING (DUAL FEATURED CARDS) */}
      <section className="w-full bg-[#FFF4F4] py-20 lg:py-24 border-b border-[#A6C8E2]/40 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Heading */}
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#619DC6] block mb-1">
              Dual Growth Engines
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-slate-900 tracking-tight">
              Full-Suite Digital Solutions
            </h2>
            <div className="w-14 h-1.5 bg-[#619DC6] mx-auto rounded-full mt-2" />
          </div>

          {/* Two Large Side-by-Side Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {/* Card 1: Website Design & Development */}
            <div className="bg-white border-2 border-[#A6C8E2]/60 rounded-none p-6 shadow-md flex flex-col sm:flex-row gap-6 items-stretch relative">
              {/* Left Side: Image with Top-Left Decorative Corner Frame */}
              <div className="w-full sm:w-1/2 relative pt-2 pl-2">
                <div
                  className="absolute top-0 left-0 w-28 h-28 border-t-2 border-l-2 border-[#619DC6] z-0 pointer-events-none rounded-none"
                  aria-hidden="true"
                />
                <div className="w-full h-56 sm:h-full min-h-[220px] rounded-none relative z-10 overflow-hidden border border-[#A6C8E2]">
                  <img
                    src="/images/responsive-design.jpg"
                    alt="Web Architecture"
                    className="w-full h-full object-cover object-center rounded-none"
                  />
                </div>
              </div>

              {/* Right Side: Title + Dark Grey Checklist Box + Button */}
              <div className="w-full sm:w-1/2 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-slate-900 mb-3 font-heading leading-snug">
                    Next-Gen Website Design & Development
                  </h3>

                  {/* Dark Checklist Container Box */}
                  <div className="bg-[#1e293b] text-white p-4 rounded-none text-xs space-y-2 mb-4 shadow-inner border border-[#619DC6]/30">
                    {[
                      "Custom Responsive UI/UX Design",
                      "Mobile-First & Speed Optimization",
                      "Built-In SEO & Conversion Architecture",
                      "Shopify, WordPress & Custom CMS",
                      "Ongoing Maintenance & Security",
                    ].map((item) => (
                      <div key={item} className="flex items-center space-x-2 text-[11px] text-slate-200">
                        <span className="text-[#A6C8E2] font-bold">▸</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Button
                    asChild
                    className="w-full bg-[#464B71] hover:bg-[#363a58] text-white rounded-none text-xs font-semibold py-2.5 uppercase tracking-wider transition-colors shadow-xs"
                  >
                    <Link to="/services">Start Web Project</Link>
                  </Button>
                </div>
              </div>
            </div>

            {/* Card 2: Social Media Management */}
            <div className="bg-white border-2 border-[#A6C8E2]/60 rounded-none p-6 shadow-md flex flex-col sm:flex-row gap-6 items-stretch relative">
              {/* Left Side: Image with Top-Left Decorative Corner Frame */}
              <div className="w-full sm:w-1/2 relative pt-2 pl-2">
                <div
                  className="absolute top-0 left-0 w-28 h-28 border-t-2 border-l-2 border-[#619DC6] z-0 pointer-events-none rounded-none"
                  aria-hidden="true"
                />
                <div className="w-full h-56 sm:h-full min-h-[220px] rounded-none relative z-10 overflow-hidden border border-[#A6C8E2]">
                  <img
                    src="/images/social-media.jpg"
                    alt="Social Media Growth"
                    className="w-full h-full object-cover object-center rounded-none"
                  />
                </div>
              </div>

              {/* Right Side: Title + Dark Grey Checklist Box + Button */}
              <div className="w-full sm:w-1/2 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-slate-900 mb-3 font-heading leading-snug">
                    Full-Suite Social Media Management
                  </h3>

                  {/* Dark Checklist Container Box */}
                  <div className="bg-[#1e293b] text-white p-4 rounded-none text-xs space-y-2 mb-4 shadow-inner border border-[#619DC6]/30">
                    {[
                      "Content Calendar & Aesthetic Grid Design",
                      "Viral Reels & Short-Form Video Editing",
                      "Daily Community & DM Engagement",
                      "High-ROAS Meta & LinkedIn Ads",
                      "Monthly Growth & Analytics Reports",
                    ].map((item) => (
                      <div key={item} className="flex items-center space-x-2 text-[11px] text-slate-200">
                        <span className="text-[#A6C8E2] font-bold">▸</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Button
                    asChild
                    className="w-full bg-[#464B71] hover:bg-[#363a58] text-white rounded-none text-xs font-semibold py-2.5 uppercase tracking-wider transition-colors shadow-xs"
                  >
                    <Link to="/services">Scale Your Socials</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Pagination Dots */}
          <div className="flex justify-center items-center space-x-2 mt-10">
            {[0, 1, 2].map((dot) => (
              <button
                key={dot}
                type="button"
                onClick={() => setActiveSlide(dot)}
                className={`transition-all rounded-full ${
                  activeSlide === dot ? "w-6 h-2 bg-[#619DC6]" : "w-2 h-2 bg-[#A6C8E2] hover:bg-[#619DC6]"
                }`}
                aria-label={`Slide ${dot + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. STRATEGIC SYNERGY BANNER (WITH USER-REQUESTED ILLUSTRATION) */}
      <section className="w-full bg-gradient-to-r from-[#A6C8E2]/60 via-[#FFF4F4] to-[#A6C8E2]/60 py-16 sm:py-20 relative overflow-hidden border-b border-[#619DC6]/30 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Column Content */}
            <div className="lg:col-span-6 animate-fade-in">
              <span className="text-xs font-bold uppercase tracking-widest text-[#619DC6] block mb-1">
                Strategic Synergy
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight mb-4">
                Connecting Web Design With Social Media Impact
              </h2>
              <div className="w-14 h-1.5 bg-[#619DC6] rounded-full mb-6" />
              <div className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-3 max-w-lg">
                <p>
                  A stunning website needs qualified traffic, while active social media followers require an
                  intuitive, fast-loading destination to convert into buyers.
                </p>
                <p>
                  Our unified agency strategy aligns your custom web architecture with your social media
                  storytelling. We eliminate disjointed marketing, building a seamless digital sales funnel
                  that guides visitors from initial social discovery directly to closed business.
                </p>
              </div>
            </div>

            {/* Right Column: User-provided Illustration for Connecting Web Design With Social Media Impact */}
            <div className="lg:col-span-6 flex items-center justify-center animate-fade-in-delayed">
              <div className="w-full max-w-lg bg-white/90 backdrop-blur-xs p-4 sm:p-6 shadow-xl border-2 border-white/95 rounded-none flex items-center justify-center">
                <img
                  src="/images/connecting-impact.jpg"
                  alt="Connecting Web Design With Social Media Impact"
                  className="w-full h-auto max-h-[380px] object-contain mx-auto rounded-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIAL SECTION */}
      <section className="w-full bg-[#FFF4F4] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Heading */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#619DC6] block mb-1">
              Social Proof
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-slate-900 tracking-tight">
              Client Testimonials
            </h2>
            <div className="w-14 h-1.5 bg-[#619DC6] mx-auto rounded-full mt-2" />
          </div>

          {/* Testimonial Card */}
          <div className="max-w-3xl mx-auto bg-white rounded-2xl p-8 sm:p-12 text-center shadow-lg border-2 border-[#A6C8E2]/60 relative pt-14">
            {/* Circular Avatar in Top Center */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#619DC6] text-white mx-auto shadow-md absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 flex items-center justify-center border-4 border-[#FFF4F4] font-bold text-lg">
              <span>{testimonials[testimonialIdx].name.charAt(0)}</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic max-w-xl mx-auto mb-6">
              “{testimonials[testimonialIdx].quote}”
            </p>

            <div>
              <h4 className="font-bold text-slate-900 text-sm font-heading">
                {testimonials[testimonialIdx].name}
              </h4>
              <p className="text-xs text-[#619DC6] font-semibold mt-0.5">
                {testimonials[testimonialIdx].role}
              </p>
            </div>
          </div>

          {/* Left / Right Navigation Arrow Buttons */}
          <div className="flex justify-center items-center space-x-3 mt-8">
            <button
              type="button"
              onClick={prevTestimonial}
              className="w-10 h-10 rounded-full border border-[#464B71] bg-white text-[#464B71] flex items-center justify-center hover:bg-[#464B71] hover:text-white transition-colors shadow-xs"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={nextTestimonial}
              className="w-10 h-10 rounded-full border border-[#464B71] bg-white text-[#464B71] flex items-center justify-center hover:bg-[#464B71] hover:text-white transition-colors shadow-xs"
              aria-label="Next Testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <SiteFooter />
    </div>
  );
}
