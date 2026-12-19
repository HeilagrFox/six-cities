import {Button, Layout, Typography} from 'antd';
import '../../styles/pages/not-found.css';
import type {AuthInfo} from '../../types';
import {PageLayout} from '../../components/page-layout/page-layout';
import {APP_NAME} from '../../constants/app';

interface NotFoundPageProps {
  user: AuthInfo | null;
}

export function NotFoundPage({user}: NotFoundPageProps) {
  return (
    <>
      <title>{`${APP_NAME} - 404`}</title>
      <PageLayout user={user} favoritesCount={0}>
        <Layout.Content className="page__main">
          <section className="container not-found" aria-labelledby="not-found-title">
            <svg className="not-found__image" viewBox="0 0 240 180" aria-hidden="true">
              <ellipse className="not-found__shadow" cx="120" cy="160" rx="70" ry="10" />
              <path className="not-found__route" d="M18 150c30-6 40-40 70-44s38 24 66 18 36-40 70-46" fill="none" />
              <circle className="not-found__dot" cx="18" cy="150" r="6" />
              <path className="not-found__pin" d="M120 20c-24 0-42 18.6-42 41.6C78 92 120 136 120 136s42-44 42-74.4C162 38.6 144 20 120 20z" />
              <circle className="not-found__pin-hole" cx="120" cy="60" r="20" />
              <text className="not-found__mark" x="120" y="70" textAnchor="middle">?</text>
            </svg>
            <Typography.Title level={1} className="not-found__title" id="not-found-title"><span className="not-found__code">404</span>Not Found</Typography.Title>
            <p className="not-found__text">We could not find this page. It may have been moved, or the address has a typo.</p>
            <p className="not-found__text">Let’s get you back to the places to stay.</p>
            <Button className="button not-found__button" type="primary" href="/">Back to main page</Button>
          </section>
        </Layout.Content>
      </PageLayout>
    </>
  );
}
