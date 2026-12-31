/* One entry point for the public catalogs. No search terms leave this page. */
(function () {
    'use strict';
    const kinds = { all: '全部', tool: '工具', article: '文章', file: '资料索引' };
    const aliases = {
        'jsa-tool.html': '工作安全分析 作业风险分析',
        'incident-learning.html': '事件调查 事故学习 未遂事件 根因分析 未遂事故 险肇 虚惊事件 险些出事',
        'training-matrix.html': '岗位培训 能力矩阵 培训计划 培训需求 新员工培训 新入职培训 转岗培训 复岗培训 岗前培训',
        'moc-coach.html': '设备变更 人员变更 工艺变更 临时变更 变更评估 变更管理',
        'compliance-identification.html': '法规辨识 法律法规 合规',
        'chemical-reactivity-matrix.html': '化学品相容性 不相容 SDS',
        'scenario-workbench.html': '事故模拟 后果模拟',
        'ehs-glossary.html': '双语 词汇 英语',
        'mac-manual-handling-assessment-guide.html': '人体工学 工效学 manual handling',
        'iso-14001-environmental-management-system-12-elements-guide.html': '环境体系 ISO14001 EMS',
        'near-miss-risk-observation-actual-incident-classification-guide.html': 'near miss 事故分类',
        'ehs-training-matrix-development-guide.html': '岗位培训 能力矩阵 培训计划'
    };
    // Additional destinations in the task and methods menus, outside .online-list.
    const extraTools = [
        ['regulations', '法规与标准导航', '查找中国与国际官方来源', '合规 法规查询'],
        ['bbs-tool', 'BBS 行为安全观察', '记录现场观察与反馈', '安全行为'],
        ['rca-tool', '5Why 与鱼骨图', '整理原因和验证线索', 'RCA 根因分析 五问法 5个为什么'],
        ['fmea-tool', 'FMEA 失效模式与影响分析', '会员工具 · 失效模式分析'],
        ['what-if-tool', 'What-If 假设分析', '会员工具 · 场景分析'],
        ['tripod-beta-tool', 'Tripod Beta 事故分析', '会员工具 · 屏障分析'],
        ['apollo-rca-tool', 'Apollo RCA 根源分析', '会员工具 · 原因分析']
    ].map(([file, title, meta, keywords='']) => ({type:'tool', title, meta, keywords,
        href:'tools/' + file + '.html'}));
    function withExtras(rows) {
        const urls = new Set(rows.map(row => row.href));
        return rows.concat(extraTools.filter(row => !urls.has(row.href)));
    }
    const normalize = value => String(value).normalize('NFKC').toLowerCase().replace(/[\s\-‐‑–—]+/g, '');

    function catalogRows(type, anchors) {
        const rows = [];
        for (const link of anchors) {
            const file = link.getAttribute('href');
            if (!/^[\w-]+\.html$/i.test(file)) continue;
            const title = link.querySelector('strong')?.textContent.trim();
            if (!title) continue;
            const article = type === 'article';
            const meta = article ? link.querySelector('span').textContent.trim() :
                link.querySelector('small').textContent.trim();
            const topics = article ? link.closest('li').dataset.topics : '';
            rows.push({
                type, title, meta, groups: article ? [meta] : [], href: (article ? 'articles/' : 'tools/') + file,
                keywords: [topics, aliases[file]].join(' '),
                mac: file === 'mac-manual-handling-assessment-guide.html'
            });
        }
        if (!rows.length) throw new Error('Empty catalog');
        return rows;
    }
    function resourceRows(data) {
        return data.tools.filter(t => !/\.html?(?:[?#]|$)/i.test(t.path)).map(t => ({
            type: 'file', title: t.name, meta: t.category + ' · ' + t.format.toUpperCase(),
            groups: [t.category, ...t.tags],
            keywords: [t.description, ...t.tags].join(' '), mac: t.tags.includes('MAC'),
            href: 'tools/index.html#record=' + encodeURIComponent(t.name)
        }));
    }
    function prepare(rows) {
        return rows.map(row => ({...row, name: normalize(row.title),
            groups: (row.groups || []).map(normalize),
            text: normalize([row.title, row.meta, row.keywords].join(' '))}));
    }
    // Point specific questions to the relevant passage. Never relabel a guide as an online tool.
    const passages = [
        ['mac-manual-handling-assessment-guide.html', /推拉|推车|rapp/, 'push-pull', '推拉作业如何评估？搬箱用 MAC，推车看 RAPP'],
        ['iso-14001-environmental-management-system-12-elements-guide.html', /排污许可|自行监测|环保台账|废水/, 'permit', '排污许可与自行监测 · 从一个排口到一行台账'],
        ['iso-14001-environmental-management-system-12-elements-guide.html', /危废|危险废物/, 'waste', '危险废物委外 · 核对接收单位和转移记录'],
        ['iso-14001-environmental-management-system-12-elements-guide.html', /环境因素/, 'aspects', '环境因素、影响与风险 · 设备清洗示例'],
        ['ehs-training-matrix-development-guide.html', /转岗/, 'practice-step', '转岗培训 · 如何确认操作员能独立工作？'],
        ['near-miss-risk-observation-actual-incident-classification-guide.html', /险肇|未遂事故|虚惊|险些出事/, 'practice-step', '未遂事件怎么分？对照七类现场场景']
    ];
    function destination(row, key) {
        if (row.type !== 'article') return row;
        const passage = passages.find(([file, pattern]) => row.href === 'articles/' + file && pattern.test(key));
        if (!passage) return row;
        return {...row, href: row.href + '#' + passage[2], title: passage[3], meta: row.meta + ' · 文内段落'};
    }
    function search(rows, query) {
        const key = normalize(query);
        if (!key) return [];
        const terms = query.trim().split(/\s+/).map(normalize).filter(Boolean);
        const exactMac = key === 'mac' || terms.includes('mac');
        const matches = [];
        for (const row of rows) {
            if (exactMac && !row.mac) continue;
            if (key !== 'mac' && !terms.every(t => row.text.includes(t))) continue;
            const priority = row.name === key ? 0 : row.groups.includes(key) ? 1 :
                row.name.includes(key) ? 2 : 3;
            matches.push({row, priority});
        }
        if (/^(aq|gb|gbt|gbz|hj|tsg|iso|iec|nfpa)\d{2,12}$/.test(key.replace('/', ''))) {
            const number = key.replace('/', '');
            const target = rows.find(row=>row.href === 'tools/regulations.html');
            if (target) matches.push({row: {...target, title:'在法规导航中查询 ' + number.toUpperCase(),
                meta:'按编号查询 · 收录情况以导航结果为准', href:target.href + '#number=' + number}, priority:4});
        }
        // A task can have a tool and a guide. Keep both above filenames.
        const group = {tool: 0, article: 1, file: 2};
        const order = item => item.priority === 4 ? 1.5 : group[item.row.type];
        return matches.sort((a,b) => order(a) - order(b) ||
            a.priority - b.priority).map(entry => destination(entry.row, key));
    }
    function resultSummary(results, query) {
        const files = results.filter(row => row.type === 'file');
        if (!files.length) return '找到 ' + results.length + ' 条';
        const key = normalize(query);
        const exact = files.filter(row => row.groups.includes(key)).length;
        if (exact && exact < files.length) {
            return '资料中有 ' + exact + ' 条分类或标签相符，另有 ' + (files.length - exact) +
                ' 条文字匹配。仅查索引，不提供原件下载。';
        }
        return '找到 ' + results.length + ' 条 · 资料索引仅用于查找，不提供原文件下载。';
    }
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = {catalogRows, resourceRows, withExtras, prepare, search, resultSummary};
        return;
    }

    const get = name => document.getElementById('finder-' + name);
    const dialog = document.getElementById('field-finder');
    if (!dialog?.showModal) return;
    const input = get('query');
    const filters = get('filters');
    const list = get('items');
    const more = get('more');
    const pageSize = 12;
    let active = 'all';
    let rows = prepare(extraTools);
    let results = [];
    let loading = false;
    let attempted = false;
    const node = (tag, text) => {
        const el = document.createElement(tag);
        if (text !== undefined) el.textContent = text;
        return el;
    };
    const counts = {};
    for (const [type, name] of Object.entries(kinds)) {
        const button = node('button', name);
        button.type = 'button';
        button.dataset.kind = type;
        counts[type] = node('span');
        button.append(counts[type]);
        button.onclick = () => { active = type; render(); };
        filters.append(button);
    }

    function appendResults() {
        const start = list.childElementCount;
        for (const row of results.slice(start, start + pageSize)) {
            const li = node('li');
            const a = node('a');
            a.href = row.href;
            a.dataset.kind = row.type;
            const detail = node('span');
            detail.append(node('strong', row.title), node('small', row.meta));
            const arrow = node('i', '→');
            arrow.setAttribute('aria-hidden', 'true');
            a.append(node('b', kinds[row.type]), detail, arrow);
            li.append(a);
            list.append(li);
        }
        more.hidden = list.childElementCount >= results.length;
        if (start) list.children[start]?.firstChild.focus();
    }

    function render() {
        const matches = search(rows, input.value);
        const blank = !normalize(input.value);
        if (active !== 'all' && !matches.some(row => row.type === active)) active = 'all';
        for (const button of filters.children) {
            const type = button.dataset.kind;
            const total = type === 'all' ? matches.length : matches.filter(row => row.type === type).length;
            counts[type].textContent = total;
            button.setAttribute('aria-pressed', String(type === active));
            button.disabled = !total && type !== 'all';
        }
        filters.hidden = !matches.length;
        results = active === 'all' ? matches : matches.filter(row => row.type === active);
        get('status').textContent = loading ? '正在读取站内目录…' :
            blank ? '输入想做的工作，或选一个常用关键词。' :
            !matches.length ? '没有找到匹配项。试试更短的关键词，或浏览下方目录。' :
            resultSummary(results, input.value);
        list.replaceChildren();
        get('scroll').scrollTop = 0;
        appendResults();
    }
    async function read(type, url) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 9000);
        try {
            const response = await fetch(url, {signal: controller.signal, credentials: 'omit'});
            if (!response.ok) throw new Error('Catalog unavailable');
            if (type === 'file') return resourceRows(await response.json());
            // Only inspect inert nodes. Never insert downloaded markup into the page.
            const template = document.createElement('template');
            template.innerHTML = await response.text();
            return catalogRows(type, template.content.querySelectorAll(type === 'tool' ?
                '.online-list a' : '.library-list li[data-area] a'));
        } finally { clearTimeout(timer); }
    }

    async function load() {
        if (loading) return;
        loading = attempted = true;
        get('warn').hidden = true;
        render();
        const sources = {tool:'tools/index.html', article:'articles/index.html', file:'data/tools.json?v=20261230'};
        const keys = Object.keys(sources);
        const failed = [];
        const combined = [];
        await Promise.all(keys.map(async type => {
            let entries;
            try { entries = await read(type, sources[type]); }
            catch (_) { failed.push(kinds[type]); return; }
            combined.push(...entries);
            rows = prepare(withExtras(combined));
            render();
        }));
        if (failed.length === keys.length) rows = prepare(extraTools);
        loading = false;
        if (failed.length) {
            get('warn').querySelector('span').textContent = failed.join('、') + '暂时无法载入。';
            get('warn').hidden = false;
        }
        render();
    }

    function open() {
        if (dialog.open) return;
        dialog.showModal();
        input.focus();
        input.select();
        if (!attempted) load();
    }
    get('open').hidden = false;
    get('open').onclick = open;
    get('close').onclick = () => dialog.close();
    get('warn').querySelector('button').onclick = load;
    more.onclick = appendResults;
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const r = dialog.getBoundingClientRect();
        if (event.clientX < r.left || event.clientX > r.right ||
            event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
    input.addEventListener('input', () => { active = 'all'; render(); });
    input.addEventListener('keydown', event => {
        if (event.isComposing || event.keyCode === 229) return;
        if (event.key === 'Enter' && !loading) {
            event.preventDefault();
            list.querySelector('a')?.click();
        }
        if (event.key === 'ArrowDown') { event.preventDefault(); list.querySelector('a')?.focus(); }
    });
    list.addEventListener('keydown', event => {
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
        event.preventDefault();
        const item = event.target.closest('li');
        if (event.key === 'ArrowUp') (item.previousElementSibling?.firstChild || input).focus();
        else if (item.nextElementSibling) item.nextElementSibling.firstChild.focus();
        else if (!more.hidden) more.focus();
    });
    dialog.querySelectorAll('.finder-examples button').forEach(button => {
        button.onclick = () => { active = 'all'; input.value = button.textContent; input.focus(); render(); };
    });
    document.addEventListener('keydown', event => {
        if (event.key !== '/' || event.isComposing || event.ctrlKey || event.altKey || event.metaKey ||
            event.target.isContentEditable || event.target.closest('input,textarea,select,dialog') ||
            document.querySelector('dialog[open]')) return;
        event.preventDefault();
        open();
    });
})();
