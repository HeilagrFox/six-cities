import {Avatar, Badge, Flex} from 'antd';
import type {AuthInfo} from '../../types';
import {Icon, IconName} from '../icon/icon';
import {Logo} from '../logo/logo';

interface HeaderProps {
  user: AuthInfo | null;
  favoritesCount: number;
}

export function Header({user, favoritesCount}: HeaderProps) {
  return (
    <header className="header">
      <Flex className="container header__inner">
        <Logo />
        <nav className="user-nav" aria-label="User">
          {user ? (
            <>
              <a className="user-nav__link" href="/favorites">
                <Avatar className="user-nav__avatar" size={32} src={user.avatarUrl} alt="" />
                <span className="user-nav__email">{user.email}</span>
                {favoritesCount > 0 && <Badge className="user-nav__count" count={favoritesCount} color="#2f6fd6" aria-label={`Favorites: ${String(favoritesCount)}`} />}
              </a>
              <a className="user-nav__link user-nav__link--signout" href="/">
                <span className="user-nav__label">Sign out</span>
                <Icon name={IconName.SignOut} />
              </a>
            </>
          ) : (
            <a className="user-nav__link" href="/login">
              <Icon name={IconName.SignIn} />
              Sign in
            </a>
          )}
        </nav>
      </Flex>
    </header>
  );
}
