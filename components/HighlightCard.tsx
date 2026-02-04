type HighlightCardProps = {
  title: string;
  children: React.ReactNode;
  number?: number;
};

export default function HighlightCard({
  title,
  children,
  number,
}: HighlightCardProps) {
  return (
    <div className="p-4 sm:p-5 md:p-6 rounded-lg border border-gray-200 bg-white min-w-0">
      {number != null && (
        <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-accent/20 text-accent font-bold text-base sm:text-lg mb-3 sm:mb-4">
          {number}
        </span>
      )}
      <h3 className="text-base sm:text-lg font-semibold text-primary mb-1.5 sm:mb-2 break-words">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed break-words">{children}</p>
    </div>
  );
}
