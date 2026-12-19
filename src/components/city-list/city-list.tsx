import {Flex} from 'antd';
import {CITIES} from '../../constants/cities';
import type {CityName} from '../../types';

interface CityListProps {
  activeCity: CityName;
}

export function CityList({activeCity}: CityListProps) {
  return (
    <nav className="cities" aria-label="Cities">
      <Flex className="container">
        <ul className="cities__list">
          {CITIES.map((city) => (
            <li key={city.name}>
              <a className={`cities__link${city.name === activeCity ? ' cities__link--active' : ''}`} href={`/?city=${city.name}`} aria-current={city.name === activeCity ? 'page' : undefined}>
                {city.name}
              </a>
            </li>
          ))}
        </ul>
      </Flex>
    </nav>
  );
}
