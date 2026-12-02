import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAYS, openingLabel, parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';
import { summariseHours } from '../lib/hours-format.ts';

const zone = 'Australia/Sydney';
const schedule = parseOpeningHours('Tu-Fr 09:00–17:00; Sa 09:00–14:00');
const at = (iso: string) => openingLabel(schedule, zone, new Date(iso));

// Sydney is UTC+10 (AEST) April–October and UTC+11 (AEDT) October–April.
test('showroom opens Tue 09:00 and closes Tue 17:00', () => {
  assert.equal(at('2026-07-13T22:59:00Z'), 'Closed · opens today at 09:00'); // Tue 08:59 AEST
  assert.equal(at('2026-07-13T23:00:00Z'), 'Open now · until 17:00'); // Tue 09:00 AEST
  assert.equal(at('2026-07-14T06:59:00Z'), 'Open now · until 17:00'); // Tue 16:59
  assert.equal(at('2026-07-14T07:00:00Z'), 'Closed · opens Wednesday at 09:00'); // Tue 17:00
});

test('Saturday closes at 14:00', () => {
  assert.equal(at('2026-07-18T03:59:00Z'), 'Open now · until 14:00'); // Sat 13:59 AEST
  assert.equal(at('2026-07-18T04:00:00Z'), 'Closed · opens Tuesday at 09:00'); // Sat 14:00
});

test('Sunday and Monday are closed', () => {
  assert.equal(at('2026-07-19T01:00:00Z'), 'Closed · opens Tuesday at 09:00'); // Sun 11:00
  assert.equal(at('2026-07-20T01:00:00Z'), 'Closed · opens Tuesday at 09:00'); // Mon 11:00
});

test('DST start (first Sunday in October) and end (first Sunday in April)', () => {
  // 2026-10-04 clocks go forward: Tue 6 Oct is AEDT (UTC+11).
  assert.equal(at('2026-10-05T21:59:00Z'), 'Closed · opens today at 09:00'); // Tue 08:59 AEDT
  assert.equal(at('2026-10-05T22:00:00Z'), 'Open now · until 17:00'); // Tue 09:00 AEDT
  assert.equal(at('2026-10-03T02:59:00Z'), 'Open now · until 14:00'); // Sat 3 Oct 12:59 AEST, before the change
  assert.equal(at('2026-10-03T04:00:00Z'), 'Closed · opens Tuesday at 09:00'); // Sat 14:00 AEST
  // 2026-04-05 clocks go back: Sat 4 Apr is AEDT, Tue 7 Apr is AEST.
  assert.equal(at('2026-04-04T02:59:00Z'), 'Open now · until 14:00'); // Sat 13:59 AEDT
  assert.equal(at('2026-04-04T03:00:00Z'), 'Closed · opens Tuesday at 09:00'); // Sat 14:00 AEDT
  assert.equal(at('2026-04-06T22:59:00Z'), 'Closed · opens today at 09:00'); // Tue 08:59 AEST
  assert.equal(at('2026-04-06T23:00:00Z'), 'Open now · until 17:00'); // Tue 09:00 AEST
});

test('missing or invalid zones stay neutral', () => {
  assert.equal(openingLabel(schedule, '', new Date()), 'See opening hours');
  assert.equal(openingLabel(schedule, 'Mars/Base', new Date()), 'See opening hours');
});

test('hours summary groups consecutive days', () => {
  assert.deepEqual(summariseHours(schedule), [
    { days: 'Mon', opens: undefined, closes: undefined },
    { days: 'Tue–Fri', opens: '09:00', closes: '17:00' },
    { days: 'Sat', opens: '09:00', closes: '14:00' },
    { days: 'Sun', opens: undefined, closes: undefined },
  ]);
  assert.deepEqual(summariseHours(parseOpeningHours('')), []);
});

test('invalid, incomplete and overnight intervals name the weekday to fix', () => {
  const hours: OpeningHours[] = DAYS.map(day => day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' });
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00']) assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, opens } : x)), /Tuesday/);
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, closes: undefined } : x)), /Tuesday/);
});
