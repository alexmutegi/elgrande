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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-14 md:py-20 space-y-10 sm:space-y-16">
        <Section title="Head Office" className="py-0">
          <div className="p-4 sm:p-6 rounded-lg border border-gray-200 bg-gray-50 max-w-md space-y-3">
            <p className="font-semibold text-primary">El Grande Beverage Company</p>
            <p className="text-gray-600">Mombasa, Kenya</p>
            <a
              href="https://wa.me/254768845834"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-2 px-4 py-2.5 bg-[#25D366] text-white rounded-full font-medium hover:opacity-90 text-sm sm:text-base min-h-[44px] items-center"
            >
              WhatsApp: +254 768 845 834
            </a>
          </div>
        </Section>

        <Section title="Enquiry Types" className="py-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {enquiryBlocks.map(({ title, description, email }) => (
              <div
                key={title}
                className="p-4 sm:p-6 rounded-lg border border-gray-200 bg-white min-w-0"
              >
                <h3 className="text-base sm:text-lg font-semibold text-primary break-words">{title}</h3>
                <p className="mt-2 text-gray-600 text-sm break-words">{description}</p>
                <a
                  href={`mailto:${email}`}
                  className="mt-4 inline-block text-accent font-medium hover:underline text-sm sm:text-base break-all"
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
