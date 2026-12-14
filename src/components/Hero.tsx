import { questions } from "@/data/budget";
import skyline from "@/assets/vancouver-skyline.jpg";

// Matches Figma frame 17-1813: headline first with the highlighted badge at
// full headline size, tagline below, content in a centered max-w-6xl column.
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <img
        src={skyline}
        alt="Vancouver skyline and False Creek"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/30"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="text-5xl font-extrabold tracking-tight sm:text-6xl">
            Vancouver's
          </span>
          <span className="bg-white px-6 py-3 text-4xl font-extrabold tracking-tight text-navy sm:text-6xl">
            2027 Budget
          </span>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-100">
          Plain-language answers to {questions.length} questions about the City
          of Vancouver's Proposed 2027 Budget. Every number is cited to a page
          of the 363-page budget document.
        </p>
      </div>
    </section>
  );
}
