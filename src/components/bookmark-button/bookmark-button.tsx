import {Icon, IconName} from '../icon/icon';

interface BookmarkButtonProps {
  isFavorite: boolean;
  className: string;
}

export function BookmarkButton({isFavorite, className}: BookmarkButtonProps) {
  const classNames = ['bookmark', className, isFavorite ? 'bookmark--active' : ''].filter(Boolean).join(' ');
  const label = isFavorite ? 'Remove from favorites' : 'Add to favorites';

  return (
    <button className={classNames} type="button" aria-pressed={isFavorite}>
      <Icon name={IconName.Bookmark} />
      <span className="visually-hidden">{label}</span>
    </button>
  );
}
