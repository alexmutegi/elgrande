import Section from "@/components/Section";
import HighlightCard from "@/components/HighlightCard";

export default function HomePage() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-6 sm:pt-8 pb-12 sm:pb-16 md:pt-12 md:pb-24">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black max-w-4xl break-words">
          El Grande — World-Class Beverages Crafted in Africa
        </h1>
        <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-black max-w-3xl leading-relaxed break-words">
          El Grande is a premium beverage manufacturing company producing
          high-quality alcoholic and non-alcoholic drinks for local, regional,
          and international markets. Headquartered in Mombasa, Kenya, we
          combine world-class manufacturing standards with Africa&apos;s rich
          heritage to deliver beverages trusted across continents.
        </p>
      </section>

      <Section
        title="Key Highlights"
        className="bg-gray-50"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <HighlightCard title="State-of-the-art production facilities">
            Modern manufacturing and bottling infrastructure built for scale and
            quality.
          </HighlightCard>
          <HighlightCard title="Global quality and safety certifications">
            KEBS, HACCP, ISO-aligned processes and export-ready documentation.
          </HighlightCard>
          <HighlightCard title="Strong regional and international distribution networks">
            Reliable reach across East Africa, the continent, and beyond.
          </HighlightCard>
          <HighlightCard title="Commitment to sustainability and responsible production">
            Responsible use of resources and ethical operations at every stage.
          </HighlightCard>
        </div>
      </Section>

      <Section title="Value Proposition">
        <p className="text-base sm:text-lg text-white max-w-3xl break-words">
          From sourcing to bottling, El Grande operates with precision,
          consistency, and scale — delivering beverages that meet the
          expectations of distributors, hospitality brands, retailers, and
          international trade partners.
        </p>
      </Section>
    </>
  );
}
