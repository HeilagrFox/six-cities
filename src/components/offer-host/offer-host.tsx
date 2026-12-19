import {Avatar, Flex, Typography} from 'antd';
import type {Host} from '../../types';
import {Icon, IconName} from '../icon/icon';

interface OfferHostProps {
  host: Host;
  description: string;
}

export function OfferHost({host, description}: OfferHostProps) {
  return (
    <section className="offer__section" aria-labelledby="host-title">
      <Typography.Title level={2} className="offer__section-title" id="host-title">Meet the host</Typography.Title>
      <div className={`host${host.isPro ? ' host--pro' : ''}`}>
        <Flex className="host__user">
          <div className="host__avatar-wrapper">
            <Avatar className="host__avatar" size={74} src={host.avatarUrl} alt="" />
            {host.isPro && <Icon className="host__pro-icon" name={IconName.Star} />}
          </div>
          <div>
            <p className="host__name">{host.name}</p>
            {host.isPro && <p className="host__status">Pro</p>}
          </div>
        </Flex>
        <div className="host__description"><p>{description}</p></div>
      </div>
    </section>
  );
}
