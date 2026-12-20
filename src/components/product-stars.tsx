// Stars next to the product name, from the real reviews in @/data/reviews
// or, when a product has none collected yet, from the aggregate rating of
// its real Shopee listing. Products with neither show nothing: no invented
// social proof.
import type { ReactElement } from "react";
import { ratingFor } from "@/data/reviews";
export function ProductStars({ handle }: { readonly handle: string }): ReactElement | null {
  const rating = ratingFor(handle);
  if (rating === null) {
    return null;
  }
  const filled = Math.round(rating.average);
  return (
    <span className="product-stars">
      <span className="review-stars" aria-label={`Avaliação ${rating.average.toFixed(1)} de 5`}>
        {"★".repeat(filled)}
        {"☆".repeat(5 - filled)}
      </span>
      {rating.count !== null ? (
        <span>
          {rating.count.toLocaleString("pt-BR")}{" "}
          {rating.count === 1 ? "avaliação" : "avaliações"}
        </span>
      ) : (
        <span>{rating.average.toFixed(1).replace(".", ",")}</span>
      )}
    </span>
  );
}
