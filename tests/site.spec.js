import { test, expect } from '@playwright/test';
const pages=['index','services','about','team','cases','contact','privacy','terms','disclaimer'];
for(const name of pages) test(name+' renders without overflow or broken local assets',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.url());});
 await page.goto('/'+name+'.html');await expect(page.locator('h1')).toBeVisible();
 await expect(page.locator('meta[name=robots]')).toHaveAttribute('content','noindex,nofollow');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 for(const href of await page.locator('a[href]').evaluateAll(a=>a.map(x=>x.getAttribute('href')).filter(x=>x&&!x.startsWith('#')&&!x.startsWith('https:')))){expect((await page.request.get('/'+href)).ok()).toBeTruthy();}
 expect(errors).toEqual([]);
});
test('mobile menu supports keyboard and Escape',async({page})=>{await page.setViewportSize({width:375,height:812});await page.goto('/index.html');const button=page.getByRole('button',{name:'Menu'});await expect(button).toBeVisible();await expect(page.locator('#site-nav')).toBeHidden();await button.focus();await page.keyboard.press('Enter');await expect(button).toHaveAttribute('aria-expanded','true');await expect(page.locator('#site-nav')).toBeVisible();await page.keyboard.press('Escape');await expect(button).toBeFocused();await expect(page.locator('#site-nav')).toBeHidden();});
test('reduced motion disables scan',async({page})=>{await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/index.html');expect(await page.locator('.hero-art').evaluate(el=>getComputedStyle(el,'::after').animationName)).toBe('none');});
test('no misleading enquiry form',async({page})=>{await page.goto('/contact.html');await expect(page.locator('form')).toHaveCount(0);await expect(page.getByText('Enquiries are not yet enabled')).toBeVisible();});
