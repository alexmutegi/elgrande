import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = {
  title: "Distribution | Market Reach",
  description:
    "El Grande products are distributed across Kenya, East Africa, regional African markets, and international export destinations.",
};

const markets = [
  "Kenya and East Africa",
  "Regional African markets",
  "International export destinations",
];

const channels = [
  "Wholesale & retail distributors",
  "Hospitality (Hotels, Restaurants, Cafés)",
  "Institutional and corporate supply",
  "International trade partners",
];

export default function DistributionPage() {
  return (
    <>
      <PageHero
        title="Market Reach"
        subtitle="El Grande products are distributed across Kenya, East Africa, regional African markets, and international export destinations."
      />
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20 space-y-16">
        <Section title="Distribution Channels" className="py-0">
          <ul className="grid sm:grid-cols-2 gap-3 list-disc list-inside text-gray-600">
            {channels.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>

        <Section title="Markets We Serve" className="py-0 bg-gray-50 -mx-6 md:-mx-8 px-6 md:px-8 py-12">
          <ul className="space-y-2 text-gray-600">
            {markets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>

        <Section title="Logistics & Reliability" className="py-0">
          <p className="text-lg text-gray-600 max-w-3xl">
            With strong logistics partnerships and strategic coastal access via
            Mombasa, El Grande ensures consistent supply, timely deliveries, and
            dependable fulfillment for all partners.
          </p>
        </Section>

        <Section title="Become a Distributor" className="bg-accent/10">
          <p className="text-lg text-gray-700 max-w-2xl mb-8">
            We work with established distributors and trade partners seeking
            reliable, high-quality beverage supply at scale.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary/90"
          >
            Get in Touch
          </Link>
        </Section>
      </div>
    </>
  );
}
