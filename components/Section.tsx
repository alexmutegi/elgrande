type SectionProps = {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
};

export default function Section({
  title,
  subtitle,
  children,
  className = "",
}: SectionProps) {
  return (
    <section className={`py-10 sm:py-14 md:py-20 lg:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {(title || subtitle) && (
          <div className="mb-8 sm:mb-10 md:mb-12">
            {title && (
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-primary break-words">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-2 text-base sm:text-lg text-gray-600 max-w-3xl break-words">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
