/* Génère state.json pour GitHub Pages.
   Les minuits sont calculés dans le fuseau Europe/Paris, hiver comme été. */

const fs = require('node:fs');
const path = require('node:path');

const TIMEZONE = 'Europe/Paris';
const YEAR = 2026;
const MONTH = 12;
const TOTAL_DAYS = 24;

function parisParts(date) {
  const formatter = new Intl.DateTimeFormat('fr-FR', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
  });
  const parts = {};
  for (const item of formatter.formatToParts(date)) {
    if (item.type !== 'literal') parts[item.type] = item.value;
  }
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour),
    minute: Number(parts.minute),
    second: Number(parts.second)
  };
}

function parisMidnightUtc(year, month, day) {
  const target = Date.UTC(year, month - 1, day, 0, 0, 0);
  let guess = target;
  for (let i = 0; i < 4; i += 1) {
    const p = parisParts(new Date(guess));
    const localAsUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    const correction = target - localAsUtc;
    if (correction === 0) break;
    guess += correction;
  }
  return guess;
}

function buildState(nowMs = Date.now()) {
  const openings = [];
  for (let day = 1; day <= TOTAL_DAYS; day += 1) {
    openings.push(parisMidnightUtc(YEAR, MONTH, day));
  }

  let availableDay = 0;
  for (const opening of openings) {
    if (opening <= nowMs) availableDay += 1;
  }

  return {
    verified: true,
    serverNow: nowMs,
    timezone: TIMEZONE,
    calendarYear: YEAR,
    totalDays: TOTAL_DAYS,
    availableDay,
    openings,
    nextOpeningAt: openings[availableDay] || null,
    calendarStart: openings[0],
    calendarEnd: parisMidnightUtc(YEAR, MONTH, 25),
    parisNow: parisParts(new Date(nowMs))
  };
}

const nowMs = process.env.FAKE_TIME ? Date.parse(process.env.FAKE_TIME) : Date.now();
const state = buildState(Number.isFinite(nowMs) ? nowMs : Date.now());
const out = path.join(__dirname, '..', 'state.json');
fs.writeFileSync(out, JSON.stringify(state, null, 2) + '\n');
console.log(`state.json écrit : availableDay=${state.availableDay}, nextOpeningAt=${state.nextOpeningAt}`);
