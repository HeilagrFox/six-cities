import {Avatar, Flex, Typography} from 'antd';
import type {Review} from '../../types';
import {formatReviewDate} from '../../utils/date';
import {Rating} from '../rating/rating';

interface ReviewsListProps {
  reviews: Review[];
}

export function ReviewsList({reviews}: ReviewsListProps) {
  return (
    <>
      <Typography.Title level={2} className="offer__section-title" id="reviews-title">Reviews · <span className="reviews__amount">{reviews.length}</span></Typography.Title>
      <ul className="reviews__list">
        {reviews.map((review) => (
          <li className="review" key={review.id}>
            <Avatar className="review__avatar" size={54} src={review.user.avatarUrl} alt="" />
            <Flex className="review__body">
              <Flex className="review__head">
                <p className="review__name">{review.user.name}</p>
                <time className="review__date" dateTime={review.date}>{formatReviewDate(review.date)}</time>
              </Flex>
              <Rating value={review.rating} />
              <p className="review__text">{review.comment}</p>
            </Flex>
          </li>
        ))}
      </ul>
    </>
  );
}
