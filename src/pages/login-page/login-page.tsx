import '../../styles/pages/login.css';
import {Button, Flex, Form, Input, Layout, Typography} from 'antd';
import {CityName} from '../../types';
import {PageLayout} from '../../components/page-layout/page-layout';
import {APP_NAME} from '../../constants/app';

export function LoginPage() {
  return (
    <>
      <title>{`${APP_NAME} - Login`}</title>
      <PageLayout user={null} favoritesCount={0}>
        <Layout.Content className="page__main">
          <div className="container login">
            <section className="login__panel" aria-labelledby="login-title">
              <Typography.Title level={1} className="login__title" id="login-title">Sign in</Typography.Title>
              <Form className="login__form">
                <Flex className="login__group">
                  <label className="login__label" htmlFor="login-email">E-mail</label>
                  <Input className="field" id="login-email" type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
                </Flex>
                <Flex className="login__group">
                  <label className="login__label" htmlFor="login-password">Password</label>
                  <Input className="field" id="login-password" type="password" name="password" placeholder="Password" autoComplete="current-password" required aria-describedby="login-password-hint" />
                  <p className="login__hint" id="login-password-hint">Password must contain at least one letter and one digit</p>
                </Flex>
                <Button className="button login__submit" type="primary" htmlType="submit">Sign in</Button>
              </Form>
            </section>
            <a className="login__city" href={`/?city=${CityName.Amsterdam}`}>
              <img className="login__city-image" src="/img/offers/15.jpg" width="800" height="600" alt="" />
              <span className="login__city-text">
                <span className="login__city-caption">Explore</span>
                <span className="login__city-name">{CityName.Amsterdam}</span>
              </span>
            </a>
          </div>
        </Layout.Content>
      </PageLayout>
    </>
  );
}
