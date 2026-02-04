type PageHeroProps = {
  title: string;
  subtitle?: string;
};

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <div className="bg-gray-50 border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-14 md:py-16 lg:py-20">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-headline break-words">{title}</h1>
        {subtitle && (
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 max-w-3xl break-words">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
