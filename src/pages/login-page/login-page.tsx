import '../../styles/pages/login.css';
import {Button, Input} from 'antd';
import {CityName} from '../../types';
import {PageLayout} from '../../components/page-layout/page-layout';

export function LoginPage() {
  return (
    <PageLayout user={null} favoritesCount={0}>
      <main className="page__main">
        <div className="container login">
          <section className="login__panel" aria-labelledby="login-title">
            <h1 className="login__title" id="login-title">Sign in</h1>
            <form className="login__form">
              <div className="login__group">
                <label className="login__label" htmlFor="login-email">E-mail</label>
                <Input className="field" id="login-email" type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
              </div>
              <div className="login__group">
                <label className="login__label" htmlFor="login-password">Password</label>
                <Input className="field" id="login-password" type="password" name="password" placeholder="Password" autoComplete="current-password" required aria-describedby="login-password-hint" />
                <p className="login__hint" id="login-password-hint">Password must contain at least one letter and one digit</p>
              </div>
              <Button className="button login__submit" type="primary" htmlType="submit">Sign in</Button>
            </form>
          </section>
          <a className="login__city" href={`/?city=${CityName.Amsterdam}`}>
            <img className="login__city-image" src="/img/offers/15.jpg" width="800" height="600" alt="" />
            <span className="login__city-text">
              <span className="login__city-caption">Explore</span>
              <span className="login__city-name">{CityName.Amsterdam}</span>
            </span>
          </a>
        </div>
      </main>
    </PageLayout>
  );
}
