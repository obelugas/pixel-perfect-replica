// Stars next to the product name, from the real reviews in @/data/reviews.
// Products without reviews show nothing: no invented social proof.
import type { ReactElement } from "react";
import { reviewsFor } from "@/data/reviews";
export function ProductStars({ handle }: { readonly handle: string }): ReactElement | null {
  const reviews = reviewsFor(handle);
  if (reviews.length === 0) {
    return null;
  }
  const average = reviews.reduce((sum, review) => sum + review.stars, 0) / reviews.length;
  const filled = Math.round(average);
  return (
    <span className="product-stars">
      <span className="review-stars" aria-label={`Avaliação ${average.toFixed(1)} de 5`}>
        {"★".repeat(filled)}
        {"☆".repeat(5 - filled)}
      </span>
      <span>
        {reviews.length} {reviews.length === 1 ? "avaliação" : "avaliações"}
      </span>
    </span>
  );
}
