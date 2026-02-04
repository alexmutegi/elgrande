import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = {
  title: "Contact | Get in Touch",
  description:
    "Contact El Grande for sales, distribution, export partnerships, manufacturing, and careers.",
};

const enquiryBlocks = [
  {
    title: "Business Enquiries",
    description: "Sales, distribution, and export partnerships",
    email: "info@elgrande.com",
  },
  {
    title: "Manufacturing & Compliance Enquiries",
    description: "Quality assurance, certifications, and production",
    email: "compliance@elgrande.com",
  },
  {
    title: "Careers",
    description: "Join a growing global beverage enterprise",
    email: "careers@elgrande.com",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in Touch"
        subtitle="We welcome enquiries from distributors, retailers, hospitality groups, and international trade partners."
      />
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20 space-y-16">
        <Section title="Head Office" className="py-0">
          <div className="p-6 rounded-lg border border-gray-200 bg-gray-50 max-w-md space-y-3">
            <p className="font-semibold text-primary">El Grande Beverage Company</p>
            <p className="text-gray-600">Mombasa, Kenya</p>
            <a
              href="https://wa.me/254768845834"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-2 px-4 py-2 bg-[#25D366] text-white rounded-full font-medium hover:opacity-90"
            >
              WhatsApp: +254 768 845 834
            </a>
          </div>
        </Section>

        <Section title="Enquiry Types" className="py-0">
          <div className="grid md:grid-cols-3 gap-6">
            {enquiryBlocks.map(({ title, description, email }) => (
              <div
                key={title}
                className="p-6 rounded-lg border border-gray-200 bg-white"
              >
                <h3 className="text-lg font-semibold text-primary">{title}</h3>
                <p className="mt-2 text-gray-600 text-sm">{description}</p>
                <a
                  href={`mailto:${email}`}
                  className="mt-4 inline-block text-accent font-medium hover:underline"
                >
                  {email}
                </a>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
