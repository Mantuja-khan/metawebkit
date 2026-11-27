import { useState, useEffect } from "react";

export function SplashLoader() {
  const [stage, setStage] = useState<"animating" | "fading" | "done">("animating");

  useEffect(() => {
    // Stage 1: Content flies in from different angles and centers
    const fadeTimer = setTimeout(() => {
      setStage("fading");
    }, 2200);

    // Stage 2: Completely remove loader after fade-out transition
    const doneTimer = setTimeout(() => {
      setStage("done");
    }, 2900);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (stage === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#FFF4F4] transition-opacity duration-700 ease-in-out ${
        stage === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ willChange: "opacity" }}
      aria-hidden={stage === "fading"}
    >
      {/* Decorative ambient glow */}
      <div className="absolute w-72 h-72 rounded-full bg-[#A6C8E2]/30 blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
        {/* Animated Title: Meta Web Kit flying in from different directions */}
        <div className="flex items-center justify-center space-x-2 sm:space-x-3.5 text-3xl sm:text-5xl md:text-6xl font-black font-heading tracking-tight select-none">
          {/* META: flies in from top-left */}
          <span className="inline-block text-[#464B71] splash-fly-left">
            META
          </span>

          {/* WEB: drops in from top */}
          <span className="inline-block text-[#619DC6] splash-fly-top">
            WEB
          </span>

          {/* KIT: flies in from bottom-right */}
          <span className="inline-block text-[#464B71] splash-fly-right">
            KIT
          </span>
        </div>

        {/* Subtitle: The Marketing Agency */}
        <div className="mt-3 sm:mt-4 splash-subtitle">
          <p className="text-xs sm:text-sm md:text-base font-semibold tracking-[0.3em] uppercase text-slate-700 font-sans">
            The Marketing Agency
          </p>
        </div>
      </div>
    </div>
  );
}
