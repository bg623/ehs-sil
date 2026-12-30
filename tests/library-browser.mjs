import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Reuse the existing homepage and PMM discovery browser job and its static test server.
export async function checkLibrary(browser, base, out) {
    const { tools } = JSON.parse(readFileSync(new URL('../data/tools.json', import.meta.url), 'utf8'));
    const files = tools.filter(t => !/\.html?$/i.test(t.path));
    const health = files.filter(t => t.category === '职业健康' || t.tags.includes('职业健康'));
    const ergo = files.filter(t => t.category === '人体工学');
    for (const [width, height] of [[1363,936], [390,844], [320,680], [768,1024], [1440,900]]) {
        const context = await browser.newContext({viewport:{width,height}, reducedMotion:'reduce'});
        try {
            const page = await context.newPage();
            page.setDefaultTimeout(7500);
            const errors = [];
            page.on('pageerror', e => errors.push(e.message));
            await page.route('**/*', route => new URL(route.request().url()).origin === new URL(base).origin
                ? route.continue() : route.abort());
            async function inspect(name) {
                await page.evaluate(() => document.fonts.ready);
                if (width === 1363 || width === 390)
                    await page.screenshot({path:out + '/' + name + '-' + width + '.png', animations:'disabled'});
                const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
                assert.ok(overflow <= 1, name + ' overflow at ' + width + 'px by ' + overflow + 'px');
            }
            async function checkMenu() {
                if (width > 920) return;
                const toggle = page.locator('.site-shell-header .nav-toggle');
                assert.ok((await toggle.locator('span').first().boundingBox()).height >= 2);
                await toggle.click();
                const group = page.locator('[data-nav-section="tools"]');
                await group.locator('button').first().click();
                await group.locator('a[href$="training-matrix.html"]').waitFor();
                await toggle.click();
                assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
            }
            await page.goto(base + '/index.html');
            await inspect('home');
            await page.locator('#value').evaluate(el => window.scrollTo(0,el.getBoundingClientRect().top + scrollY - 100));
            await inspect('picks');
            assert.ok((await page.locator('#value h3').first().boundingBox()).width > 125);
            const investigate = page.locator('[data-open-task="learning"]');
            if (await investigate.isVisible()) {
                await investigate.click();
                await page.locator('#task-panel-learning a[href="tools/incident-learning.html"]').waitFor();
                assert.equal(await page.locator('#task-tab-learning').getAttribute('aria-selected'), 'true');
            }
            await page.goto(base + '/articles/index.html');
            await inspect('articles');
            await checkMenu();
            if (width <= 760) assert.ok((await page.locator('#articleSearch').boundingBox()).width > width * 0.8);
            await page.locator('[data-area-link=health]').click();
            await page.locator('[data-area-link=health][aria-current=true]').waitFor();
            assert.ok(await page.locator('li[data-area=health] a[href*="mac-manual"]').isVisible());
            await page.locator('.library-reset').click();
            await page.locator('#articleSearch').fill('培训矩阵');
            await page.locator('.library-list a[href*="ehs-training-matrix"]').click();
            await page.locator('.site-shell-header').waitFor();
            await inspect('reading');
            await checkMenu();
            await page.locator('.read-practice a').click();
            await page.waitForURL('**/tools/training-matrix.html*');
            await page.goto(base + '/topics/process-safety.html');
            await inspect('topic');
            await page.goto(base + '/topics/chemical-safety-management.html');
            await inspect('chemicals');
            await page.goto(base + '/tools/index.html');
            const occupational = page.locator('#categoryFilters [data-filter="职业健康"]');
            await occupational.waitFor();
            await inspect('tools');
            await checkMenu();
            assert.equal(await page.locator('.library-top .tool-feedback-link').count(), 0);
            await occupational.click();
            assert.equal(await occupational.locator('small').innerText(), String(health.length));
            assert.ok((await page.locator('#resultCount').innerText()).includes(health.length + ' / ' + files.length));
            await page.locator('#searchInput').fill('MAC');
            assert.equal(await page.locator('#toolsGrid li').count(), health.filter(t => t.tags.includes('MAC')).length);
            await inspect('mac');
            await page.locator('#resetFilters').click();
            await page.locator('#showMore').click();
            assert.equal(await page.locator('#toolsGrid li').count(), 60);
            await page.locator('.library-select').selectOption('人体工学');
            assert.equal(await page.locator('#toolsGrid li').count(), ergo.length);
            await page.locator('#resetFilters').click();
            await page.locator('#searchInput').fill('PMM');
            assert.ok(await page.locator('#online-pmm').isVisible());
            assert.ok(!await page.locator('#online-moc').isVisible());
            await page.goto(base + '/articles/mac-manual-handling-assessment-guide.html');
            await page.locator('a[href*="#ergonomics"]').first().click();
            await page.locator('#toolsGrid li').first().waitFor();
            assert.equal(await page.locator('#toolsGrid li').count(), ergo.length);
            await inspect('ergonomics');
            assert.deepEqual(errors, []);
            console.log('Library passed', width, health.length, 'health records,', ergo.length, 'ergonomic records');
        } finally {
            await context.close();
        }
    }
}
