const MAX_RATING = 5;
const PERCENT = 100;

export function getRatingPercent(rating: number): number {
  return (Math.round(rating) / MAX_RATING) * PERCENT;
}
