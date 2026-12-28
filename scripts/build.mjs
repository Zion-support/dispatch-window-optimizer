import {readFileSync, writeFileSync} from 'node:fs';

const locales = JSON.parse(readFileSync(new URL('./locales.json', import.meta.url), 'utf8'));
const origin = 'https://ziontechgroup.com';
const base = origin + '/dispatch-window-optimizer/';
const repo = 'https://github.com/Zion-support/dispatch-window-optimizer';
const esc = value => value.replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const link = (href, label, attributes = '') => '<a href="'+href+'"'+attributes+'>'+esc(label)+'</a>';
const css = 'body{font-family:system-ui,sans-serif;background:#0d1117;color:#e6edf3;max-width:720px;margin:auto;padding:clamp(1rem,4vw,2rem);line-height:1.55}h1,a{color:#8dc7ff}nav{display:flex;flex-wrap:wrap;gap:.35rem 1rem}nav [aria-current]{font-weight:700}a:focus-visible,input:focus-visible,button:focus-visible{outline:3px solid #a4d7ff;outline-offset:3px}.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,11rem),1fr));gap:.75rem}.fields label{display:flex;flex-direction:column;gap:.35rem}.fields input{padding:.5rem;width:8rem;max-width:100%;box-sizing:border-box}button{margin-top:1rem;background:#1f6feb;color:#fff;border:0;padding:.6rem 1rem;border-radius:8px}#out:not(:empty){margin-top:1rem;background:#161b22;padding:1rem;border-radius:8px;white-space:pre-wrap;overflow-wrap:anywhere}footer{margin-top:1rem}';

for (const [lang, l] of Object.entries(locales)) {
  const alternates = Object.entries(locales).map(([key, value]) =>
    '<link rel="alternate" hreflang="'+key+'" href="'+base+value.route+'">');
  const navigation = Object.entries(locales).map(([key, value]) =>
    link('./'+value.route, value.name, ' lang="'+key+'" hreflang="'+key+'"'+(key===lang?' aria-current="page"':'')));
  const fields = [['j','60'],['t','8'],['w','4']].map(([id, value], index) =>
    '<label for="'+id+'">'+esc(l.labels[index])+'<input id="'+id+'" type="number" value="'+value+'"></label>');
  const directory = lang === 'en' ? origin + '/apps/' : origin + '/zion-app-network/directory-' + l.catalog + '.html';
  const workload = origin + '/sla-risk-forecaster/' + l.route + '#workload-calculator';
  const dispatch = origin + '/smart-dispatch-optimizer/' + l.route + '#dispatch-example';
  const visitCase = origin + '/technician-scheduler-ai/' + (lang === 'en' ? '' : l.catalog + '/');
  const survey = origin + '/zion-ai-site-survey-planner/' + l.route + '#visit-checklist';
  const serialized = JSON.stringify([...l.results, l.percentSep ?? '']).replace(/</g,'\\u003c');
  const script = [
    'const copy = '+serialized+';',
    "function go(){const g=id=>+document.getElementById(id).value;",
    "const cap=g('t')*40/g('w'),util=Math.round(g('j')/cap*100);",
    "const [capacity,windows,used,high,medium,low,example,hours,percentSep]=copy;",
    "document.getElementById('out').textContent=capacity+': '+Math.round(cap)+' '+windows+'\\n'+used+': '+util+percentSep+'% · '+(util>90?high:util>70?medium:low)+'\\n'+example+': '+(util>90?'2':util>70?'4':'6')+' '+hours;",
    "}"
  ].join('\n');
  const html = [
    '<!DOCTYPE html>', '<html lang="'+lang+'">', '<head>', '<meta charset="UTF-8">',
    '<title>'+esc(l.title)+' | Zion Tech Group</title>',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    '<meta name="description" content="'+esc(l.lead)+'">',
    '<link rel="canonical" href="'+base+l.route+'">', ...alternates,
    '<link rel="alternate" hreflang="x-default" href="'+base+'">', '<style>'+css+'</style>',
    '</head>', '<body>',
    '<header><h1>'+esc(l.title)+'</h1><nav aria-label="'+esc(l.langLabel)+'">'+navigation.join('')+'</nav></header>',
    '<main><p>'+esc(l.lead)+'</p><p>'+esc(l.limits)+'</p><p>'+esc(l.sample)+'</p>',
    '<section aria-labelledby="window-estimate"><h2 id="window-estimate" tabindex="-1">'+esc(l.estimateTitle)+'</h2>',
    '<p id="capacity-note">'+esc(l.capacityNote)+'</p>',
    '<p id="estimate-help">'+esc(l.hint)+'</p>',
    '<div class="fields" aria-describedby="capacity-note estimate-help">'+fields.join('')+'</div>',
    '<button id="estimate" type="button" onclick="go()">'+esc(l.action)+'</button>',
    '<div id="out" role="status" aria-live="polite"></div></section>',
    '<section aria-labelledby="window-overlap-example"><h2 id="window-overlap-example" tabindex="-1">'+esc(l.overlapTitle)+'</h2><p>'+esc(l.overlapBody)+'</p></section></main>',
    '<footer><p>'+link(directory, l.directory, ' id="directory-return" hreflang="'+lang+'"')+' · '+link(repo,l.source)+' · '+link(origin+'/field-tech-scheduler/',l.scheduler,' hreflang="en"')+'</p><p>'+link(dispatch,l.dispatchExample,' id="dispatch-example-link" hreflang="'+lang+'"')+'</p><p>'+link(workload,l.slaWorkload,' id="sla-workload-link" hreflang="'+lang+'"')+'</p><p>'+link(visitCase,l.visitCase,' id="visit-case-link" lang="'+lang+'" hreflang="'+lang+'" aria-describedby="visit-case-note"')+'</p><p id="visit-case-note">'+esc(l.visitCaseNote)+'</p><p id="travel-case">'+esc(l.travelCase)+'</p><p>'+link(survey,l.surveyLink,' id="survey-access-link" lang="'+lang+'" hreflang="'+lang+'" aria-describedby="travel-case"')+'</p></footer>',
    '<script>'+script+'</script>', '</body>', '</html>', '',
  ].join('\n');
  const file = new URL('../'+(l.route || 'index.html'), import.meta.url);
  if (process.argv.includes('--check')) {
    if (readFileSync(file,'utf8') !== html) throw new Error('Regenerate '+file.pathname);
  } else writeFileSync(file, html);
}
