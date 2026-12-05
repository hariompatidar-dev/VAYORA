import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import "./PhotoGallery.css";

export default function PhotoGallery({
  images,
  label = "Photo gallery",
  className = "",
  variant = "triptych",
}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const activeImage = activeIndex === null ? null : images[activeIndex];

  const move = (direction) =>
    setActiveIndex(
      (index) => (index + direction + images.length) % images.length,
    );

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex]);

  if (!images?.length) return null;

  return (
    <>
      <div
        className={`photo-gallery ${variant === "grid" ? "photo-gallery--grid" : ""} ${className}`.trim()}
        aria-label={label}
      >
        {(variant === "grid" ? images : images.slice(0, 3)).map(
          (image, index) => (
            <button
              className={`photo-gallery__item photo-gallery__item--${index + 1}`}
              type="button"
              key={`${image.src}-${index}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Open photo ${index + 1} of ${images.length}: ${image.alt}`}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
              {index === 2 && images.length > 3 && (
                <span className="photo-gallery__more">
                  +{images.length - 3} photos
                </span>
              )}
            </button>
          ),
        )}
      </div>
      <AnimatePresence>
        {activeImage && (
          <motion.div
            className="photo-lightbox"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setActiveIndex(null);
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="photo-lightbox__dialog"
              role="dialog"
              aria-modal="true"
              aria-label={label}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              <button
                className="photo-lightbox__close"
                type="button"
                aria-label="Close photo viewer"
                onClick={() => setActiveIndex(null)}
              >
                <X size={21} />
              </button>
              {images.length > 1 && (
                <button
                  className="photo-lightbox__arrow photo-lightbox__arrow--left"
                  type="button"
                  aria-label="Previous photo"
                  onClick={() => move(-1)}
                >
                  <ChevronLeft size={25} />
                </button>
              )}
              <img src={activeImage.src} alt={activeImage.alt} />
              {images.length > 1 && (
                <button
                  className="photo-lightbox__arrow photo-lightbox__arrow--right"
                  type="button"
                  aria-label="Next photo"
                  onClick={() => move(1)}
                >
                  <ChevronRight size={25} />
                </button>
              )}
              <p className="photo-lightbox__caption">
                {activeImage.alt}
                <span>
                  {activeIndex + 1} / {images.length}
                </span>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
