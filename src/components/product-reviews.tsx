import { useState } from "react";
import type { ReactElement } from "react";
import type { ProductReview } from "@/data/reviews";
import { reviewsFor } from "@/data/reviews";

function formatReviewDate(date: string): string {
  const parts = date.split("-");
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (parts.length !== 3 || Number.isNaN(year) || Number.isNaN(month) || Number.isNaN(day)) {
    return date;
  }
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

// A review photo that fails to load (for example, before the file is uploaded)
// hides itself instead of showing a broken image; the review text stays.
function ReviewPhoto({
  src,
  alt,
}: {
  readonly src: string;
  readonly alt: string;
}): ReactElement | null {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return null;
  }
  return (
    <img
      className="review-photo"
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => {
        setFailed(true);
      }}
    />
  );
}

function ReviewCard({ review }: { readonly review: ProductReview }): ReactElement {
  return (
    <article className="review-card">
      <div className="review-head">
        <b>{review.reviewer}</b>
        <span className="review-stars" aria-label={`Avaliação ${review.stars} de 5`}>
          {"★".repeat(review.stars)}
          {"☆".repeat(5 - review.stars)}
        </span>
      </div>
      <p className="review-meta">
        {formatReviewDate(review.date)}
        {review.variant === undefined ? "" : ` · ${review.variant}`}
      </p>
      <p className="review-text">{review.text}</p>
      {review.photos.length > 0 && (
        <div className="review-photos">
          {review.photos.map((photo) => (
            <ReviewPhoto key={photo} src={photo} alt={`Foto da avaliação de ${review.reviewer}`} />
          ))}
        </div>
      )}
    </article>
  );
}

export function ProductReviews({ handle }: { readonly handle: string }): ReactElement | null {
  const reviews = reviewsFor(handle);
  if (reviews.length === 0) {
    return null;
  }
  return (
    <section className="section container-store reviews-section">
      <div className="section-heading">
        <h2>Avaliações de clientes</h2>
      </div>
      <div className="reviews-list">
        {reviews.map((review) => (
          <ReviewCard key={`${review.reviewer}-${review.date}`} review={review} />
        ))}
      </div>
    </section>
  );
}
