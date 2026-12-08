// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '@/app/App';
import { NAV } from '@/app/nav';
import { ComingSoon } from '@/pages/ComingSoon';
import { PrefsProvider } from '@/lib/prefs-context';
import { LESSONS } from '@/data/lessons';

const setup = (path = '/') => render(
  <PrefsProvider><MemoryRouter initialEntries={[path]}><App /></MemoryRouter></PrefsProvider>,
);

describe('app shell', () => {
  it('defines every nav page with a unique path', () => {
    expect(NAV.length).toBeGreaterThanOrEqual(20);
    expect(new Set(NAV.map((n) => n.path)).size).toBe(NAV.length);
  });
  it('renders every nav destination without crashing', async () => {
    for (const n of NAV) {
      const { unmount } = setup(n.path);
      expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
      unmount();
    }
  }, 40000);
  it('renders the curriculum: 60 plan lessons in 5 months, alphabet lessons pointing to the alphabet page', async () => {
    setup('/curriculum');
    expect(await screen.findByRole('heading', { level: 1, name: '180-day curriculum' })).toBeInTheDocument();
    expect(screen.getAllByLabelText(/^Lesson \d+$/)).toHaveLength(60);
    expect(screen.getAllByRole('region').filter((r) => r.tagName === 'SECTION' && r.getAttribute('aria-label'))).toHaveLength(5);
    expect(screen.getAllByText(/· Alphabet page/).length).toBe(2);
    expect(screen.getAllByText(/written \(draft\)/)).toHaveLength(LESSONS.length);
  });
  it('has no unbuilt sections left in the navigation; the ComingSoon page still says so honestly', () => {
    expect(NAV.filter((n) => n.phase)).toEqual([]);
    render(<ComingSoon item={{ ...NAV[1], phase: 9 }} />);
    expect(screen.getByText(/Phase 9/)).toBeInTheDocument();
    expect(screen.getByText('Not built yet')).toBeInTheDocument();
  });
  it('shows 404 for unknown routes', () => {
    setup('/nope');
    expect(screen.getByRole('alert')).toHaveTextContent('Page not found');
  });
  it('toggles and persists the theme', async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByRole('button', { name: /switch to dark theme/i }));
    expect(document.documentElement).toHaveClass('dark');
    expect(JSON.parse(localStorage.getItem('gm180:prefs')!).theme).toBe('dark');
    await user.click(screen.getByRole('button', { name: /switch to light theme/i }));
    expect(document.documentElement).not.toHaveClass('dark');
  });
  it('opens the mobile drawer, traps nothing outside, and closes on Escape', async () => {
    const user = userEvent.setup();
    setup();
    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    const dlg = screen.getByRole('dialog', { name: 'Navigation menu' });
    expect(within(dlg).getAllByRole('link').length).toBe(NAV.length);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });
  it('changes the display mode in settings and persists it', async () => {
    const user = userEvent.setup();
    setup('/settings');
    await user.click(await screen.findByLabelText('German only'));
    expect(JSON.parse(localStorage.getItem('gm180:prefs')!).displayMode).toBe('de');
  });
  it('home states plainly what is built, that audio is synthetic, and never promises a result', async () => {
    setup('/');
    expect(await screen.findByText(/no native recordings yet/)).toBeInTheDocument();
    expect(screen.getByText(/does not promise a pass/)).toBeInTheDocument();
  });
});
