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
      <div className="container header__inner">
        <Logo />
        <nav className="user-nav" aria-label="User">
          {user ? (
            <>
              <a className="user-nav__link" href="/favorites">
                <img className="user-nav__avatar" src={user.avatarUrl} width="32" height="32" alt="" />
                <span className="user-nav__email">{user.email}</span>
                {favoritesCount > 0 && <span className="user-nav__count" aria-label={`Favorites: ${String(favoritesCount)}`}>{favoritesCount}</span>}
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
      </div>
    </header>
  );
}
