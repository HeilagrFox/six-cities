import type {OfferPreview} from '../../types';
import {Icon, IconName} from '../icon/icon';

const PIN_POSITIONS = [
  {left: '22%', top: '30%'},
  {left: '45%', top: '22%'},
  {left: '62%', top: '40%'},
  {left: '38%', top: '52%'},
  {left: '70%', top: '63%'},
  {left: '28%', top: '70%'},
];

interface MapPlaceholderProps {
  offers: Pick<OfferPreview, 'id'>[];
  activeOfferId?: string;
}

export function MapPlaceholder({offers, activeOfferId}: MapPlaceholderProps) {
  return (
    <div className="map">
      {offers.map((offer, index) => (
        <span className={`map__pin${offer.id === activeOfferId ? ' map__pin--active' : ''}`} style={PIN_POSITIONS[index % PIN_POSITIONS.length]} key={offer.id}>
          <Icon name={IconName.Pin} />
        </span>
      ))}
      <span className="map__note">Здесь - Яндекс Карты</span>
    </div>
  );
}
