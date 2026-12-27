const assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path');
const locales=require('../scripts/locales.json');
const origin='https://ziontechgroup.com';
const base=origin+'/dispatch-window-optimizer/';
const files=Object.fromEntries(Object.values(locales).map(l=>[base+l.route,fs.readFileSync(path.join(__dirname,'..',l.route||'index.html'),'utf8')]));
const workloadContracts={
  "en": {
    "href": "https://ziontechgroup.com/sla-risk-forecaster/#workload-calculator",
    "label": "Review the illustrative ticket-hours workload check"
  },
  "pt-BR": {
    "href": "https://ziontechgroup.com/sla-risk-forecaster/index-pt-br.html#workload-calculator",
    "label": "Confira a estimativa ilustrativa da carga horária dos chamados"
  },
  "es": {
    "href": "https://ziontechgroup.com/sla-risk-forecaster/index-es.html#workload-calculator",
    "label": "Consulta la estimación ilustrativa de horas de los tickets"
  },
  "fr": {
    "href": "https://ziontechgroup.com/sla-risk-forecaster/index-fr.html#workload-calculator",
    "label": "Consultez l’estimation illustrative des heures de traitement des tickets"
  },
  "de": {
    "href": "https://ziontechgroup.com/sla-risk-forecaster/index-de.html#workload-calculator",
    "label": "Beispielhafte Prüfung der geschätzten Ticketstunden ansehen"
  }
};
function checkWorkloadStatic(){
 assert.deepEqual(Object.keys(workloadContracts).sort(),Object.keys(locales).sort());
 for(const [lang,l] of Object.entries(locales)){
  const w=workloadContracts[lang];
  const html=files[base+l.route];
  const footer=html.match(/<footer>[\s\S]*?<\/footer>/)?.[0];
  assert.ok(footer,lang);
  const anchors=[...footer.matchAll(/<a\b[^>]*>[^<]*<\/a>/g)].map(x=>x[0]);
  assert.equal(anchors.length,5,lang);
  assert.match(anchors.at(-2),/\bid="dispatch-example-link"/);
  assert.equal(anchors.at(-1),'<a href="'+w.href+'" id="sla-workload-link" hreflang="'+lang+'">'+w.label+'</a>',lang);
  assert.equal((html.match(/\bid="sla-workload-link"/g)||[]).length,1,lang);
  console.log(lang+': exact native workload link and footer order OK');
 }
}
checkWorkloadStatic();
const ids=['j','t','w'];
const cases=[
  [['60','8','4'],80,75,4,'4'],
  [['70','10','4'],100,70,5,'6'],
  [['71','10','4'],100,71,4,'4'],
  [['90','10','4'],100,90,4,'4'],
  [['91','10','4'],100,91,3,'2'],
  [['0','5','6'],33,0,5,'6'],
];
async function main(){
  const {chromium}=require('playwright');
  const browser=await chromium.launch();
  try{
    for(const width of [390,1366])for(const [lang,l] of Object.entries(locales)){
      const page=await browser.newPage({viewport:{width,height:768}});
      const seen=[];
      const workload=workloadContracts[lang];
      const workloadDoc=workload.href.split('#')[0];
      const dispatch=origin+'/smart-dispatch-optimizer/'+l.route;
      const directory=lang==='en'?origin+'/apps/':origin+'/zion-app-network/directory-'+l.catalog+'.html';
      await page.route('**/*', req=>{
        const u=req.request().url();
        seen.push([req.request().method(),u]);
        if(req.request().method()!=='GET')return req.abort();
        if(files[u])return req.fulfill({contentType:'text/html; charset=utf-8',body:files[u]});
        if(u===directory)return req.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><h1>Directory fixture</h1></html>'});
        if(u===workloadDoc)return req.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+workloadDoc+'"></head><main><h2 id="workload-calculator" tabindex="-1">Illustrative workload fixture</h2></main></html>'});
        if(u===dispatch)return req.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><h2 id="dispatch-example" tabindex="-1">Dispatch example fixture</h2></html>'});
        return req.abort();
      });
      assert.equal((await page.goto(base+l.route+'#window-estimate')).status(),200);
      await page.waitForFunction(()=>document.activeElement?.id==='window-estimate');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),base+l.route);
      assert.equal(await page.locator('nav a[aria-current=page]').getAttribute('lang'),lang);
      assert.equal(await page.locator('form,input:not([type=number]),iframe,script[src]').count(),0);
      assert.equal(await page.locator('#out').innerText(),'');
      assert.equal(await page.locator('#out').getAttribute('role'),'status');
      const example=page.locator('section[aria-labelledby="window-overlap-example"]');
      assert.equal(await example.getByRole('heading',{level:2}).innerText(),l.overlapTitle);
      assert.equal(await example.locator('p').innerText(),l.overlapBody);
      assert.match(l.overlapBody,/\b80\b/);
      assert.match(l.overlapBody,/\b75\s*%/);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),true);
      for (const id of [...ids,'estimate']){
        await page.keyboard.press('Tab');
        assert.equal(await page.locator(':focus').getAttribute('id'),id);
      }
      const count=seen.length;
      for (const [i,[values,capacity,util,band,hours]] of cases.entries()){
        if (i) for(const [n,v] of values.entries())await page.locator('#'+ids[n]).fill(v);
        else assert.deepEqual(await Promise.all(ids.map(id=>page.locator('#'+id).inputValue())),values);
        await page.locator('#estimate').press(i%2?'Space':'Enter');
        const r=l.results;
        assert.equal(await page.locator('#out').innerText(),r[0]+': '+capacity+' '+r[1]+'\n'+r[2]+': '+util+(l.percentSep??'')+'% · '+r[band]+'\n'+r[6]+': '+hours+' '+r[7]);
        assert.equal(await page.locator(':focus').getAttribute('id'),'estimate');
      }
      assert.equal(seen.length,count);
      await page.keyboard.press('Tab');assert.equal(await page.locator(':focus').getAttribute('href'),directory);
      await page.keyboard.press('Tab');assert.equal(await page.locator(':focus').getAttribute('href'),'https://github.com/Zion-support/dispatch-window-optimizer');
      await page.keyboard.press('Tab');assert.equal(await page.locator(':focus').getAttribute('href'),origin+'/field-tech-scheduler/');
      assert.equal(await page.locator(':focus').getAttribute('hreflang'),'en');
      await page.keyboard.press('Tab');assert.equal(await page.locator(':focus').getAttribute('id'),'dispatch-example-link');
      assert.equal(await page.locator(':focus').getAttribute('href'),dispatch+'#dispatch-example');
      assert.equal(await page.locator(':focus').getAttribute('hreflang'),lang);
      assert.equal(await page.locator(':focus').innerText(),l.dispatchExample);
      await Promise.all([page.waitForURL(dispatch+'#dispatch-example'),page.keyboard.press('Enter')]);
      await page.waitForFunction(()=>document.activeElement?.id==='dispatch-example');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      await page.goBack();await page.waitForURL(base+l.route+'#window-estimate');
      await page.locator('#directory-return').focus();
      await Promise.all([page.waitForURL(directory),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      await page.goBack();await page.waitForURL(base+l.route+'#window-estimate');
      for (const [k,v] of Object.entries(locales)){
        assert.equal(await page.locator('nav a[hreflang="'+k+'"]').evaluate(el=>el.href),base+v.route);
        assert.equal(await page.locator('link[rel=alternate][hreflang="'+k+'"]').getAttribute('href'),base+v.route);
      }
      const [next,k]=Object.entries(locales).find(([key])=>key!==lang);
      await Promise.all([page.waitForURL(base+k.route),page.locator('nav a[hreflang="'+next+'"]').press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),next);
      assert(seen.every(([method,url])=>method==='GET'&&(files[url]||url===directory||url===dispatch)));
      await page.goto(base+l.route+'#window-overlap-example');
      await page.waitForFunction(()=>document.activeElement?.id==='window-overlap-example');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').getAttribute('id'),'directory-return');
      console.log(lang+' '+width+'px: fictional slot-overlap example is readable with native fragment focus and unchanged tab order');
      await page.locator('#dispatch-example-link').press('Tab');
      assert.equal(await page.locator('#sla-workload-link:focus').count(),1);
      assert.equal(await page.locator('#sla-workload-link').getAttribute('href'),workload.href);
      assert.equal(await page.locator('#sla-workload-link').getAttribute('hreflang'),lang);
      assert.equal(await page.locator('#sla-workload-link').innerText(),workload.label);
      await Promise.all([page.waitForURL(workload.href),page.keyboard.press('Enter')]);
      await page.waitForFunction(()=>document.activeElement?.id==='workload-calculator');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),workloadDoc);
      assert(seen.every(([method,url])=>method==='GET'&&(files[url]||url===directory||url===dispatch||url===workloadDoc)));
      console.log(lang+' '+width+'px: native workload Tab/Enter and section focus fixture OK');
      await page.close();
      console.log(lang+' '+width+'px: 6 fictional numeric cases; keyboard, language switch, same-language example and directory passed');
    }
  } finally {await browser.close();}
}
if(!process.argv.includes('--static-only'))main().catch(e=>{console.error(e);process.exitCode=1;});
