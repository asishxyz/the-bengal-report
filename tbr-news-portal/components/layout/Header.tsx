"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Search, Moon, Sun, Menu, X, Globe } from "lucide-react";
import BreakingTicker from "./BreakingTicker";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/category/national", label: "National" },
  { href: "/category/international", label: "International" },
  { href: "/category/politics", label: "Politics" },
  { href: "/category/business", label: "Business" },
  { href: "/category/technology", label: "Technology" },
  { href: "/category/sports", label: "Sports" },
  { href: "/category/entertainment", label: "Entertainment" },
  { href: "/category/health", label: "Health" },
  { href: "/category/education", label: "Education" },
  { href: "/opinion", label: "Opinion" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState<"EN" | "BN">("EN");

  useEffect(() => {
    const saved = localStorage.getItem("tbr-theme");
    if (saved === "dark") {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  function toggleDark() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("tbr-theme", next ? "dark" : "light");
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#0B0B0D]/95 backdrop-blur border-b border-gray-100 dark:border-gray-800">
      <BreakingTicker />

      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between h-16">
          <button
            className="md:hidden p-2 -ml-2"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl font-extrabold tracking-tight">
              <span className="text-ink dark:text-white">T</span>
              <span className="text-brand">B</span>
              <span className="text-ink dark:text-white">R</span>
            </span>
            <span className="hidden sm:block text-xs font-medium text-gray-500 border-l border-gray-300 pl-2 leading-tight">
              The Bengal
              <br />
              Report
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {NAV_LINKS.slice(0, 8).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-ink-soft dark:text-gray-300 hover:text-brand transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <Link
              href="/search"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setLang(lang === "EN" ? "BN" : "EN")}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition flex items-center gap-1 text-xs font-semibold"
              aria-label="Switch language"
            >
              <Globe className="w-4 h-4" /> {lang}
            </button>
            <button
              onClick={toggleDark}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-72 bg-white dark:bg-[#0B0B0D] shadow-soft p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xl font-extrabold">TBR</span>
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 px-2 rounded-lg text-base font-medium hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
