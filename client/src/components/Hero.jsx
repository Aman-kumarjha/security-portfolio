import { useEffect, useRef, useState } from "react";
import hero1 from "../assets/hero1.jpg";
import hero2 from "../assets/hero2.jpg";
import hero3 from "../assets/hero3.jpg";
import hero4 from "../assets/hero4.jpg";
import hero5 from "../assets/hero5.jpg";

const AUTO_MS = 5000; // 5 seconds
const TRANSITION_CLASS = "transition-opacity duration-[800ms] ease-in-out";

const slides = [
  { image: hero1, headline: "Trusted Security, Reliable Protection" },
  { image: hero2, headline: "Delivering Excellence in Security & Manpower Solutions" },
  { image: hero3, headline: "Empowering Safety Through Technology and Training" },
  { image: hero4, headline: "24/7 Vigilance, 100% Commitment" },
  { image: hero5, headline: "Your Safety, Our Priority — Always" },
];

const Hero = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, AUTO_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused]);

  return (
    <section
      className="relative w-full h-[70vh] md:h-[90vh] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Hero"
    >
      {/* Slides */}
      <div className="absolute inset-0">
        {slides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 ${TRANSITION_CLASS} ${i === index ? "opacity-100" : "opacity-0"}`}
          >
            <img
              src={s.image}
              alt={s.headline}
              className="h-full w-full object-cover"
            />
            {/* Gradient overlay for readability and brand consistency */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b3d64]/80 to-[#1a9bb9]/60" />
          </div>
        ))}
      </div>

      {/* Centered headline */}
      <div className="relative z-10 flex h-full w-full items-center justify-center text-center px-6">
        <h1 className="text-white text-4xl md:text-6xl font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)]">
          {slides[index].headline}
        </h1>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-6 left-0 right-0 z-10 flex items-center justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
              i === index
                ? "bg-[#1a9bb9] scale-110 shadow-[0_0_0_4px_rgba(26,155,185,0.15)]"
                : "bg-white/70 hover:bg-white"
            }`}
          />
        ))}
      </div>

      {/* Subtle top blend into navbar gradient */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#d4f1f8]/30 via-transparent to-transparent" />
    </section>
  );
};

export default Hero;
