import type {CSSProperties} from 'react';
import {getRatingPercent} from '../../utils/rating';

interface RatingProps {
  value: number;
  large?: boolean;
  ariaHidden?: boolean;
}

export function Rating({value, large = false, ariaHidden = false}: RatingProps) {
  const className = large ? 'rating rating--large' : 'rating';
  const roundedValue = Math.round(value);
  const style = {'--rating': `${String(getRatingPercent(value))}%`} as CSSProperties;

  return (
    <div className={className} aria-label={ariaHidden ? undefined : `Rating ${String(roundedValue)} of 5`} aria-hidden={ariaHidden || undefined}>
      <span className="rating__fill" style={style} />
    </div>
  );
}
