// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import axe from 'axe-core';
import { App } from '@/app/App';
import { PrefsProvider } from '@/lib/prefs-context';
import { getAllLessonProgress, getAttempts, getDb } from '@/lib/db';
import { LESSONS, lessonByUnit } from '@/data/lessons';
import { lessonDay } from '@/data/curriculum/plan';

afterEach(cleanup);
const go = (route: string) => render(<PrefsProvider><MemoryRouter initialEntries={[route]}><App /></MemoryRouter></PrefsProvider>);
const scan = async () => (await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } })).violations.map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join('|'));

describe('lessons UI', () => {
  it('lists every written lesson as open', async () => {
    go('/lesson');
    expect(await screen.findAllByRole('link', { name: /Open lesson/ })).toHaveLength(LESSONS.length);
  });
  it('a missing unit says so honestly', async () => {
    go('/lesson/99');
    expect(await screen.findByRole('heading', { name: 'Lesson not written yet' })).toBeTruthy();
  });
  it('lesson page has no axe violations and shows vocabulary and the draft label', async () => {
    go('/lesson/3');
    expect(await screen.findByRole('heading', { name: /Vocabulary/ })).toBeTruthy();
    expect(screen.getAllByText(/Draft, needs review/).length).toBeGreaterThan(0);
    expect(await scan()).toEqual([]);
  });
  it('answering every question correctly completes the unit and saves an attempt', async () => {
    const u = userEvent.setup();
    const db = await getDb(); await db.clear('lessons'); await db.clear('attempts');
    go('/lesson/4');
    await u.click(await screen.findByRole('button', { name: 'Start the check' }));
    const l = lessonByUnit(4)!;
    for (const q of l.questions) {
      const radios = await screen.findAllByRole('radio');
      await u.click(radios[q.answerIndex]);
      await u.click(screen.getByRole('button', { name: 'Check answer' }));
      await u.click(screen.getByRole('button', { name: /Next|Finish/ }));
    }
    await waitFor(async () => expect((await getAttempts('unit-l04'))[0]?.score).toBe(8));
    await waitFor(async () => expect((await getAllLessonProgress()).map((p) => p.day)).toEqual([lessonDay(4)]));
  });
  it('a failing check saves the attempt but does not complete the unit', async () => {
    const u = userEvent.setup();
    const db = await getDb(); await db.clear('lessons'); await db.clear('attempts');
    go('/lesson/3');
    await u.click(await screen.findByRole('button', { name: 'Start the check' }));
    for (const q of lessonByUnit(3)!.questions) {
      const radios = await screen.findAllByRole('radio');
      await u.click(radios[(q.answerIndex + 1) % 4]);
      await u.click(screen.getByRole('button', { name: 'Check answer' }));
      await u.click(screen.getByRole('button', { name: /Next|Finish/ }));
    }
    await waitFor(async () => expect((await getAttempts('unit-l03'))[0]?.score).toBe(0));
    expect(await getAllLessonProgress()).toEqual([]);
  });
  for (const r of ['/vocabulary', '/grammar', '/quiz']) {
    it(`${r} has no axe violations`, async () => {
      go(r);
      await waitFor(() => expect(document.querySelector('main h1')).not.toBeNull());
      await new Promise((x) => setTimeout(x, 100));
      expect(await scan()).toEqual([]);
    });
  }
});
