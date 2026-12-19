const MAX_IMAGES_COUNT = 6;

interface OfferGalleryProps {
  images: string[];
}

export function OfferGallery({images}: OfferGalleryProps) {
  return (
    <div className="container">
      <ul className="gallery" aria-label="Photos">
        {images.slice(0, MAX_IMAGES_COUNT).map((image, index) => (
          <li className="gallery__item" key={image}>
            <img className="gallery__image" src={image} width="800" height="600" alt={`Offer view ${String(index + 1)}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
