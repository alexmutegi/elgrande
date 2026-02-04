type PageHeroProps = {
  title: string;
  subtitle?: string;
};

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <div className="bg-gray-50 border-b">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20">
        <h1 className="text-3xl md:text-4xl font-bold text-headline">{title}</h1>
        {subtitle && (
          <p className="mt-4 text-lg text-gray-600 max-w-3xl">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
