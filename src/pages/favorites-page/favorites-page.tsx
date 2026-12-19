import '../../styles/pages/favorites.css';
import {CITIES} from '../../constants/cities';
import type {AuthInfo, OfferPreview} from '../../types';
import {Icon, IconName} from '../../components/icon/icon';
import {OffersList} from '../../components/offers-list/offers-list';
import {PageLayout} from '../../components/page-layout/page-layout';

interface FavoritesPageProps {
  offers: OfferPreview[];
  user: AuthInfo;
}

export function FavoritesPage({offers, user}: FavoritesPageProps) {
  const groups = CITIES.map((city) => ({
    name: city.name,
    offers: offers.filter((offer) => offer.city.name === city.name),
  })).filter((group) => group.offers.length > 0);

  return (
    <PageLayout user={user} favoritesCount={offers.length}>
      <main className="page__main">
        <div className={`container favorites${offers.length === 0 ? ' favorites--empty' : ''}`}>
          {offers.length === 0 ? (
            <section className="empty favorites__empty" aria-labelledby="favorites-empty-title">
              <h1 className="visually-hidden">Favorites (empty)</h1>
              <img className="empty__image" src="/img/nothing-saved.svg" width="160" height="160" alt="" />
              <h2 className="empty__title" id="favorites-empty-title">Nothing yet saved</h2>
              <p className="empty__text">Save properties to narrow down search or plan your future trips</p>
              <a className="button favorites__find" href="/">Find a place</a>
            </section>
          ) : (
            <>
              <h1 className="favorites__title">Saved listing</h1>
              <ul className="favorites__list">
                {groups.map((group) => (
                  <li className="favorites__group" key={group.name}>
                    <section className="favorites__city" aria-labelledby={`favorite-${group.name.toLowerCase()}`}>
                      <h2 className="favorites__city-title" id={`favorite-${group.name.toLowerCase()}`}>
                        <a className="favorites__city-link" href={`/?city=${group.name}`}>
                          <Icon className="favorites__city-icon" name={IconName.Pin} />
                          {group.name}
                        </a>
                      </h2>
                      <OffersList offers={group.offers} className="favorites__places" row />
                    </section>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </main>
    </PageLayout>
  );
}
