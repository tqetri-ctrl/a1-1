const test = require('node:test');
const assert = require('node:assert');
const u = require('../js/utils.js');

test('resolveTheme', () => {
  assert.equal(u.resolveTheme('dark', false), 'dark');
  assert.equal(u.resolveTheme('light', true), 'light');
  assert.equal(u.resolveTheme(null, true), 'dark');
  assert.equal(u.resolveTheme(null, false), 'light');
  assert.equal(u.resolveTheme('purple', false), 'light');
});

const repo = { name: '<b>x</b>', description: null, language: null,
  stargazers_count: 3, html_url: 'https://github.com/a/b?q="' };

test('createCardHTML escapes and fills blanks', () => {
  const html = u.createCardHTML(repo);
  assert.ok(html.startsWith('<article'));
  assert.ok(html.includes('&lt;b&gt;x&lt;/b&gt;'));
  assert.ok(html.includes('?q=&quot;'));
  assert.ok(!html.includes('null'));
  assert.ok(html.includes('설명이 없습니다'));
});

test('createCardHTML fills a known repository description, GitHub one wins', () => {
  const base = { ...repo, name: 'a1-2' };
  assert.ok(u.createCardHTML(base).includes('감상 기록'));
  assert.ok(u.createCardHTML({ ...base, description: 'GitHub 설명' }).includes('GitHub 설명'));
});

test('language filter', () => {
  const repos = [{ language: 'CSS' }, { language: null }, { language: 'CSS' }];
  assert.deepEqual(u.getLanguages(repos), ['All', 'CSS']);
  assert.equal(u.filterByLanguage(repos, 'CSS').length, 2);
  assert.equal(u.filterByLanguage(repos, 'All').length, 3);
});

test('validateContact', () => {
  const empty = u.validateContact({ name: ' ', email: '', message: '' });
  assert.deepEqual(Object.keys(empty), ['name', 'email', 'message']);
  for (const email of ['a', 'a@b', 'a @b.com']) {
    assert.ok(u.validateContact({ name: 'n', email, message: 'm' }).email);
  }
  assert.deepEqual(u.validateContact({ name: 'n', email: 'a@b.com', message: 'm' }), {});
});

test('visibleRepos drops empty repositories', () => {
  const repos = [{ name: 'a', size: 0 }, { name: 'b', size: 2 }];
  assert.deepEqual(u.visibleRepos(repos).map(({ name }) => name), ['b']);
});

test('pageRepos returns the first items and how many are left', () => {
  const repos = [1, 2, 3, 4, 5, 6, 7, 8];
  assert.deepEqual(u.pageRepos(repos, 6), { items: [1, 2, 3, 4, 5, 6], rest: 2 });
  assert.deepEqual(u.pageRepos(repos, 12), { items: repos, rest: 0 });
});

test('filterCases', () => {
  const cases = [{ category: 'test' }, { category: 'ai' }, { category: 'test' }];
  assert.equal(u.filterCases(cases, 'all').length, 3);
  assert.equal(u.filterCases(cases, 'test').length, 2);
  assert.equal(u.filterCases(cases, 'none').length, 0);
});

test('featuredCardHTML shows problem, action and result with a detail link', () => {
  const html = u.featuredCardHTML({ id: 'audit', title: '<점검>', meta: '2023',
    highlight: { problem: '문제 글', action: '한 일 글', result: '결과 글' } });
  assert.ok(html.includes('href="#case/audit"'));
  assert.ok(html.includes('&lt;점검&gt;'));
  assert.ok(html.indexOf('문제 글') < html.indexOf('한 일 글'));
  assert.ok(html.indexOf('한 일 글') < html.indexOf('결과 글'));
});

test('wrapIndex wraps both ways', () => {
  assert.equal(u.wrapIndex(5, 5), 0);
  assert.equal(u.wrapIndex(-1, 5), 4);
  assert.equal(u.wrapIndex(2, 5), 2);
});
