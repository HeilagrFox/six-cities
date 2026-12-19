import {Flex} from 'antd';
import {Logo} from '../logo/logo';

export function Footer() {
  return (
    <footer className="footer">
      <Flex className="container footer__inner">
        <Logo />
        <p>Учебный проект</p>
      </Flex>
    </footer>
  );
}
