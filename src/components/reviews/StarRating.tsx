import { MaterialIcon } from "@/components/ui";
import { normalizeRating, renderStarIcons } from "@/lib/reviews";
import { cn } from "@/utils/cn";

type StarRatingProps = {
  rating: number;
  className?: string;
  starClassName?: string;
};

export function StarRating({ rating, className, starClassName }: StarRatingProps) {
  const normalizedRating = normalizeRating(rating);
  const stars = renderStarIcons(normalizedRating);

  return (
    <div
      className={cn("mb-4 flex items-center space-x-1", className)}
      aria-label={`${normalizedRating} out of 5 stars`}
    >
      {stars.map((filled, index) => (
        <MaterialIcon
          key={`star-${index}`}
          name="star"
          filled={filled}
          className={cn("text-tertiary", starClassName)}
        />
      ))}
    </div>
  );
}
