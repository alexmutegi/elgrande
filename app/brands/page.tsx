import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = {
  title: "Brands | Our Portfolio",
  description:
    "El Grande manages a diversified beverage portfolio for multiple consumer segments and markets.",
};

const nonAlcoholic = [
  "Bottled Water",
  "Carbonated Soft Drinks",
  "Fruit Juices",
  "Energy & Functional Drinks",
];

const alcoholic = [
  "Beers",
  "Wines",
  "Spirits",
  "Ready-to-Drink (RTD) Products",
];

export default function BrandsPage() {
  return (
    <>
      <PageHero
        title="Our Portfolio"
        subtitle="El Grande manages a diversified beverage portfolio designed for multiple consumer segments and markets."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-14 md:py-20 space-y-10 sm:space-y-16">
        <Section title="Non-Alcoholic Beverages" className="py-0">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 list-disc list-inside text-gray-600 text-sm sm:text-base">
            {nonAlcoholic.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-6 text-gray-600">
            These products are developed for retail, hospitality, institutional
            supply, and export markets.
          </p>
        </Section>

        <Section title="Alcoholic Beverages" className="py-0 bg-gray-50 -mx-4 sm:-mx-6 md:-mx-8 px-4 sm:px-6 md:px-8 py-8 sm:py-10 md:py-12">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 list-disc list-inside text-gray-600 text-sm sm:text-base">
            {alcoholic.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-6 text-gray-600">
            All alcoholic products are produced and distributed in compliance
            with local and international regulations.
          </p>
        </Section>

        <Section title="Brand Strategy" className="py-0">
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl break-words">
            Each El Grande brand is positioned with a clear identity, defined
            market segment, and consistent quality standards, enabling strong
            shelf presence and consumer trust across regions.
          </p>
        </Section>
      </div>
    </>
  );
}
