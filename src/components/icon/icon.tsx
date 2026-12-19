import type {ReactNode} from 'react';

export const IconName = {
  Bookmark: 'bookmark',
  Pin: 'pin',
  Search: 'search',
  Arrow: 'arrow',
  Star: 'star',
  SignIn: 'sign-in',
  SignOut: 'sign-out',
} as const;

export type IconName = (typeof IconName)[keyof typeof IconName];

interface IconProps {
  name: IconName;
  className?: string;
}

const icons: Record<IconName, {viewBox: string; content: ReactNode}> = {
  'bookmark': {viewBox: '0 0 20 20', content: <path d="M5 2.5h10a1 1 0 0 1 1 1V18l-6-3.8L4 18V3.5a1 1 0 0 1 1-1z" strokeLinejoin="round" />},
  'pin': {viewBox: '0 0 28 38', content: <path d="M14 0C6.3 0 0 6.1 0 13.7 0 24 14 38 14 38s14-14 14-24.3C28 6.1 21.7 0 14 0zm0 19a5.2 5.2 0 1 1 0-10.4A5.2 5.2 0 0 1 14 19z" />},
  'search': {viewBox: '0 0 20 20', content: <><circle cx="8.5" cy="8.5" r="6" /><path d="m13 13 5 5" strokeLinecap="round" /></>},
  'arrow': {viewBox: '0 0 12 12', content: <path d="m2 4 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />},
  'star': {viewBox: '0 0 24 24', content: <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />},
  'sign-in': {viewBox: '0 0 20 20', content: <path d="M12 4h4v12h-4M8 6l-4 4 4 4M4 10h8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />},
  'sign-out': {viewBox: '0 0 20 20', content: <path d="M8 4H4v12h4M12 6l4 4-4 4M16 10H8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />},
};

export function Icon({name, className}: IconProps) {
  const icon = icons[name];

  return <svg className={className} viewBox={icon.viewBox} aria-hidden="true">{icon.content}</svg>;
}
