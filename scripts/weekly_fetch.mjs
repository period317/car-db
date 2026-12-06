// 주간 감시 페이지 일괄 읽기(읽기 전용). data/watch_pages.json 의 전 페이지를 설치된 Chrome 으로 열어
// innerText(.txt)와 textContent(.tc.txt)를 data/weekly_raw/<날짜>/ 에 저장한다. 폼 제출·로그인 없음.
// 실행: node scripts/weekly_fetch.mjs [YYYY-MM-DD]
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
const pwPath = path.join(process.env.APPDATA, 'npm/node_modules/@playwright/mcp/node_modules/playwright-core');
const { chromium } = require(pwPath);
import { fileURLToPath } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const day = process.argv[2] || new Date().toISOString().slice(0, 10);
const out = path.join(root, 'data/weekly_raw', day);
fs.mkdirSync(out, { recursive: true });
const watch = JSON.parse(fs.readFileSync(path.join(root, 'data/watch_pages.json'), 'utf8'));
const jobs = [];
for (const b of watch.brands) for (const u of [...(b.event_list || []), ...(b.benefit_pages || [])]) jobs.push({ bid: b.brand_id, u });
const seen = new Set();
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const ctx = await browser.newContext({ locale: 'ko-KR', viewport: { width: 1400, height: 1000 } });
const index = [];
for (const j of jobs) {
  const url = new URL(j.u);
  let slug = j.bid + '_' + url.pathname.replace(/[^A-Za-z0-9]/g, '-');
  if (j.bid.endsWith('_finance')) slug = j.bid + '_' + url.hostname.replace(/^www\./, '').replace(/[^A-Za-z0-9]/g, '-') + url.pathname.replace(/[^A-Za-z0-9]/g, '-');
  if (seen.has(slug)) continue; seen.add(slug);
  const page = await ctx.newPage();
  let status = '', txt = '', tc = '';
  try {
    const r = await page.goto(j.u, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(6000);
    for (let i = 0; i < 6; i++) { await page.mouse.wheel(0, 1500); await page.waitForTimeout(400); }
    status = `http ${r ? r.status() : '?'} final ${page.url().split('?')[0]}`;
    txt = await page.evaluate(() => document.body.innerText);
    tc = await page.evaluate(() => document.body.textContent.replace(/\s+/g, ' '));
  } catch (e) { status = 'ERR ' + String(e.message).split('\n')[0]; }
  fs.writeFileSync(path.join(out, slug + '.txt'), `# url: ${j.u}\n# status: ${status}\n---\n${txt}`);
  fs.writeFileSync(path.join(out, slug + '.tc.txt'), tc);
  index.push({ bid: j.bid, u: j.u, slug, status, len: txt.length });
  console.log(j.bid, status.slice(0, 30), txt.length);
  await page.close();
}
fs.writeFileSync(path.join(out, '_index.json'), JSON.stringify(index, null, 1));
await browser.close();
