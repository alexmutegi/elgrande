import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = {
  title: "Manufacturing | World-Class Production Facilities",
  description:
    "El Grande operates modern manufacturing facilities with advanced bottling, packaging, and quality-control systems.",
};

const qualityBullets = [
  "International food safety standards",
  "Batch traceability and rigorous testing",
  "Continuous quality monitoring across production stages",
];

const certifications = ["KEBS certified", "HACCP compliant", "ISO-aligned processes", "Export-ready documentation and standards"];

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        title="World-Class Production Facilities"
        subtitle="El Grande operates modern manufacturing facilities equipped with advanced bottling, packaging, and quality-control systems designed to meet high-volume production demands."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-14 md:py-20 space-y-10 sm:space-y-16">
        <Section title="Quality & Safety" className="py-0">
          <ul className="space-y-2 text-gray-600 text-sm sm:text-base">
            {qualityBullets.map((item) => (
              <li key={item} className="flex items-start gap-2 break-words">
                <span className="text-accent mt-1 shrink-0">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Certifications & Compliance" className="py-0 bg-gray-50 -mx-4 sm:-mx-6 md:-mx-8 px-4 sm:px-6 md:px-8 py-8 sm:py-10 md:py-12">
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {certifications.map((item) => (
              <span
                key={item}
                className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white border border-gray-200 text-xs sm:text-sm font-medium text-primary"
              >
                {item}
              </span>
            ))}
          </div>
        </Section>

        <Section title="Capacity & Scalability" className="py-0">
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl break-words">
            Our facilities are designed for scale, enabling us to support both
            high-volume domestic supply and international export requirements
            without compromising quality.
          </p>
        </Section>
      </div>
    </>
  );
}
