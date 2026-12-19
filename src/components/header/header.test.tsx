import {render, screen} from '@testing-library/react';
import {describe, expect, it} from 'vitest';
import {mockUser} from '../../mocks';
import {Header} from './header';

describe('Header', () => {
  it('uses the project color for the favorites badge', () => {
    render(<Header user={mockUser} favoritesCount={2} />);

    const badge = screen.getByLabelText('Favorites: 2');
    expect(badge.querySelector('.ant-badge-count')).toHaveStyle({backgroundColor: '#2f6fd6'});
  });
});
