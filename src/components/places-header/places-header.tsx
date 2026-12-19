import {Button, Flex, Input, Typography} from 'antd';
import type {CityName} from '../../types';
import {pluralize} from '../../utils/plural';
import {Icon, IconName} from '../icon/icon';

interface PlacesHeaderProps {
  offersCount: number;
  city: CityName;
}

export function PlacesHeader({offersCount, city}: PlacesHeaderProps) {
  return (
    <Flex className="places__head">
      <Typography.Title level={2} className="places__title">{pluralize(offersCount, 'place', 'places')} to stay in {city}</Typography.Title>
      <Flex className="places__tools">
        <label className="search" htmlFor="search-title">
          <span className="visually-hidden">Search by title</span>
          <Icon className="search__icon" name={IconName.Search} />
          <Input className="field search__input" id="search-title" type="search" placeholder="Search by title" />
        </label>
        <Flex className="sort">
          <span className="sort__caption" id="sort-caption">Sort by</span>
          <Button className="sort__current" htmlType="button" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="sort-caption sort-current">
            <span id="sort-current">Popular</span>
            <Icon className="sort__arrow" name={IconName.Arrow} />
          </Button>
        </Flex>
      </Flex>
    </Flex>
  );
}
