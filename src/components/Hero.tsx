import skyline from "@/assets/vancouver-skyline.jpg";

import { questions } from "@/data/budget";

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
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <p className="max-w-xl text-sm leading-relaxed text-sky-100">
          Plain-language answers to {questions.length} questions about the
          City of Vancouver's Proposed 2027 Budget. Every number is cited to
          a page of the 363-page budget document.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <span className="text-5xl font-extrabold tracking-tight sm:text-6xl">
            Vancouver's
          </span>
          <span className="bg-white px-4 py-2 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            2027 Budget
          </span>
        </div>
      </div>
    </section>
  );
}
