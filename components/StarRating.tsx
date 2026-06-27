import { Star } from "lucide-react";

type StarRatingProps = {
  rating: number;
  size?: "sm" | "md" | "lg";
  showNumber?: boolean;
};

export default function StarRating({ rating, size = "md", showNumber = true }: StarRatingProps) {
  const starSize = size === "sm" ? "w-3 h-3" : size === "lg" ? "w-5 h-5" : "w-4 h-4";
  const textSize = size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm";

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${starSize} ${
              star <= Math.round(rating)
                ? "fill-yellow-400 text-yellow-400"
                : star - 0.5 <= rating
                ? "fill-yellow-400/50 text-yellow-400"
                : "fill-zinc-700 text-zinc-700"
            }`}
          />
        ))}
      </div>
      {showNumber && (
        <span className={`${textSize} font-semibold text-zinc-300`}>
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
