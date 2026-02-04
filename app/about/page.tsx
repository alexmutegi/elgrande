import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = {
  title: "About El Grande | Who We Are",
  description:
    "El Grande is an integrated beverage company focused on manufacturing excellence, brand integrity, and global market reach.",
};

const values = [
  {
    title: "Quality First",
    tagline: "No compromise on standards",
  },
  {
    title: "Integrity",
    tagline: "Transparent and ethical operations",
  },
  {
    title: "Innovation",
    tagline: "Continuous improvement in products and processes",
  },
  {
    title: "Sustainability",
    tagline: "Responsible use of resources",
  },
  {
    title: "Partnership",
    tagline: "Long-term relationships over short-term gains",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About El Grande"
        subtitle="Who We Are"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-14 md:py-20">
        <p className="text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed break-words">
          El Grande is an integrated beverage company focused on manufacturing
          excellence, brand integrity, and global market reach. Our operations
          are designed to meet international standards while remaining deeply
          rooted in African innovation and craftsmanship.
        </p>

        <div className="mt-10 sm:mt-14 md:mt-16 space-y-8 sm:space-y-12">
          <div className="border-l-4 border-accent pl-4 sm:pl-6 py-2">
            <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-accent mb-1">
              Our Mission
            </h2>
            <p className="text-base sm:text-lg md:text-xl font-medium text-primary break-words">
              To produce world-class beverages that consistently meet global
              quality, safety, and sustainability standards while creating
              long-term value for partners, consumers, and communities.
            </p>
          </div>

          <div className="border-l-4 border-accent pl-4 sm:pl-6 py-2">
            <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-accent mb-1">
              Our Vision
            </h2>
            <p className="text-base sm:text-lg md:text-xl font-medium text-primary break-words">
              To be Africa&apos;s most respected beverage manufacturer and a
              trusted supplier to international markets.
            </p>
          </div>
        </div>
      </div>

      <Section title="Our Values" className="bg-gray-50">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {values.map(({ title, tagline }) => (
            <div
              key={title}
              className="p-4 sm:p-6 rounded-lg border border-gray-200 bg-white"
            >
              <h3 className="text-base sm:text-lg font-semibold text-primary">{title}</h3>
              <p className="mt-1 text-gray-600">{tagline}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
