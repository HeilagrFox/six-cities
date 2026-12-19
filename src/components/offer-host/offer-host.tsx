import type {Host} from '../../types';
import {Icon, IconName} from '../icon/icon';

interface OfferHostProps {
  host: Host;
  description: string;
}

export function OfferHost({host, description}: OfferHostProps) {
  return (
    <section className="offer__section" aria-labelledby="host-title">
      <h2 className="offer__section-title" id="host-title">Meet the host</h2>
      <div className={`host${host.isPro ? ' host--pro' : ''}`}>
        <div className="host__user">
          <div className="host__avatar-wrapper">
            <img className="host__avatar" src={host.avatarUrl} width="74" height="74" alt="" />
            {host.isPro && <Icon className="host__pro-icon" name={IconName.Star} />}
          </div>
          <div>
            <p className="host__name">{host.name}</p>
            {host.isPro && <p className="host__status">Pro</p>}
          </div>
        </div>
        <div className="host__description"><p>{description}</p></div>
      </div>
    </section>
  );
}
