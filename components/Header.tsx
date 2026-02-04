"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/brands", label: "Brands" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/distribution", label: "Distribution" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-0 w-full z-50 bg-green-600 border-b border-green-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-3 sm:py-4 flex justify-between items-center">
        <Link
          href="/"
          className="text-xl sm:text-2xl font-bold text-white shrink-0"
        >
          EL GRANDE
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={
                pathname === href
                  ? "text-yellow-200 font-semibold"
                  : "text-white/90 hover:text-white"
              }
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="px-4 py-2.5 bg-white text-green-600 rounded-full hover:bg-white/90 font-medium shrink-0"
          >
            Contact
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          className="md:hidden p-2 rounded-lg text-white hover:bg-green-700 aria-expanded:bg-green-700"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile nav overlay */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-green-600 border-b border-green-700 shadow-lg">
          <nav className="flex flex-col px-4 py-4 gap-1 max-h-[calc(100vh-4rem)] overflow-y-auto">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={
                  pathname === href
                    ? "py-3 px-4 rounded-lg text-yellow-200 font-semibold bg-green-700"
                    : "py-3 px-4 rounded-lg text-white/90 hover:bg-green-700 hover:text-white"
                }
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 py-3 px-4 rounded-lg bg-white text-green-600 font-semibold text-center"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
