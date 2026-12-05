import PageHeader from "../../../components/common/PageHeader.jsx";
import PhotoGallery from "../../../components/common/PhotoGallery.jsx";
import { galleryPhotos } from "../data/gallery.js";
import "../../../components/common/EditorialPages.css";

export default function GalleryPage() {
  return (
    <main className="feature-page gallery-page">
      <PageHeader
        breadcrumbs={[{ label: "Gallery" }]}
        eyebrow="A WORLD, IN LITTLE MOMENTS"
        title="Look a little closer."
        description="A collection of places and moments from journeys made at a human pace. Open any image for a closer look."
      />
      <section className="feature-section">
        <div className="feature-section-inner">
          <div className="gallery-page-intro">
            <p className="feature-kicker">FIELD NOTES IN PHOTOGRAPHS</p>
            <span>
              {galleryPhotos.length} images · Select a frame to explore
            </span>
          </div>
          <PhotoGallery
            images={galleryPhotos}
            label="Vayora travel gallery"
            variant="grid"
            className="gallery-page-grid"
          />
        </div>
      </section>
    </main>
  );
}
