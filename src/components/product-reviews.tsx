import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactElement } from "react";
import type { ProductReview } from "@/data/reviews";
import { reviewsFor } from "@/data/reviews";

type LightboxPhoto = {
  readonly src: string;
  readonly alt: string;
  readonly reviewer: string;
};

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
  onOpen,
}: {
  readonly src: string;
  readonly alt: string;
  readonly onOpen: () => void;
}): ReactElement | null {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return null;
  }
  return (
    <button
      type="button"
      className="review-photo-btn"
      onClick={onOpen}
      aria-label={`Ampliar ${alt}`}
    >
      <img
        className="review-photo"
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => {
          setFailed(true);
        }}
      />
    </button>
  );
}

// Full-screen viewer for a review photo: Escape or the backdrop closes it,
// arrow keys (or the side buttons) move between the photos of the product.
function ReviewLightbox({
  photos,
  index,
  onClose,
  onNavigate,
}: {
  readonly photos: ReadonlyArray<LightboxPhoto>;
  readonly index: number;
  readonly onClose: () => void;
  readonly onNavigate: (direction: number) => void;
}): ReactElement | null {
  const photo = photos[index];
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        onNavigate(1);
      } else if (event.key === "ArrowLeft") {
        onNavigate(-1);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, onNavigate]);
  if (photo === undefined) {
    return null;
  }
  const hasMultiple = photos.length > 1;
  return (
    <div
      className="review-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Foto da avaliação de ${photo.reviewer}`}
    >
      <button
        type="button"
        className="review-lightbox-backdrop"
        onClick={onClose}
        aria-label="Fechar visualização"
      />
      <button
        type="button"
        className="review-lightbox-close"
        onClick={onClose}
        aria-label="Fechar"
        autoFocus
      >
        ×
      </button>
      {hasMultiple && (
        <button
          type="button"
          className="review-lightbox-prev"
          onClick={() => {
            onNavigate(-1);
          }}
          aria-label="Foto anterior"
        >
          ‹
        </button>
      )}
      <figure className="review-lightbox-figure">
        <img src={photo.src} alt={photo.alt} />
        <figcaption>
          Foto de {photo.reviewer}
          {hasMultiple ? ` · ${index + 1} de ${photos.length}` : ""}
        </figcaption>
      </figure>
      {hasMultiple && (
        <button
          type="button"
          className="review-lightbox-next"
          onClick={() => {
            onNavigate(1);
          }}
          aria-label="Próxima foto"
        >
          ›
        </button>
      )}
    </div>
  );
}

function ReviewCard({
  review,
  onOpenPhoto,
}: {
  readonly review: ProductReview;
  readonly onOpenPhoto: (src: string) => void;
}): ReactElement {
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
            <ReviewPhoto
              key={photo}
              src={photo}
              alt={`Foto da avaliação de ${review.reviewer}`}
              onOpen={() => {
                onOpenPhoto(photo);
              }}
            />
          ))}
        </div>
      )}
    </article>
  );
}

export function ProductReviews({ handle }: { readonly handle: string }): ReactElement | null {
  const reviews = reviewsFor(handle);
  const photos = useMemo<ReadonlyArray<LightboxPhoto>>(
    () =>
      reviews.flatMap((review) =>
        review.photos.map((src) => ({
          src,
          alt: `Foto da avaliação de ${review.reviewer}`,
          reviewer: review.reviewer,
        })),
      ),
    [reviews],
  );
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeLightbox = useCallback((): void => {
    setOpenIndex(null);
  }, []);
  const navigateLightbox = useCallback(
    (direction: number): void => {
      setOpenIndex((current) => {
        if (current === null || photos.length === 0) {
          return null;
        }
        return (current + direction + photos.length) % photos.length;
      });
    },
    [photos.length],
  );
  const openPhoto = useCallback(
    (src: string): void => {
      const found = photos.findIndex((photo) => photo.src === src);
      if (found >= 0) {
        setOpenIndex(found);
      }
    },
    [photos],
  );
  if (reviews.length === 0) {
    return null;
  }
  return (
    <section id="avaliacoes" className="section container-store reviews-section">
      <div className="section-heading">
        <h2>Avaliações de clientes</h2>
      </div>
      <div className="reviews-list">
        {reviews.map((review) => (
          <ReviewCard
            key={`${review.reviewer}-${review.date}`}
            review={review}
            onOpenPhoto={openPhoto}
          />
        ))}
      </div>
      {openIndex !== null && (
        <ReviewLightbox
          photos={photos}
          index={openIndex}
          onClose={closeLightbox}
          onNavigate={navigateLightbox}
        />
      )}
    </section>
  );
}
