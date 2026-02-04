"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/brands", label: "Brands" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/distribution", label: "Distribution" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 w-full z-50 bg-green-600 border-b border-green-700">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-white">
          EL GRANDE
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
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
      </div>
    </header>
  );
}
