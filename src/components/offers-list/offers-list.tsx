import type {OfferPreview} from '../../types';
import {OfferCard} from '../offer-card/offer-card';

interface OffersListProps {
  offers: OfferPreview[];
  className?: string;
  row?: boolean;
}

export function OffersList({offers, className = 'places-grid', row = false}: OffersListProps) {
  return (
    <div className={className}>
      {offers.map((offer) => <OfferCard key={offer.id} offer={offer} row={row} />)}
    </div>
  );
}
