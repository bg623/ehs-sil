import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import vm from 'node:vm';
import finder from '../js/field-finder.js';

const read = file => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const inventory = JSON.parse(read('data/tools.json'));
const library = read('tools/index.html');
const resources = finder.resourceRows(inventory);
const articles = read('articles/index.html');
const home = read('index.html');
function entries(matches) {
    return Array.from(matches, ([, topics, href, content]) => ({
        getAttribute: () => href, closest: () => ({dataset: {topics}}),
        querySelector: tag => ({textContent: content.match(new RegExp('<' + tag + '>(.*?)</' + tag + '>'))?.[1]})
    }));
}
const reading = finder.catalogRows('article', entries(articles.matchAll(/<li data-area="[^"]+" data-topics="([^"]*)"><a href="([^"]+)">(.*?)<\/a>/g)));
const online = finder.catalogRows('tool', entries(library.matchAll(/<a() href="([^"]+)" id="online-[^"]+">(.*?)<\/a>/g)));
const rows = finder.prepare(finder.withExtras([...online, ...reading, ...resources]));
const run = query => finder.search(rows, query);
test('The three sources are distinct, with real article and tool targets and no downloadable index entries', () => {
    assert.equal(reading.length, (articles.match(/<li data-area=/g) || []).length);
    assert.equal(online.length, (library.match(/<a [^>]+id="online-/g) || []).length);
    assert.equal(resources.length, inventory.tools.filter(t => !/\.html?$/i.test(t.path)).length);
    for (const {href} of [...online,...reading]) assert.ok(read(href).length);
    for (const row of resources) {
        assert.match(row.href, /^tools\/index\.html#record=/);
        assert.equal(decodeURIComponent(row.href.split('=')[1]), row.title);
    }
    assert.equal(new Set(resources.map(row => row.href)).size, resources.length);
});
test('MAC selects the guide first, then tagged resources, excluding machine guarding and surnames', () => {
    for (const query of ['MAC', 'mac', 'ＭＡＣ', ' M a c ']) {
        const matches = run(query);
        assert.equal(matches[0].href,'articles/mac-manual-handling-assessment-guide.html');
        assert.equal(matches.length, 1 + inventory.tools.filter(t => t.tags.includes('MAC')).length);
        assert.ok(matches.slice(1).every(row => row.type === 'file' && !/machine|maclellan/i.test(row.title)));
    }
});
test('A task query surfaces tools and guides above filenames and tolerates spaces', () => {
    for (const q of ['培训矩阵','培训 矩阵']) {
        assert.equal(run(q)[0].href, 'tools/training-matrix.html');
        assert.equal(run(q)[1].href, 'articles/ehs-training-matrix-development-guide.html');
        assert.ok(run(q).some(row => row.type === 'file'));
    }
    assert.equal(run('moc')[0].href, 'tools/moc-coach.html');
    assert.match(run('ISO 14001')[0].href, /iso-14001/);
    assert.ok(run('环境管理').some(row => row.type === 'article'));
    assert.equal(run('   ').length, 0);
    assert.equal(run('<script>unknown').length, 0);
});
test('Homepage selections and training guide preserve their actions and valid in-page anchors', () => {
    const picks = [...home.matchAll(/class="site-value-card" href="([^"]+)"/g)];
    assert.equal(picks.length, 3);
    const files = [...picks.map(m => m[1]),'articles/ehs-training-matrix-development-guide.html'];
    for (const file of files) {
        const page = read(file);
        assert.match(page, /class="reading-next"/);
        assert.match(page, /id="practice-step"/);
        assert.match(page, /href="#practice-step"/);
    }
    assert.match(read(files[1]), /tools\/index\.html[^"]*#mac"/);
});
test('Catalog opens exact resource and MAC shortcuts, recovers from malformed hashes and clears search state', async () => {
    const el = Object.fromEntries(['toolsGrid','toolCount','searchInput','categoryFilters','resultCount','resources','resetFilters','macReading']
        .map(id => [id, {value:'', on:{}, addEventListener(name, fn) { this.on[name] = fn; },
            focus(){}, querySelectorAll(){return [];}, scrollIntoView(){} }]));
    const handlers = {};
    let replacement = '';
    const window = { location: {hash: '#mac', pathname:'/tools/index.html',search:''},
        history:{ replaceState(a,b,target){replacement=target;} },
        addEventListener(name, fn){ handlers[name] = fn; } };
    const source = [...library.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m => m[1].includes('let toolsData'))[1];
    vm.runInNewContext(source, {
        document: {getElementById: id => el[id], addEventListener(){}}, window,
        fetch: async () => ({ json: async () => inventory }), setTimeout(){}, clearTimeout(){}
    });
    await new Promise(setImmediate);
    const {toolsGrid, resultCount, searchInput, resetFilters} = el;
    assert.equal(searchInput.value,'MAC');
    assert.equal(el.macReading.hidden,false);
    assert.ok(resultCount.textContent.includes(inventory.tools.filter(t=>t.tags.includes('MAC')).length + ' / '));
    for (const row of resources.filter(r=>r.mac)) {
        window.location.hash = row.href.slice(row.href.indexOf('#'));
        handlers.hashchange();
        assert.equal(searchInput.value,row.title);
        assert.match(resultCount.textContent,/指定资料\s+1 \//);
        assert.ok(toolsGrid.innerHTML.includes(row.title));
    }
    assert.equal(el.categoryFilters.hidden,true);
    resetFilters.on.click();
    assert.equal(el.categoryFilters.hidden,false);
    assert.equal(el.macReading.hidden,true);
    assert.equal(replacement,'/tools/index.html#resources');
    assert.ok(resultCount.textContent.includes(resources.length + ' / ' + resources.length));
    window.location.hash='#record=%E0%Z';
    handlers.hashchange();
    assert.equal(searchInput.value,'');
    assert.doesNotMatch(toolsGrid.innerHTML, /<a\b|download=/);
});

test('Method pages outside the compact tool catalog stay findable without duplicates or bypassing membership', () => {
    const tools = finder.withExtras(online);
    assert.deepEqual(finder.withExtras(tools),tools);
    for (const {href} of tools) assert.ok(read(href).length);
    for (const q of ['Tripod Beta', 'FMEA', 'What If','Apollo RCA']) {
        const tool = run(q)[0];
        assert.match(tool.meta,/会员工具/);
        assert.match(read(tool.href),/data-bridge-title/);
    }
    assert.equal(run('鱼骨图')[0].href,'tools/rca-tool.html');
    assert.equal(run('BBS')[0].href,'tools/bbs-tool.html');
    assert.equal(run('法规与标准')[0].href,'tools/regulations.html');
});

test('Category and tag matches precede title-only hits without hiding useful cross-category records', () => {
    const matches = run('职业健康');
    const files = matches.filter(row => row.type === 'file');
    const tagged = resources.filter(row => row.groups.includes('职业健康'));
    assert.equal(matches[0].href,'articles/mac-manual-handling-assessment-guide.html');
    assert.ok(files.slice(0,tagged.length).every(row => row.groups.includes('职业健康')));
    assert.ok(files.slice(tagged.length).some(row => /45001/.test(row.title)));
    const note = finder.resultSummary(matches, '职业健康');
    assert.ok(note.includes(tagged.length + ' 条分类或标签相符'));
    assert.ok(note.includes((files.length-tagged.length) + ' 条文字匹配'));
    assert.match(note,/不提供原件下载/);
});

test('Everyday tasks lead to matching articles, precise anchors and real tools', () => {
    for (const [q, anchor] of [['转岗培训','practice-step'],['险肇','practice-step'],['未遂事故','practice-step'],
        ['排污许可','permit'],['自行监测','permit'],['危险废物','waste'],['危废','waste'],['环境因素','aspects'],
        ['推拉作业','push-pull'],['手推车','push-pull'],['RAPP','push-pull']]) {
        const link = run(q).find(row=>row.type === 'article');
        assert.ok(link,q);
        const [file,id] = link.href.split('#');
        assert.equal(id,anchor,q);
        assert.ok(read(file).includes('id="'+id+'"'));
        if (anchor === 'push-pull') {
            assert.equal(run(q)[0].type,'article');
            assert.match(link.title,/RAPP/);
            assert.ok(read(file).includes('https://www.hse.gov.uk/msd/pushpull/overview.htm'));
        }
    }
    for (const q of ['转岗培训','培训需求','新员工培训']) {
        assert.equal(run(q)[0].href,'tools/training-matrix.html');
        assert.ok(run(q).some(row=>row.type === 'article'));
    }
    assert.equal(run('设备变更')[0].href,'tools/moc-coach.html');
    assert.equal(run('未遂事故')[0].href,'tools/incident-learning.html');
    assert.ok(!run('MAC')[0].href.includes('#'));
});

test('AQ search, displayed status and CSV share the same reviewed record', async () => {
    const page=read('tools/regulations.html');
    const script=page.split('<script>').find(s=>s.includes('function standardNumber')).split('</script>')[0];
    const records=JSON.parse(read('data/regulations.json'));
    const elements={searchInput:{value:''},list:{},count:{}};
    const ctx={document:{getElementById:id=>elements[id],addEventListener(){}},
        fetch:async()=>({json:async()=>records}),location:{hash:'#number=aq30262026'},window:{}};
    vm.runInNewContext(script,ctx);
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(elements.searchInput.value,'AQ30262026');
    for (const q of ['AQ3026', 'AQ 3026—2026', 'aq3067-2026','ＡＱ ３０７２']) {
        const target = run(q).find(row=>row.href.startsWith('tools/regulations.html#number='));
        assert.ok(target,q);
        ctx.currentQuery=q.toLowerCase();ctx.render();
        const matches=ctx.getFilteredData(false);
        assert.equal(matches.length,1,q);
        assert.ok(elements.list.innerHTML.includes('现行有效'));
        assert.ok(elements.list.innerHTML.includes(matches[0].officialSourceUrl));
        assert.match(ctx.regulationCSV(matches),/2026-09-30","现行有效","2026-12-31"/);
    }
    assert.equal(run('ISO 14001')[0].type,'article');
});
