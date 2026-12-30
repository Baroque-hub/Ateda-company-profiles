import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { showcaseSlides } from "../data/companyData";

export default function ShowcaseSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = showcaseSlides.length;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex(i => (i + 1) % total), 4500);
    return () => clearInterval(timer);
  }, [paused, total]);

  const prev = () => setIndex(i => (i - 1 + total) % total);
  const next = () => setIndex(i => (i + 1) % total);

  return (
    <div
      className="relative overflow-hidden rounded-2xl bg-slate-900 shadow-lg ring-1 ring-slate-200"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {showcaseSlides.map(slide => (
          <div key={slide.title} className="relative h-[340px] w-full shrink-0 md:h-[440px]">
            <img src={slide.image.startsWith("/") ? slide.image.slice(1) : slide.image} alt={slide.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
              <span className="inline-block rounded-full bg-hijau px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                {slide.tag}
              </span>
              <h3 className="mt-3 text-2xl font-bold md:text-3xl">{slide.title}</h3>
              <p className="mt-2 max-w-2xl text-sm text-slate-200 md:text-base">{slide.desc}</p>
              <Link to={slide.to} className="btn mt-4">{slide.cta}</Link>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={prev}
        aria-label="Slide sebelumnya"
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 px-3 py-2 font-bold text-slate-900 shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-white active:scale-95"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Slide berikutnya"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/85 px-3 py-2 font-bold text-slate-900 shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-white active:scale-95"
      >
        ›
      </button>

      <div className="absolute bottom-4 right-6 flex gap-2">
        {showcaseSlides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-label={`Pilih slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 rounded-full transition-all duration-300 ${i === index ? "w-7 bg-white" : "w-2.5 bg-white/50 hover:bg-white/80"}`}
          />
        ))}
      </div>
    </div>
  );
}
