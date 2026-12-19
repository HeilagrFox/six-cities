import {Card, Flex, Typography} from 'antd';
import type {OfferPreview} from '../../types';
import {BookmarkButton} from '../bookmark-button/bookmark-button';
import {Rating} from '../rating/rating';

interface OfferCardProps {
  offer: OfferPreview;
  row?: boolean;
}

export function OfferCard({offer, row = false}: OfferCardProps) {
  const className = row ? 'place-card place-card--row' : 'place-card';

  return (
    <Card
      className={className}
      role="article"
      variant="borderless"
      styles={{body: {display: 'flex', flexDirection: row ? 'row' : 'column', padding: 0, width: '100%'}}}
    >
      <div className="place-card__image-wrapper">
        <img className="place-card__image" src={offer.previewImage} width="400" height="300" alt={offer.type} />
        {offer.isPremium && <span className="badge place-card__badge">Premium</span>}
        {!row && <BookmarkButton isFavorite={offer.isFavorite} className="place-card__bookmark" />}
      </div>
      <Flex className="place-card__info">
        <p className="place-card__price"><b>€{offer.price}</b> / night</p>
        <Rating value={offer.rating} />
        <Typography.Title level={3} className="place-card__title"><a href={`/offer/${offer.id}`}>{offer.title}</a></Typography.Title>
        <p className="place-card__type">{offer.type}</p>
      </Flex>
      {row && <BookmarkButton isFavorite={offer.isFavorite} className="place-card__bookmark" />}
    </Card>
  );
}
