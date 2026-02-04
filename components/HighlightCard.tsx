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
    <div className="p-6 rounded-lg border border-gray-200 bg-white">
      {number != null && (
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent/20 text-accent font-bold text-lg mb-4">
          {number}
        </span>
      )}
      <h3 className="text-lg font-semibold text-primary mb-2">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{children}</p>
    </div>
  );
}
