import {Button} from 'antd';
import {Icon, IconName} from '../icon/icon';

interface BookmarkButtonProps {
  isFavorite: boolean;
  className: string;
}

export function BookmarkButton({isFavorite, className}: BookmarkButtonProps) {
  const classNames = ['bookmark', className, isFavorite ? 'bookmark--active' : ''].filter(Boolean).join(' ');
  const label = isFavorite ? 'Remove from favorites' : 'Add to favorites';

  return (
    <Button
      className={classNames}
      htmlType="button"
      shape="circle"
      aria-label={label}
      aria-pressed={isFavorite}
      icon={<Icon name={IconName.Bookmark} />}
    />
  );
}
