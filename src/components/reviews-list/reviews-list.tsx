import type {Review} from '../../types';
import {formatReviewDate} from '../../utils/date';
import {Rating} from '../rating/rating';

interface ReviewsListProps {
  reviews: Review[];
}

export function ReviewsList({reviews}: ReviewsListProps) {
  return (
    <>
      <h2 className="offer__section-title" id="reviews-title">Reviews · <span className="reviews__amount">{reviews.length}</span></h2>
      <ul className="reviews__list">
        {reviews.map((review) => (
          <li className="review" key={review.id}>
            <img className="review__avatar" src={review.user.avatarUrl} width="54" height="54" alt="" />
            <div className="review__body">
              <div className="review__head">
                <p className="review__name">{review.user.name}</p>
                <time className="review__date" dateTime={review.date}>{formatReviewDate(review.date)}</time>
              </div>
              <Rating value={review.rating} />
              <p className="review__text">{review.comment}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
