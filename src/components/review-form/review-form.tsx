import {Button, Input} from 'antd';
import {Icon, IconName} from '../icon/icon';

const RATING_LABELS = ['terribly', 'badly', 'not bad', 'good', 'perfect'];

export function ReviewForm() {
  return (
    <form className="review-form">
      <h3 className="review-form__title">Your review</h3>
      <fieldset className="rating-input">
        <legend className="rating-input__legend">Your rating</legend>
        <div className="rating-input__stars">
          {RATING_LABELS.map((label, index) => (
            <label className="rating-input__star" key={label}>
              <input className="rating-input__control" type="radio" name="rating" value={index + 1} />
              <Icon name={IconName.Star} />
              <span className="visually-hidden">{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="visually-hidden" htmlFor="review-text">Review text</label>
      <Input.TextArea className="field review-form__textarea" id="review-text" name="review" rows={5} minLength={50} maxLength={300} aria-describedby="review-hint" placeholder="Tell how was your stay, what you like and what can be improved" />
      <div className="review-form__footer">
        <p className="review-form__hint" id="review-hint">To submit review please make sure to set rating and describe your stay with at least <b>50 characters</b>.</p>
        <Button className="button review-form__submit" htmlType="submit" disabled>Submit</Button>
      </div>
    </form>
  );
}
