import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, X } from "lucide-react";
import logo from "@/assets/cov-logo.svg";
import { PDF_URL } from "@/data/budget";
import type { Question } from "@/data/budget";
import { QuestionPanel } from "@/components/QuestionSidebar";

// Inline nav links carry the Menu button's hover treatment (Karl, Dec 15):
// rounded pill, bg-page fill, navy text on hover.
const navClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex cursor-pointer items-center rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
    isActive ? "text-covblue hover:bg-page" : "text-slate-500 hover:bg-page hover:text-navy"
  }`;

const drawerLinkClass = ({ isActive }: { isActive: boolean }) =>
  `block w-full cursor-pointer rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
    isActive ? "bg-accent text-navy" : "text-slate-500 hover:bg-page hover:text-navy"
  }`;

// Mobile menu (Karl, Dec 15): below lg the question sidebar collapses into a
// "Menu" panel opened from the header's right-hand corner, and below xl
// (Karl, Dec 15 evening: consolidate at the 1024 breakpoint) the inline nav
// links fold into the same panel. The header is sticky so the Menu button
// stays reachable while scrolling. The slide-over reuses the chat drawer's
// pattern.
// Karl, Dec 15 late: "Data sources" is gone from the nav everywhere, the
// drawer shows the question navigation on every page (off-home picks jump to
// the question on the home page), every drawer link closes the panel, and the
// item order is Home, Charts, Budget report, About in both navs.
export default function SiteHeader({
  query,
  onQueryChange,
}: {
  query: string;
  onQueryChange: (q: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const goToQuestion = (q: Question) => {
    closeMenu();
    if (isHome) {
      requestAnimationFrame(() =>
        document
          .getElementById(q.id)
          ?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    } else {
      // Off home: land on the home page at that question (Home scrolls to the
      // URL hash after mount).
      navigate("/#" + q.id);
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6">
        <Link to="/" className="flex items-center gap-3 sm:gap-4">
          <img src={logo} alt="City of Vancouver" className="h-8 w-auto sm:h-10" />
          <div className="h-8 w-px shrink-0 bg-slate-200 sm:h-10" />
          <div className="text-sm font-bold leading-tight text-covgreen-text sm:text-lg">
            2027 Budget Explorer
          </div>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <nav className="-mx-3 hidden items-center gap-0.5 xl:flex">
            <NavLink to="/" end className={navClass}>
              Home
            </NavLink>
            <NavLink to="/charts" className={navClass}>
              Charts
            </NavLink>
            <a
              href={PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-slate-500 transition-colors hover:bg-page hover:text-navy"
            >
              Budget report
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <NavLink to="/about" className={navClass}>
              About
            </NavLink>
          </nav>
          <button
            type="button"
            ref={triggerRef}
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="cursor-pointer rounded-lg px-3 py-2 text-sm font-semibold text-navy transition-colors hover:bg-page xl:hidden"
          >
            Menu
          </button>
        </div>
      </div>

      <div
        aria-hidden={!open}
        inert={!open}
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-navy/30 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-[420px] flex-col border-l border-slate-200 bg-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <span className="text-sm font-bold text-navy">Menu</span>
          <button
            type="button"
            ref={closeButtonRef}
            onClick={closeMenu}
            aria-label="Close menu"
            className="inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-navy transition-colors hover:bg-page"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <nav className="mb-4 space-y-1 border-b border-slate-100 pb-3 xl:hidden">
            <NavLink to="/" end onClick={closeMenu} className={drawerLinkClass}>
              Home
            </NavLink>
            <NavLink to="/charts" onClick={closeMenu} className={drawerLinkClass}>
              Charts
            </NavLink>
            <a
              href={PDF_URL}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="block w-full cursor-pointer rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-slate-500 transition-colors hover:bg-page hover:text-navy"
            >
              Budget report <ArrowUpRight className="inline h-4 w-4" />
            </a>
            <NavLink to="/about" onClick={closeMenu} className={drawerLinkClass}>
              About
            </NavLink>
          </nav>
          <QuestionPanel active="" onSelect={goToQuestion} query={query} onQueryChange={onQueryChange} />
        </div>
      </aside>
    </header>
  );
}
