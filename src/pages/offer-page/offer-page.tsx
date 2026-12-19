import '../../styles/pages/offer.css';
import type {AuthInfo, Offer, OfferPreview, Review} from '../../types';
import {BookmarkButton} from '../../components/bookmark-button/bookmark-button';
import {MapPlaceholder} from '../../components/map-placeholder/map-placeholder';
import {OfferGallery} from '../../components/offer-gallery/offer-gallery';
import {OfferHost} from '../../components/offer-host/offer-host';
import {OffersList} from '../../components/offers-list/offers-list';
import {PageLayout} from '../../components/page-layout/page-layout';
import {Rating} from '../../components/rating/rating';
import {ReviewForm} from '../../components/review-form/review-form';
import {ReviewsList} from '../../components/reviews-list/reviews-list';
import {pluralize} from '../../utils/plural';

const MAX_NEARBY_OFFERS = 3;

interface OfferPageProps {
  offer: Offer;
  nearbyOffers: OfferPreview[];
  reviews: Review[];
  user: AuthInfo | null;
}

export function OfferPage({offer, nearbyOffers, reviews, user}: OfferPageProps) {
  const nearby = nearbyOffers.slice(0, MAX_NEARBY_OFFERS);
  const favoritesCount = [offer, ...nearby].filter((item) => item.isFavorite).length;
  const offerType = `${offer.type.charAt(0).toUpperCase()}${offer.type.slice(1)}`;

  return (
    <PageLayout user={user} favoritesCount={favoritesCount}>
      <main className="page__main offer">
        <OfferGallery images={offer.images} />
        <div className="container offer__layout">
          <div className="offer__head">
            {offer.isPremium && <span className="badge offer__badge">Premium</span>}
            <h1 className="offer__title">{offer.title}</h1>
            <div className="offer__rating">
              <Rating value={offer.rating} large ariaHidden />
              <span className="offer__rating-value"><span className="visually-hidden">Rating </span>{offer.rating}</span>
            </div>
            <ul className="offer__features">
              <li className="offer__feature offer__feature--type">{offerType}</li>
              <li className="offer__feature offer__feature--bedrooms">{pluralize(offer.bedrooms, 'Bedroom', 'Bedrooms')}</li>
              <li className="offer__feature offer__feature--adults">Max {pluralize(offer.maxAdults, 'adult', 'adults')}</li>
            </ul>
          </div>
          <aside className="offer__aside" aria-label="Booking">
            <div className="offer-summary">
              <p className="offer-summary__price"><b>€{offer.price}</b> / night</p>
              <BookmarkButton isFavorite={offer.isFavorite} className="offer-summary__bookmark" />
            </div>
          </aside>
          <div className="offer__details">
            <section className="offer__section" aria-labelledby="goods-title">
              <h2 className="offer__section-title" id="goods-title">What’s inside</h2>
              <ul className="goods">{offer.goods.map((good) => <li className="goods__item" key={good}>{good}</li>)}</ul>
            </section>
            <OfferHost host={offer.host} description={offer.description} />
            <section className="offer__section reviews" aria-labelledby="reviews-title">
              <ReviewsList reviews={reviews} />
              {user && <ReviewForm />}
            </section>
          </div>
        </div>
        <section className="container offer__map" aria-label="Map of places nearby">
          <MapPlaceholder offers={[...nearby, offer]} activeOfferId={offer.id} />
        </section>
        <section className="container near-places" aria-labelledby="near-title">
          <h2 className="near-places__title" id="near-title">Other places in the neighbourhood</h2>
          <OffersList offers={nearby} className="places-grid near-places__list" />
        </section>
      </main>
    </PageLayout>
  );
}
