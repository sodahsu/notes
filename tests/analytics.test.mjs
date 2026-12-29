import assert from 'node:assert/strict';
import { test } from 'node:test';
import { GA_SCRIPT_URL, loadAnalytics, scheduleAnalytics, shouldLoadAnalytics } from '../src/analytics.js';

const production = { hostname: 'sodahsu.github.io', pathname: '/notes/guide.html' };

function env({ location = production, prerendering = false, readyState = 'complete', idle = true, webdriver = false } = {}) {
  const scripts = [], queued = [];
  const events = () => {
    const listeners = {};
    return {
      addEventListener: (type, fn) => (listeners[type] ||= []).push(fn),
      emit: type => (listeners[type] || []).splice(0).forEach(fn => fn()),
    };
  };
  const win = { location, navigator: { webdriver }, ...events(), setTimeout: fn => queued.push(fn) };
  if (idle) win.requestIdleCallback = fn => queued.push(fn);
  const doc = { prerendering, readyState, ...events(), createElement: () => ({}), head: { appendChild: el => scripts.push(el) } };
  return { win, doc, scripts, flush: () => queued.splice(0).forEach(fn => fn()) };
}

test('GA4: only the production host under /notes loads', () => {
  for (const pathname of ['/notes', '/notes/', '/notes/guide.html']) assert.ok(shouldLoadAnalytics({ hostname: 'sodahsu.github.io', pathname }), pathname);
  const others = [
    ['localhost', '/notes/'], ['127.0.0.1', '/notes/'], ['preview.example.com', '/notes/'],
    ['sodahsu.github.io', '/'], ['sodahsu.github.io', '/notes-preview/'], ['sodahsu.github.io', '/other/notes/'],
  ];
  for (const [hostname, pathname] of others) {
    const { win, doc, scripts, flush } = env({ location: { hostname, pathname } });
    scheduleAnalytics(win, doc);
    loadAnalytics(win, doc);
    flush();
    assert.equal(scripts.length, 0, hostname + pathname);
    assert.equal(win.gtag, undefined, hostname + pathname);
  }
});

test('GA4: an automated browser on the production site is not counted', () => {
  const { win, doc, scripts, flush } = env({ webdriver: true });
  scheduleAnalytics(win, doc);
  loadAnalytics(win, doc);
  flush();
  assert.equal(scripts.length, 0);
  assert.equal(win.gtag, undefined);
});

test('GA4: loads one async script with advertising features off', () => {
  const { win, doc, scripts, flush } = env();
  scheduleAnalytics(win, doc);
  assert.equal(scripts.length, 0, 'waits for idle time');
  flush();
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, GA_SCRIPT_URL);
  assert.equal(scripts[0].async, true);
  const [js, config] = win.dataLayer.map(args => [...args]);
  assert.equal(js[0], 'js');
  assert.deepEqual(config, ['config', 'G-0W97NGQBF3', { allow_google_signals: false, allow_ad_personalization_signals: false }]);
});

test('GA4: waits for load, and falls back to setTimeout without requestIdleCallback', () => {
  const { win, doc, scripts, flush } = env({ readyState: 'interactive', idle: false });
  scheduleAnalytics(win, doc);
  flush();
  assert.equal(scripts.length, 0);
  win.emit('load');
  flush();
  assert.equal(scripts.length, 1);
});

test('GA4: a prerendered page loads only after it is activated', () => {
  const { win, doc, scripts, flush } = env({ prerendering: true });
  scheduleAnalytics(win, doc);
  win.emit('load');
  flush();
  assert.equal(scripts.length, 0, 'not opened by the reader yet');
  doc.prerendering = false;
  doc.emit('prerenderingchange');
  flush();
  assert.equal(scripts.length, 1);
});

test('GA4: never loads twice', () => {
  const { win, doc, scripts, flush } = env();
  scheduleAnalytics(win, doc);
  scheduleAnalytics(win, doc);
  flush();
  loadAnalytics(win, doc);
  assert.equal(scripts.length, 1);
  assert.equal(win.dataLayer.length, 2);
});
