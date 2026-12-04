const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { chromium } = require('../automation-studio/node_modules/playwright');

const port = 4412;
const base = `http://127.0.0.1:${port}`;
const routes = ['/', '/treatments', '/treatments/general-dentistry', '/treatments/preventive-care', '/treatments/cosmetic-dentistry', '/treatments/orthodontics', '/treatments/restorative-dentistry', '/treatments/teeth-whitening', '/about', '/team', '/experience', '/book', '/faq', '/contact', '/privacy', '/not-a-page'];
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
async function imagesReady(page){await page.locator('img[src]').evaluateAll(imgs=>imgs.forEach(img=>img.loading='eager'));await page.waitForFunction(()=>[...document.querySelectorAll('img[src]')].every(img=>img.complete&&img.naturalWidth>0),{timeout:10000});}
function luminance(hex){const values=hex.replace('#','').match(/.{2}/g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*values[0]+.7152*values[1]+.0722*values[2];}
function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
async function visibleContrastFailures(page){return page.evaluate(()=>{const rgb=s=>{const m=s.match(/rgba?\(([^)]+)\)/);if(!m)return null;const a=m[1].split(/[ ,/]+/).filter(Boolean).map(Number);return a.length<3?null:a;};const lum=x=>{const a=x.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});return .2126*a[0]+.7152*a[1]+.0722*a[2];};const failures=[];for(const el of document.querySelectorAll('body *')){if(el.disabled||el.closest('[aria-hidden="true"]'))continue;const text=[...el.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE).map(n=>n.textContent.trim()).filter(Boolean).join(' ');if(!text||!el.getClientRects().length)continue;const style=getComputedStyle(el);let bg=null,node=el;while(node&&!bg){const color=rgb(getComputedStyle(node).backgroundColor);if(color&&color[3]!==0)bg=color;node=node.parentElement;}if(!bg)bg=[244,241,232];const fg=rgb(style.color);if(!fg)continue;const ratio=(Math.max(lum(fg),lum(bg))+.05)/(Math.min(lum(fg),lum(bg))+.05);const minimum=parseFloat(style.fontSize)>=24?3:4.5;if(ratio<minimum)failures.push(`${text.slice(0,35)}: ${ratio.toFixed(2)}:1`);}return failures;});}

(async () => {
  const server = spawn(process.execPath, ['server.cjs'], { cwd: __dirname, env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
  let browser;
  try {
    for (let i=0;i<40;i++) { try { const res=await fetch(base); if(res.ok) break; } catch {} await wait(150); }
    assert.equal((await fetch(base)).status, 200, 'demo server starts');
    browser = await chromium.launch({ channel: 'chrome', headless: true });
    const page = await browser.newPage({ viewport: { width:1440, height:1000 } });
    const errors=[]; const badResponses=[]; const requests=[];
    page.on('pageerror', e=>errors.push(e.message));
    page.on('response', r=>{if(r.status()>=400&&new URL(r.url()).pathname!=='/not-a-page')badResponses.push(`${r.status()} ${r.url()}`);});
    page.on('request', r=>requests.push(r.method()));
    await page.goto(base, { waitUntil:'networkidle' });
    assert.match(await page.title(), /Arollado Dental/);
    assert.equal(await page.locator('h1').first().textContent().then(t=>t.includes('Good care')), true, 'home headline renders');
    await imagesReady(page);
    await page.screenshot({path:path.join(__dirname,'test-results','arollado-home-1440.png'),fullPage:true});
    await page.screenshot({path:path.join(__dirname,'test-results','arollado-home-viewport.png')});
    await page.getByRole('link',{name:/Treatments/}).first().click();
    assert.equal(new URL(page.url()).pathname,'/treatments');
    for(const route of routes.slice(1)){
      const response=await page.goto(base+route,{waitUntil:'domcontentloaded'});
      assert.ok(await page.locator('main h1').count(),`heading renders at ${route}`);
      if(route==='/not-a-page') assert.equal(response.status(),404,'unknown routes use 404 response');
      else assert.equal(response.status(),200,`route returns 200: ${route}`);
    }
    const pageTitles=await page.evaluate(()=>({title:document.title,description:document.querySelector('meta[name="description"]').content,robots:document.querySelector('meta[name="robots"]').content}));
    assert.ok(pageTitles.description.length>30,'page descriptions are present');
    assert.match(pageTitles.robots,/noindex/,'demo remains excluded from indexing');
    assert.ok(contrast('#8b4d36','#f4f1e8')>=4.5&&contrast('#8b4d36','#ece8dd')>=4.5,'small clay accent labels meet AA contrast on light surfaces');
    assert.ok(contrast('#565f57','#e4d9c7')>=4.5,'supporting text meets AA contrast on warm panels');
    assert.ok(contrast('#1f4036','#f4f1e8')>=4.5,'brand text meets AA contrast on the paper background');
    await page.goto(base);
    await page.locator('[data-preview]').nth(1).hover();
    await page.waitForFunction(()=>document.querySelector('#treatment-preview-title').textContent==='Preventive care');
    assert.match(await page.locator('#treatment-preview-link').getAttribute('href'),/preventive-care/,'treatment preview updates its detail link');
    await page.waitForFunction(()=>document.querySelector('#treatment-image').getAttribute('srcset')?.includes('consultation-room-720.webp'));
    assert.match(await page.locator('#treatment-image').getAttribute('srcset'),/consultation-room-720\.webp/,'treatment preview uses responsive image candidates');
    await page.locator('#journey-next').click();
    assert.equal(await page.locator('.journey-title').textContent(),'A conversation first','patient journey advances');
    await page.locator('#journey-back').click();
    assert.equal(await page.locator('.journey-title').textContent(),'A simple hello','patient journey reverses');
    await page.goto(base+'/experience');
    const galleryTrigger=page.getByRole('button',{name:'Enlarge studio reception image'});
    await galleryTrigger.click();
    assert.equal(await page.locator('#gallery-dialog').evaluate(e=>e.open),true,'gallery opens as an accessible dialog');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#gallery-dialog').evaluate(e=>e.open),false,'gallery closes with Escape');
    assert.equal(await galleryTrigger.evaluate(e=>e===document.activeElement),true,'gallery restores trigger focus');
    await page.goto(base+'/faq');
    const firstQuestion=page.locator('.faq-row summary').first();
    await firstQuestion.click();
    assert.equal(await firstQuestion.locator('..').getAttribute('open'),'', 'native FAQ disclosure opens');
    await firstQuestion.click();
    assert.equal(await firstQuestion.locator('..').getAttribute('open'),null,'native FAQ disclosure closes');
    await page.goto(base+'/treatments');
    assert.equal(await page.getByRole('link',{name:/General dentistry/}).count()>0,true,'treatment overview links exist');
    for(const width of [320,390,768,1024,1440,1920]){
      await page.setViewportSize({width,height:900});
      await page.goto(base,{waitUntil:'domcontentloaded'});
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`no horizontal overflow at ${width}px`);
      await imagesReady(page);
      if(width===390) await page.screenshot({path:path.join(__dirname,'test-results','arollado-home-390.png'),fullPage:true});
    }
    for(const width of [390,768,1024,1440]){
      await page.setViewportSize({width,height:900});
      for(const route of routes){
        await page.goto(base+route,{waitUntil:'domcontentloaded'});
        assert.deepEqual(await visibleContrastFailures(page),[],`visible text contrast meets WCAG AA at ${route} / ${width}px`);
      }
    }
    for(const [width,minWidth] of [[320,44],[390,44]]){
      await page.setViewportSize({width,height:844});
      await page.goto(base+'/book');
      await page.locator('[data-treatment]').first().click();
      await page.getByRole('button',{name:'Continue'}).click();
      const targets=await page.locator('.calendar-day').first().evaluate(el=>{const r=el.getBoundingClientRect();return {width:r.width,height:r.height};});
      assert.ok(targets.width>=minWidth&&targets.height>=44,`calendar dates provide at least ${minWidth}x44px targets at ${width}px`);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`booking calendar has no overflow at ${width}px`);
    }
    await page.setViewportSize({width:390,height:844});
    await page.goto(base);
    const menu=page.locator('.menu-toggle'); await menu.click();
    assert.equal(await menu.getAttribute('aria-expanded'),'true','mobile menu opens');
    await page.keyboard.press('Escape');
    assert.equal(await menu.getAttribute('aria-expanded'),'false','Escape closes mobile menu');
    assert.equal(await menu.evaluate(el=>el===document.activeElement),true,'mobile menu returns focus to toggle');
    await menu.click();
    await page.getByRole('link',{name:/Treatments/}).first().click();
    assert.equal(new URL(page.url()).pathname,'/treatments','mobile navigation works');
    await page.goto(base+'/book?treatment=orthodontics');
    assert.equal(await page.locator('[data-treatment].selected').textContent().then(t=>t.includes('Orthodontic')),true,'treatment can be preselected');
    await page.locator('.booking-panel').screenshot({path:path.join(__dirname,'test-results','arollado-booking-step1.png')});
    await page.getByRole('button',{name:'Continue'}).click();
    const originalMonth=await page.locator('.calendar-head h3').textContent();
    await page.getByRole('button',{name:'Next month'}).click();
    assert.notEqual(await page.locator('.calendar-head h3').textContent(),originalMonth,'calendar advances one month');
    await page.getByRole('button',{name:'Previous month'}).click();
    assert.equal(await page.locator('.calendar-head h3').textContent(),originalMonth,'calendar returns to the prior month');
    const disabledDay=page.locator('.calendar-day[disabled]').first(); assert.equal(await disabledDay.isDisabled(),true,'unavailable date is disabled');
    const day=page.locator('.calendar-day.is-available').first(); assert.ok(await day.count(),'future availability exists'); await day.click();
    const time=page.locator('.time-slot').first(); assert.ok(await time.count(),'time choices appear'); await time.click();
    await page.locator('.booking-panel').screenshot({path:path.join(__dirname,'test-results','arollado-booking-calendar.png')});
    await page.getByRole('button',{name:'Continue'}).click();
    await page.getByRole('button',{name:'Continue'}).click();
    assert.equal(await page.locator('#name-error').textContent(),'Please enter your name.','inline name validation appears');
    assert.equal(await page.locator('#email-error').textContent(),'Enter a valid email address.','inline email validation appears');
    assert.equal(await page.locator('[data-error="privacy"]').textContent(),'Please acknowledge the demo privacy note.','privacy acknowledgment is required');
    await page.locator('input[name="name"]').fill('Jordan Example');
    await page.locator('input[name="email"]').fill('jordan@example.test');
    await page.locator('input[name="mobile"]').fill('+639001234567');
    await page.locator('textarea[name="message"]').fill('Please contact me in the afternoon.');
    await page.locator('input[name="privacy"]').check();
    await page.getByRole('button',{name:'Continue'}).click();
    assert.match(await page.locator('.review-list').textContent(),/jordan@example.test/,'review includes entered details');
    await page.getByRole('button',{name:'Edit'}).last().click();
    assert.equal(await page.locator('input[name="name"]').inputValue(),'Jordan Example','edit retains details');
    await page.getByRole('button',{name:'Continue'}).click();
    await page.getByRole('button',{name:'See demo confirmation'}).click();
    await page.waitForSelector('.confirmation');
    assert.match(await page.locator('.confirmation').textContent(),/No appointment was created/,'confirmation states demo status');
    assert.equal(page.url().includes('Jordan Example')||page.url().includes('jordan@example.test'),false,'patient details never appear in the URL');
    assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0,'patient details are not stored in browser storage');
    assert.equal(requests.some(x=>x==='POST'),false,'booking data is never posted');
    await page.locator('.booking-panel').screenshot({path:path.join(__dirname,'test-results','arollado-booking-confirmation.png')});
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await page.locator('.success-mark').evaluate(e=>getComputedStyle(e).animationDuration),'1e-05s','reduced motion shortens signature animation');
    await page.goto(base); await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(()=>document.activeElement.className),'skip','skip link is first keyboard target');
    assert.deepEqual(errors,[],'no browser JavaScript exceptions');
    assert.deepEqual(badResponses,[],'all requested assets return successfully');
    assert.equal((await fetch(`${base}/robots.txt`)).status,200,'robots rules are served');
    assert.equal((await fetch(`${base}/sitemap.xml`)).status,200,'sitemap is served');
    console.log(`PASS: ${routes.length} routes (including custom 404), 6 viewport widths, visible-text contrast audit at 4 breakpoints, journey/treatment interactions, gallery, FAQ, calendar, booking validation/review/edit/confirmation, no POST or storage, reduced motion, focus order, images and runtime errors.`);
  } finally {
    if(browser) await browser.close();
    server.kill();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
