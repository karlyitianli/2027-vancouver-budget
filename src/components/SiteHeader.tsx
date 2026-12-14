import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import logo from "@/assets/cov-logo.svg";
import { PDF_URL } from "@/data/budget";

const navClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-semibold ${
    isActive ? "text-covblue" : "text-slate-500 hover:text-navy"
  }`;

export default function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-4">
          <img src={logo} alt="City of Vancouver" className="h-10 w-auto" />
          <div className="hidden h-10 w-px bg-slate-200 sm:block" />
          <div className="hidden sm:block">
            <div className="text-lg font-bold leading-tight text-covgreen">
              2027 Vancouver Budget
            </div>
            <div className="text-xs text-slate-500">Budget Explorer</div>
          </div>
        </Link>
        <nav className="flex items-center gap-5">
          <NavLink to="/" end className={navClass}>
            Questions
          </NavLink>
          <NavLink to="/charts" className={navClass}>
            Charts
          </NavLink>
          <NavLink to="/data-sources" className={navClass}>
            Data sources
          </NavLink>
          <a
            href={PDF_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-navy"
          >
            Budget report
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
