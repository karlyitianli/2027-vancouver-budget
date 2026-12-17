import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ChatPanel from "@/components/ChatPanel";
import { About, Charts, Home } from "@/pages";

export default function App() {
  // One shared question-search query (Karl, Dec 16): the card-level search
  // below lg and the sidebar/drawer searches all show the same query, so it
  // survives resizing across the 1024px breakpoint instead of leaving an
  // empty sidebar over a "no questions match" content column.
  const [query, setQuery] = useState("");
  return (
    <div className="flex min-h-screen flex-col bg-page">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-navy focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <SiteHeader query={query} onQueryChange={setQuery} />
      <main id="main" className="flex-1">
        <Routes>
          <Route path="/" element={<Home query={query} onQueryChange={setQuery} />} />
          <Route path="/charts" element={<Charts />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Home query={query} onQueryChange={setQuery} />} />
        </Routes>
      </main>
      <SiteFooter />
      <ChatPanel />
    </div>
  );
}
