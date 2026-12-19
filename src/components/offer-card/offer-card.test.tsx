import {render, screen} from '@testing-library/react';
import {describe, expect, it} from 'vitest';
import {mockOffers} from '../../mocks';
import {OfferCard} from './offer-card';

const [premiumOffer, regularOffer] = mockOffers;

describe('OfferCard', () => {
  it('renders the offer content and premium badge', () => {
    render(<OfferCard offer={premiumOffer} />);

    expect(screen.getByRole('link', {name: premiumOffer.title})).toHaveAttribute('href', `/offer/${premiumOffer.id}`);
    expect(screen.getByText(`€${String(premiumOffer.price)}`)).toBeInTheDocument();
    expect(screen.getByText(premiumOffer.type, {selector: 'p'})).toBeInTheDocument();
    expect(screen.getByText('Premium')).toBeInTheDocument();
  });

  it('does not render a premium badge for a regular offer', () => {
    render(<OfferCard offer={regularOffer} />);

    expect(screen.queryByText('Premium')).not.toBeInTheDocument();
  });

  it.each([
    {rating: 3.1, width: '60%'},
    {rating: 4.5, width: '100%'},
  ])('sets the rating width to $width for rating $rating', ({rating, width}) => {
    const {container} = render(<OfferCard offer={{...regularOffer, rating}} />);

    expect(container.querySelector('.rating__fill')).toHaveStyle(`--rating: ${width}`);
  });
});
