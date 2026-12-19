import {render} from '@testing-library/react';
import {describe, expect, it} from 'vitest';
import {mockOffer, mockOffers, mockReviews, mockUser} from '../mocks';
import {CityName} from '../types';
import {FavoritesPage} from './favorites-page/favorites-page';
import {LoginPage} from './login-page/login-page';
import {MainPage} from './main-page/main-page';
import {NotFoundPage} from './not-found-page/not-found-page';
import {OfferPage} from './offer-page/offer-page';

describe('page document titles', () => {
  it('sets the main page title from the active city', () => {
    render(<MainPage offers={mockOffers} activeCity={CityName.Amsterdam} user={mockUser} />);

    expect(document.title).toBe('Six Cities - Amsterdam');
  });

  it('sets the offer page title from the offer passed in props', () => {
    render(<OfferPage offer={mockOffer} nearbyOffers={mockOffers.slice(1)} reviews={mockReviews} user={mockUser} />);

    expect(document.title).toBe(`Six Cities - ${mockOffer.title}`);
  });

  it('sets the favorites page title with the offers count', () => {
    render(<FavoritesPage offers={mockOffers} user={mockUser} />);

    expect(document.title).toBe(`Six Cities - Favorites (${String(mockOffers.length)})`);
  });

  it('sets the login page title', () => {
    render(<LoginPage />);

    expect(document.title).toBe('Six Cities - Login');
  });

  it('sets the not found page title', () => {
    render(<NotFoundPage user={null} />);

    expect(document.title).toBe('Six Cities - 404');
  });
});
