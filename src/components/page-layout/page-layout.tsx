import {Layout} from 'antd';
import type {ReactNode} from 'react';
import type {AuthInfo} from '../../types';
import {Footer} from '../footer/footer';
import {Header} from '../header/header';

interface PageLayoutProps {
  children: ReactNode;
  user: AuthInfo | null;
  favoritesCount: number;
}

export function PageLayout({children, user, favoritesCount}: PageLayoutProps) {
  return (
    <Layout className="page">
      <Header user={user} favoritesCount={favoritesCount} />
      {children}
      <Footer />
    </Layout>
  );
}
