import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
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
    title: "Beneto Luxury Lifestyle",
    url: "beneto.com",
    image: "/images/projects/beneto.png",
  },
  {
    id: 4,
    title: "Montdrive Exotic Car Rental",
    url: "montdrive.com",
    image: "/images/projects/montdrive.png",
  },
  {
    id: 5,
    title: "St. Kabir Public School",
    url: "stkabirschool.org",
    image: "/images/projects/project-3-school.jpg",
  },
  {
    id: 6,
    title: "Dubai Desert Safari",
    url: "desertsafaridubai.com",
    image: "/images/projects/project-4-safari.jpg",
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

const heroSlides = [
  {
    id: "website-design",
    badge: "CREATIVE DIGITAL AGENCY",
    titleLine1: "CUSTOM WEBSITE DESIGN &",
    titleHighlight: "DEVELOPMENT",
    description:
      "We create high-converting modern websites engineered for peak digital performance. From bespoke UI/UX web development and lightning-fast speed to seamless mobile responsiveness—we scale your brand with precision.",
    primaryCta: { label: "Start Your Project", to: "/contact" },
    secondaryCta: { label: "View Our Works", to: "/our-works" },
    image: "/images/hero/hero-website.png",
    alt: "Modern Responsive Website Design Showcase",
    label: "Website Design",
  },
  {
    id: "social-media",
    badge: "FULL-SUITE SOCIAL GROWTH",
    titleLine1: "DATA-DRIVEN SOCIAL MEDIA",
    titleHighlight: "MANAGEMENT",
    description:
      "Dominate Instagram, Facebook, TikTok & LinkedIn with proven social strategies. We craft viral reels, aesthetic feed curation, and high-ROAS paid advertising campaigns that turn followers into paying customers.",
    primaryCta: { label: "Start Your Project", to: "/contact" },
    secondaryCta: { label: "Get Free Proposal", to: "/contact" },
    image: "/images/hero/hero-social.png",
    alt: "Social Media Marketing & Viral Content Showcase",
    label: "Social Media",
  },
];

function HomePage() {
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [aboutHovered, setAboutHovered] = useState(false);

  // Auto-switch between Website Design and Social Media parts every 8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % heroSlides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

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

      {/* 2. HERO SECTION (DUAL ALTERNATING WEBSITE & SOCIAL SLIDES - 8S CYCLE) */}
      <section className="w-full min-h-screen flex items-center relative overflow-hidden -mt-20 pt-24 pb-8 sm:pb-12 lg:pb-16 border-b border-[#619DC6]/30">
        {/* Background Image Container with Soft Blur */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-12 items-center w-full min-h-[420px] sm:min-h-[500px]">
            {/* Left Content (Slide comes from TOP, key re-triggers animation every 8s) */}
            <div
              key={`hero-text-${heroSlideIdx}`}
              className="order-2 lg:order-1 lg:col-span-7 relative py-1 sm:py-4 animate-hero-top"
            >
              <div className="inline-flex items-center gap-2 mb-2 sm:mb-3">
                <span className="text-[11px] sm:text-xs uppercase tracking-widest font-bold text-[#619DC6] font-heading drop-shadow-xs">
                  {heroSlides[heroSlideIdx].badge}
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-[#464B71] text-white rounded-none">
                  Part {heroSlideIdx + 1} of 2
                </span>
              </div>
              <h1 className="text-xl sm:text-3xl lg:text-5xl xl:text-6xl font-black text-slate-900 tracking-tight leading-tight uppercase mb-2 sm:mb-4 font-heading drop-shadow-xs">
                {heroSlides[heroSlideIdx].titleLine1} <br />
                <span className="text-[#619DC6]">{heroSlides[heroSlideIdx].titleHighlight}</span>
              </h1>
              <p className="text-xs sm:text-base text-slate-800 leading-relaxed max-w-2xl mb-3 sm:mb-6 font-medium drop-shadow-xs">
                {heroSlides[heroSlideIdx].description}
              </p>
              
              {/* Single row buttons */}
              <div className="flex flex-row flex-nowrap items-center gap-2 sm:gap-3.5">
                <Button
                  asChild
                  className="bg-[#464B71] hover:bg-[#363a58] text-white rounded-none text-[11px] sm:text-sm font-semibold px-3.5 sm:px-7 py-2 sm:py-3 uppercase tracking-wider inline-flex items-center gap-1 sm:gap-2 shadow-md transition-colors whitespace-nowrap"
                >
                  <Link to={heroSlides[heroSlideIdx].primaryCta.to}>
                    {heroSlides[heroSlideIdx].primaryCta.label} <ArrowRight size={14} />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-slate-800 text-slate-800 hover:bg-[#464B71] hover:text-white hover:border-[#464B71] bg-white/70 backdrop-blur-xs rounded-none text-[11px] sm:text-sm font-semibold px-3 sm:px-6 py-2 sm:py-3 uppercase tracking-wider transition-colors shadow-xs whitespace-nowrap"
                >
                  <Link to={heroSlides[heroSlideIdx].secondaryCta.to}>
                    {heroSlides[heroSlideIdx].secondaryCta.label}
                  </Link>
                </Button>
              </div>

              {/* 8-Second Slide Switchers / Progress Tabs */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-4 sm:mt-6 pt-2 sm:pt-4 border-t border-[#A6C8E2]/50">
                {heroSlides.map((slide, idx) => {
                  const isActive = heroSlideIdx === idx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setHeroSlideIdx(idx)}
                      className={`text-left transition-all cursor-pointer flex items-center gap-1.5 sm:gap-2 py-1 px-2.5 sm:py-1.5 sm:px-3 rounded-none border text-[10px] sm:text-xs font-semibold uppercase tracking-wider ${isActive
                        ? "bg-[#464B71] text-white border-[#464B71] shadow-xs"
                        : "bg-white/70 text-slate-700 border-slate-300 hover:bg-white"
                        }`}
                      aria-label={`Switch to ${slide.label}`}
                    >
                      <span className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${isActive ? "bg-[#A6C8E2] animate-pulse" : "bg-slate-400"}`} />
                      <span>{slide.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Hero Image (Enlarged for Website Design slide as requested) */}
            <div
              key={`hero-img-${heroSlideIdx}`}
              className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end w-full mb-2 lg:mb-0 animate-hero-right"
            >
              <div
                className={`w-full flex items-center justify-center p-0 bg-transparent border-0 shadow-none ${
                  heroSlideIdx === 0
                    ? "max-w-[280px] sm:max-w-[380px] md:max-w-lg lg:max-w-2xl"
                    : "max-w-[200px] sm:max-w-[270px] md:max-w-sm lg:max-w-xl"
                }`}
              >
                <img
                  src={heroSlides[heroSlideIdx].image}
                  alt={heroSlides[heroSlideIdx].alt}
                  className={`w-full h-auto object-contain drop-shadow-2xl select-none transition-all duration-500 ${
                    heroSlideIdx === 0
                      ? "max-h-[250px] sm:max-h-[350px] md:max-h-[460px] lg:max-h-[620px] scale-105"
                      : "max-h-[175px] sm:max-h-[240px] md:max-h-[320px] lg:max-h-[500px]"
                  }`}
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Zigzag Curve Divider */}
        <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
          <svg
            viewBox="0 0 1200 40"
            preserveAspectRatio="none"
            className="relative block w-full h-5 sm:h-8 md:h-10 text-[#FFF4F4] fill-current"
          >
            <path d="M0,0 L40,25 L80,0 L120,25 L160,0 L200,25 L240,0 L280,25 L320,0 L360,25 L400,0 L440,25 L480,0 L520,25 L560,0 L600,25 L640,0 L680,25 L720,0 L760,25 L800,0 L840,25 L880,0 L920,25 L960,0 L1000,25 L1040,0 L1080,25 L1120,0 L1160,25 L1200,0 L1200,40 L0,40 Z" />
          </svg>
        </div>

        {/* Bottom Accent Angled Polygon Slice */}
        <div
          className="hidden sm:block absolute bottom-0 right-[25%] lg:right-[32%] w-52 lg:w-72 h-8 lg:h-11 bg-[#619DC6] angled-stripe-bottom z-10 pointer-events-none opacity-50"
          aria-hidden="true"
        />
      </section>

      {/* 3. ABOUT US SECTION (FEATURING USER-UPLOADED IMAGES) */}
      <section className="w-full bg-[#FFF4F4] py-16 sm:py-24 border-b border-[#A6C8E2]/40 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Column Text Content (Shows below image on mobile, left on desktop) */}
            <div className="order-2 lg:order-1 reveal-left">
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

            {/* Right Column Layered Photo Composition (Shows on TOP on mobile, right on desktop) */}
            <div className="order-1 lg:order-2 relative pt-6 pr-6 sm:pr-8 mb-6 lg:mb-0 reveal-right">
              {/* Wireframe Decorative Corner Frame */}
              <div
                className="absolute top-0 right-0 w-3/4 h-3/4 border-t-2 border-r-2 border-[#619DC6] z-0 pointer-events-none rounded-tr-lg"
                aria-hidden="true"
              />

              <div
                className="relative z-10 max-w-sm sm:max-w-md mx-auto cursor-pointer group/about"
                onMouseEnter={() => setAboutHovered(true)}
                onMouseLeave={() => setAboutHovered(false)}
              >
                {/* 1. Website Design Showcase (Initially behind, smoothly comes forward on hover) */}
                <div
                  className={`w-[74%] rounded-none border-2 border-white overflow-hidden bg-white transition-all duration-500 ease-in-out ${
                    aboutHovered
                      ? "relative z-30 scale-105 shadow-2xl translate-x-2 translate-y-2 ring-2 ring-[#619DC6]"
                      : "relative z-10 scale-100 shadow-xl opacity-95 group-hover/about:z-30 group-hover/about:scale-105 group-hover/about:shadow-2xl group-hover/about:translate-x-2 group-hover/about:translate-y-2 group-hover/about:ring-2 group-hover/about:ring-[#619DC6]"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 rounded-none">
                    <img
                      src="/images/website.webp"
                      alt="Website Design Showcase"
                      className="w-full h-full object-cover object-top rounded-none"
                    />
                  </div>
                </div>

                {/* 2. Social Media Management Showcase (Initially in front, smoothly retreats on hover) */}
                <div
                  className={`w-[74%] rounded-none border-2 border-white overflow-hidden bg-white ml-auto -mt-20 sm:-mt-24 transition-all duration-500 ease-in-out ${
                    aboutHovered
                      ? "relative z-10 scale-95 shadow-md opacity-85"
                      : "relative z-20 scale-100 shadow-2xl opacity-100 group-hover/about:z-10 group-hover/about:scale-95 group-hover/about:shadow-md group-hover/about:opacity-85"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 rounded-none">
                    <img
                      src="/images/social_media.webp"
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
          <div className="text-center max-w-2xl mx-auto mb-14 reveal-up">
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
                className="bg-[#FFF4F4]/95 backdrop-blur-sm text-slate-900 rounded-lg p-5 shadow-xl border border-white/80 flex flex-col justify-between hover:translate-y-[-4px] transition-all hover:border-[#619DC6] relative overflow-hidden group reveal-up"
              >
                {/* 1/4 Circle Corner Accent (Quarter-Circle attached in top-right) */}
                <div className="absolute top-0 right-0 w-12 h-12 pointer-events-none overflow-hidden z-10">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path d="M100,0 L0,0 A100,100 0 0,0 100,100 Z" fill="#619DC6" fillOpacity="0.85" />
                    <circle cx="100" cy="0" r="65" fill="none" stroke="#FFF4F4" strokeWidth="6" strokeOpacity="0.55" />
                    <circle cx="100" cy="0" r="32" fill="#FFF4F4" fillOpacity="0.4" />
                  </svg>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-slate-900 mb-2 font-heading pr-7">{card.title}</h3>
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
                className="bg-[#FFF4F4]/95 backdrop-blur-sm text-slate-900 rounded-lg p-5 shadow-xl border border-white/80 flex flex-col justify-between hover:translate-y-[-4px] transition-all hover:border-[#619DC6] relative overflow-hidden group reveal-up"
              >
                {/* 1/4 Circle Corner Accent (Quarter-Circle attached in top-right) */}
                <div className="absolute top-0 right-0 w-12 h-12 pointer-events-none overflow-hidden z-10">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path d="M100,0 L0,0 A100,100 0 0,0 100,100 Z" fill="#619DC6" fillOpacity="0.85" />
                    <circle cx="100" cy="0" r="65" fill="none" stroke="#FFF4F4" strokeWidth="6" strokeOpacity="0.55" />
                    <circle cx="100" cy="0" r="32" fill="#FFF4F4" fillOpacity="0.4" />
                  </svg>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-slate-900 mb-2 font-heading pr-7">{card.title}</h3>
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

          {/* Grid of Projects (Showing ONLY 4 featured projects on homepage: 4 in desktop row, 2 in small screens, zero curves) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {projectWorks.slice(0, 4).map((work) => (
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
            <div className="bg-white border-2 border-[#A6C8E2]/60 rounded-none p-6 shadow-md flex flex-col sm:flex-row gap-6 items-stretch relative reveal-left">
              {/* Left Side: Image with Top-Left Decorative Corner Frame */}
              <div className="w-full sm:w-1/2 relative pt-2 pl-2">
                <div
                  className="absolute top-0 left-0 w-28 h-28 border-t-2 border-l-2 border-[#619DC6] z-0 pointer-events-none rounded-none"
                  aria-hidden="true"
                />
                <div className="w-full h-48 sm:h-56 md:h-full min-h-[190px] sm:min-h-[220px] rounded-none relative z-10 overflow-hidden border border-[#A6C8E2] bg-slate-50 flex items-center justify-center p-2">
                  <img
                    src="/images/website.webp"
                    alt="Web Architecture"
                    className="w-full h-full object-contain object-center rounded-none"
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
            <div className="bg-white border-2 border-[#A6C8E2]/60 rounded-none p-6 shadow-md flex flex-col sm:flex-row gap-6 items-stretch relative reveal-right">
              {/* Left Side: Image with Top-Left Decorative Corner Frame */}
              <div className="w-full sm:w-1/2 relative pt-2 pl-2">
                <div
                  className="absolute top-0 left-0 w-28 h-28 border-t-2 border-l-2 border-[#619DC6] z-0 pointer-events-none rounded-none"
                  aria-hidden="true"
                />
                <div className="w-full h-48 sm:h-56 md:h-full min-h-[190px] sm:min-h-[220px] rounded-none relative z-10 overflow-hidden border border-[#A6C8E2] bg-slate-50 flex items-center justify-center p-2">
                  <img
                    src="/images/social_media.webp"
                    alt="Social Media Growth"
                    className="w-full h-full object-contain object-center rounded-none"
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
            {/* Left Column Content (Shows below image on mobile, left on desktop) */}
            <div className="order-2 lg:order-1 lg:col-span-6 reveal-left">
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

            {/* Right Column: User-provided Illustration (Shows ON TOP on mobile, right on desktop) */}
            <div className="order-1 lg:order-2 lg:col-span-6 flex items-center justify-center mb-4 lg:mb-0 reveal-right">
              <div className="w-full max-w-lg p-3 sm:p-6 rounded-none flex items-center justify-center">
                <img
                  src="/images/connecting-impact.gif"
                  alt="Connecting Web Design With Social Media Impact"
                  className="w-full h-auto max-h-[260px] sm:max-h-[380px] object-contain mx-auto rounded-none"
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
