import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const inventory = JSON.parse(read('data/tools.json'));
const files = inventory.tools.filter(t => !/\.html?$/i.test(t.path));
const articles = read('articles/index.html');

test('catalog, reading and topic pages share navigation and link to real reading categories', () => {
    const categories = [...articles.matchAll(/data-area-link="([^"]+)"/g)].map(m => m[1]);
    for (const dir of ['articles', 'topics']) {
        for (const file of readdirSync(new URL('../' + dir, import.meta.url)).filter(s => s.endsWith('.html'))) {
            const source = read(dir + '/' + file);
            assert.match(source, /data-site-shell-header/);
            assert.match(source, /data-site-shell-footer/);
            assert.match(source, /js\/site-shell\.js/);
            assert.doesNotMatch(source, /A级SEO内容/);
            if (file === 'index.html') continue;
            const area = source.match(/href="(?:\.\.\/articles\/)?index\.html#([a-z]+)"/)?.[1];
            assert.ok(categories.includes(area), file + ': unknown category ' + area);
            if (dir === 'articles') assert.ok(articles.includes('data-area="' + area + '"') &&
                articles.includes('href="' + file + '"'), file);
        }
    }
    const dates = [...articles.matchAll(/<time datetime="([0-9-]+)">(?:发布|更新|校核) ([0-9-]+)<\/time>/g)];
    assert.equal(dates.length, (articles.match(/<li data-area=/g) || []).length);
    assert.ok(dates.every((m,i) => m[1] === m[2] && (!i || m[1] <= dates[i-1][1])));
    assert.match(articles, /href="ehs-training-matrix-development-guide.html".*更新 2026-08-05/);
    assert.match(read('articles/ehs-training-matrix-development-guide.html'), /class="read-practice".*training-matrix\.html/);
    assert.match(read('articles/mac-manual-handling-assessment-guide.html'), /tools\/index\.html[^"]*#ergonomics/);
    assert.doesNotMatch(read('index.html'), />最新文章</);
});

test('one inventory drives the occupational health count, filter, MAC results and deep link', async () => {
    assert.equal(inventory.total, inventory.tools.length);
    assert.deepEqual(new Set(inventory.categories), new Set(inventory.tools.map(t => t.category)));
    const online = inventory.tools.filter(t => !files.includes(t));
    for (const entry of online) assert.ok(read('tools/index.html').includes('href="' + entry.path.slice(6) + '"'));
    const health = files.filter(t => t.category === '职业健康' || t.tags.includes('职业健康'));
    const ergo = files.filter(t => t.category === '人体工学');
    assert.ok(health.length > ergo.length && ergo.length > 0);
    assert.ok(ergo.every(t => health.includes(t)));
    assert.ok(!ergo.some(t => /machine|MacLellan|化学品/i.test(t.name)));
    const elements = Object.fromEntries(['toolsGrid','toolCount','searchInput','categoryFilters','resultCount','resources','resetFilters']
        .map(id => [id, {value:'', listeners:{}, addEventListener(name, fn) { this.listeners[name] = fn; },
            focus(){}, querySelectorAll(){return [];}, scrollIntoView(){} }]));
    const handlers = {};
    const window = { location: {hash: ''}, addEventListener(name, fn){ handlers[name] = fn; } };
    const source = [...read('tools/index.html').matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m => m[1].includes('let toolsData'))[1];
    vm.runInNewContext(source, {
        document: {getElementById: id => elements[id], addEventListener(){}}, window,
        fetch: async () => ({ json: async () => inventory }), setTimeout(){}, clearTimeout(){}
    });
    await new Promise(setImmediate);
    const {toolCount, categoryFilters, toolsGrid, resultCount, searchInput, resetFilters} = elements;
    assert.equal(toolCount.textContent, files.length);
    assert.ok(categoryFilters.innerHTML.includes('职业健康<small>' + health.length + '</small>'));
    categoryFilters.listeners.click({target:{closest: () => ({dataset: {filter:'职业健康'}})}});
    assert.ok(resultCount.textContent.includes(health.length + ' / ' + files.length));
    assert.match(toolsGrid.innerHTML, /MAC/);
    searchInput.value = 'mac';
    searchInput.listeners.input();
    assert.match(toolsGrid.innerHTML, /MAC/);
    assert.doesNotMatch(toolsGrid.innerHTML, /Machine|MacLellan/);
    resetFilters.listeners.click();
    assert.ok(resultCount.textContent.includes(files.length + ' / ' + files.length));
    window.location.hash = '#ergonomics';
    handlers.hashchange();
    assert.ok(resultCount.textContent.includes(ergo.length + ' / ' + files.length));
    assert.doesNotMatch(toolsGrid.innerHTML, /<a\b|download=/);
});
