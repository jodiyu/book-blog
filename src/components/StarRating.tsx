import { Star } from "lucide-react";

type StarRatingProps = {
  rating: number | null | undefined;
  className?: string;
};

export default function StarRating({ rating, className = "" }: StarRatingProps) {
  const normalizedRating =
    typeof rating === "number" && rating >= 1 && rating <= 5 ? rating : null;

  if (normalizedRating === null) return null;

  return (
    <div
      className={`group relative inline-flex items-center gap-0.5 ${className}`}
      aria-label={`Rated ${normalizedRating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.max(0, Math.min(1, normalizedRating - index));

        return (
          <span
            key={index}
            className="relative h-4 w-4 cursor-default"
            title={`${normalizedRating} out of 5 stars`}
          >
            <Star
              aria-hidden="true"
              className="absolute inset-0 h-4 w-4 text-amber-400"
              strokeWidth={1.5}
            />
            {fill > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <Star
                  aria-hidden="true"
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                  strokeWidth={1.5}
                />
              </span>
            )}
          </span>
        );
      })}
      <span className="pointer-events-none absolute left-1/2 top-full z-[100] mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-zinc-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
        {normalizedRating.toFixed(normalizedRating % 1 === 0 ? 0 : 1)} / 5
      </span>
    </div>
  );
}
