import {Input} from 'antd';
import type {CityName} from '../../types';
import {pluralize} from '../../utils/plural';
import {Icon, IconName} from '../icon/icon';

interface PlacesHeaderProps {
  offersCount: number;
  city: CityName;
}

export function PlacesHeader({offersCount, city}: PlacesHeaderProps) {
  return (
    <div className="places__head">
      <h2 className="places__title">{pluralize(offersCount, 'place', 'places')} to stay in {city}</h2>
      <div className="places__tools">
        <label className="search" htmlFor="search-title">
          <span className="visually-hidden">Search by title</span>
          <Icon className="search__icon" name={IconName.Search} />
          <Input className="field search__input" id="search-title" type="search" placeholder="Search by title" />
        </label>
        <div className="sort">
          <span className="sort__caption" id="sort-caption">Sort by</span>
          <button className="sort__current" type="button" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="sort-caption sort-current">
            <span id="sort-current">Popular</span>
            <Icon className="sort__arrow" name={IconName.Arrow} />
          </button>
        </div>
      </div>
    </div>
  );
}
