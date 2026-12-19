import {Layout, Radio, Typography} from 'antd';
import '../../styles/pages/main.css';
import '../../styles/pages/main-empty.css';
import type {AuthInfo, CityName, OfferPreview} from '../../types';
import {CityList} from '../../components/city-list/city-list';
import {MapPlaceholder} from '../../components/map-placeholder/map-placeholder';
import {APP_NAME} from '../../constants/app';
import {OffersList} from '../../components/offers-list/offers-list';
import {PageLayout} from '../../components/page-layout/page-layout';
import {PlacesHeader} from '../../components/places-header/places-header';

interface MainPageProps {
  offers: OfferPreview[];
  activeCity: CityName;
  user: AuthInfo | null;
}

export function MainPage({offers, activeCity, user}: MainPageProps) {
  const favoritesCount = offers.filter((offer) => offer.isFavorite).length;

  return (
    <>
      <title>{`${APP_NAME} - ${activeCity}`}</title>
      <PageLayout user={user} favoritesCount={favoritesCount}>
        <Layout.Content className="page__main">
          <h1 className="visually-hidden">Cities</h1>
          <CityList activeCity={activeCity} />
          {offers.length === 0 ? (
            <div className="container places-layout places-layout--empty">
              <section className="places places-layout__list" aria-labelledby="places-empty-title">
                <div className="empty places__empty">
                  <img className="empty__image" src="/img/no-places.svg" width="160" height="160" alt="" />
                  <Typography.Title level={2} className="empty__title" id="places-empty-title">No places to stay available</Typography.Title>
                  <p className="empty__text">We could not find any property available at the moment in {activeCity}</p>
                </div>
              </section>
              <div className="places-layout__map" aria-hidden="true">
                <div className="map-placeholder"><img className="map-placeholder__image" src="/img/map-placeholder.svg" width="400" height="400" alt="" /></div>
              </div>
            </div>
          ) : (
            <div className="container places-layout">
              <Radio.Group className="view-switch" defaultValue="list" aria-label="View">
                <Radio.Button id="view-list" value="list">List</Radio.Button>
                <Radio.Button id="view-map" value="map">Map</Radio.Button>
              </Radio.Group>
              <section className="places-layout__map" aria-label="Map">
                <MapPlaceholder offers={offers} activeOfferId={offers[0].id} />
              </section>
              <section className="places places-layout__list">
                <PlacesHeader offersCount={offers.length} city={activeCity} />
                <OffersList offers={offers} />
              </section>
            </div>
          )}
        </Layout.Content>
      </PageLayout>
    </>
  );
}
