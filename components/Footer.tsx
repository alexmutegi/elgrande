import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-16 sm:mt-24 md:mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-14 md:py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
        <div>
          <h3 className="font-bold text-xl mb-4">El Grande</h3>
          <p className="text-sm text-gray-400 mb-3">
            Global beverage manufacturer headquartered in Mombasa, Kenya.
          </p>
          <a
            href="https://wa.me/254768845834"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#25D366] hover:underline"
          >
            WhatsApp: +254 768 845 834
          </a>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Quick links</h4>
          <ul className="text-sm text-gray-400 space-y-2">
            <li>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/brands" className="hover:text-white">
                Brands
              </Link>
            </li>
            <li>
              <Link href="/manufacturing" className="hover:text-white">
                Manufacturing
              </Link>
            </li>
            <li>
              <Link href="/distribution" className="hover:text-white">
                Distribution
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Markets</h4>
          <ul className="text-sm text-gray-400 space-y-2">
            <li>Africa</li>
            <li>Middle East</li>
            <li>Europe</li>
            <li>Asia</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Compliance</h4>
          <p className="text-sm text-gray-400">
            KEBS • ISO • HACCP • Export Certified
          </p>
        </div>
      </div>
    </footer>
  );
}
