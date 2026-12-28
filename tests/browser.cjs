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
const visitContracts={
  "en": {
    "href": "https://ziontechgroup.com/technician-scheduler-ai/",
    "label": "Review a fictional 70-minute visit window",
    "note": "The separate case allocates 55 minutes to work and 15 to testing. Weekly capacity does not confirm a specific visit. This link does not transfer estimates, book or authorize a visit."
  },
  "pt-BR": {
    "href": "https://ziontechgroup.com/technician-scheduler-ai/pt/",
    "label": "Revisar uma janela fictícia de visita de 70 minutos",
    "note": "O caso separado destina 55 minutos para o serviço e 15 para os testes. A capacidade semanal não confirma uma visita específica. Este link não transfere estimativas, agenda nem autoriza uma visita."
  },
  "es": {
    "href": "https://ziontechgroup.com/technician-scheduler-ai/es/",
    "label": "Revisar una franja ficticia de visita de 70 minutos",
    "note": "El caso separado asigna 55 minutos al trabajo y 15 a las pruebas. La capacidad semanal no confirma una visita concreta. Este enlace no transfiere estimaciones, programa ni autoriza una visita."
  },
  "fr": {
    "href": "https://ziontechgroup.com/technician-scheduler-ai/fr/",
    "label": "Examiner un créneau d’intervention fictif de 70 minutes",
    "note": "Le cas distinct prévoit 55 minutes de travail et 15 de tests. La capacité hebdomadaire ne confirme pas une intervention précise. Ce lien ne transfère aucune estimation, ne réserve ni n’autorise une intervention."
  },
  "de": {
    "href": "https://ziontechgroup.com/technician-scheduler-ai/de/",
    "label": "Fiktives Einsatzzeitfenster von 70 Minuten prüfen",
    "note": "Das separate Beispiel sieht 55 Minuten für die Arbeit und 15 für Tests vor. Die Wochenkapazität bestätigt keinen bestimmten Einsatz. Dieser Link überträgt keine Schätzwerte, bucht und genehmigt keinen Einsatz."
  }
};
const capacityContracts={
  "en": [
    "Estimate theoretical weekly capacity in service-window equivalents and the share of that capacity planned jobs would use.",
    "The estimate assumes all 40 hours per technician are usable for service: travel, breaks and administrative work are not deducted. The displayed capacity is rounded to the nearest whole number, while utilization uses the unrounded value. For example, 40 ÷ 16 = 2.5 is displayed as 3, not three complete bookable windows. The suggested 2-, 4- or 6-hour window is illustrative, not an SLA or booking."
  ],
  "pt-BR": [
    "Estime a capacidade semanal teórica em equivalentes de janelas de atendimento e a parcela que os chamados planejados ocupariam.",
    "A estimativa pressupõe que todas as 40 horas por técnico estejam disponíveis para atendimento: deslocamentos, pausas e tarefas administrativas não são descontados. A capacidade exibida é arredondada para o inteiro mais próximo, enquanto a utilização usa o valor sem arredondamento. Por exemplo, 40 ÷ 16 = 2,5 aparece como 3, não como três janelas completas que podem ser agendadas. A janela sugerida de 2, 4 ou 6 horas é ilustrativa, não um SLA nem um agendamento."
  ],
  "es": [
    "Estime la capacidad semanal teórica en equivalentes de franjas de atención y qué parte ocuparían los trabajos previstos.",
    "La estimación supone que las 40 horas por técnico están disponibles para el servicio: no descuenta desplazamientos, pausas ni tareas administrativas. La capacidad mostrada se redondea al entero más próximo, mientras que la utilización usa el valor sin redondear. Por ejemplo, 40 ÷ 16 = 2,5 se muestra como 3, no como tres franjas completas que se puedan reservar. La franja sugerida de 2, 4 o 6 horas es orientativa, no un SLA ni una reserva."
  ],
  "fr": [
    "Estimez la capacité hebdomadaire théorique en équivalents de créneaux d’intervention et la part qu’occuperaient les interventions prévues.",
    "L’estimation suppose que les 40 heures par technicien sont disponibles pour les interventions : déplacements, pauses et tâches administratives ne sont pas déduits. La capacité affichée est arrondie à l’entier le plus proche, tandis que le taux d’utilisation repose sur la valeur non arrondie. Par exemple, 40 ÷ 16 = 2,5 s’affiche comme 3, et non comme trois créneaux complets pouvant être réservés. Le créneau suggéré de 2, 4 ou 6 heures est indicatif, ce n’est ni un SLA ni une réservation."
  ],
  "de": [
    "Schätzen Sie die theoretische Wochenkapazität in Einsatzfenster-Äquivalenten und den Anteil, den geplante Aufträge davon belegen würden.",
    "Die Schätzung geht davon aus, dass alle 40 Stunden je Fachkraft für Einsätze verfügbar sind: Fahrzeiten, Pausen und Verwaltungsaufgaben werden nicht abgezogen. Die angezeigte Kapazität wird auf die nächste ganze Zahl gerundet; die Auslastung basiert dagegen auf dem ungerundeten Wert. Zum Beispiel wird 40 ÷ 16 = 2,5 als 3 angezeigt, nicht als drei vollständig buchbare Zeitfenster. Das vorgeschlagene Zeitfenster von 2, 4 oder 6 Stunden ist ein Beispiel, kein SLA und keine Buchung."
  ]
};
const surveyContracts={
  "en": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/#visit-checklist",
    "note": "Fictional travel comparison: 1 technician × 40 weekly hours ÷ 4 hours on site = 10 theoretical windows. If each visit also needs 1 hour of travel, 40 ÷ (4 + 1) = 8 theoretical visits before breaks or other duties. This is a manual planning assumption, not a route, promise or booking. Confirm the actual travel time, access, time zone and release separately.",
    "label": "Review the replacement-visit access and authorization checklist"
  },
  "pt-BR": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/index-pt-br.html#visit-checklist",
    "note": "Comparação fictícia de deslocamento: 1 técnico × 40 horas semanais ÷ 4 horas no local = 10 janelas teóricas. Se cada visita também exigir 1 hora de deslocamento, 40 ÷ (4 + 1) = 8 visitas teóricas antes das pausas ou de outras tarefas. É uma premissa manual de planejamento, não uma rota, promessa ou agendamento. Confirme separadamente o deslocamento real, o acesso, o fuso horário e a liberação.",
    "label": "Confira o checklist de acesso e autorização da visita de substituição"
  },
  "es": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/index-es.html#visit-checklist",
    "note": "Comparación ficticia de desplazamientos: 1 técnico × 40 horas semanales ÷ 4 horas en el sitio = 10 franjas teóricas. Si cada visita requiere además 1 hora de desplazamiento, 40 ÷ (4 + 1) = 8 visitas teóricas antes de pausas u otras tareas. Es una hipótesis manual de planificación, no una ruta, promesa ni reserva. Confirma por separado el desplazamiento real, el acceso, la zona horaria y la autorización.",
    "label": "Consulta la lista de acceso y autorización de la visita de sustitución"
  },
  "fr": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/index-fr.html#visit-checklist",
    "note": "Comparaison fictive des déplacements : 1 technicien × 40 heures hebdomadaires ÷ 4 heures sur site = 10 créneaux théoriques. Si chaque intervention exige aussi 1 heure de déplacement, 40 ÷ (4 + 1) = 8 interventions théoriques avant les pauses ou autres tâches. C’est une hypothèse manuelle de planification, ni un itinéraire, ni une promesse, ni une réservation. Confirmez séparément le temps de déplacement réel, l’accès, le fuseau horaire et l’autorisation.",
    "label": "Consulter la liste de contrôle d’accès et d’autorisation du remplacement"
  },
  "de": {
    "href": "https://ziontechgroup.com/zion-ai-site-survey-planner/index-de.html#visit-checklist",
    "note": "Fiktiver Fahrzeitvergleich: 1 Fachkraft × 40 Wochenstunden ÷ 4 Stunden vor Ort = 10 theoretische Zeitfenster. Wenn jeder Einsatz zusätzlich 1 Stunde Fahrzeit erfordert, ergeben 40 ÷ (4 + 1) = 8 theoretische Einsätze vor Pausen oder anderen Aufgaben. Das ist eine manuelle Planungsannahme, keine Route, Zusage oder Buchung. Bestätigen Sie die tatsächliche Fahrzeit, den Zugang, die Zeitzone und die Freigabe separat.",
    "label": "Checkliste für Zugang und Freigabe beim Austausch ansehen"
  }
};
function checkWorkloadStatic(){
 assert.deepEqual(Object.keys(workloadContracts).sort(),Object.keys(locales).sort());
 for(const [lang,l] of Object.entries(locales)){
  const w=workloadContracts[lang];
  const html=files[base+l.route];
  const [lead,note]=capacityContracts[lang];
  assert.equal(l.lead,lead,lang);assert.equal(l.capacityNote,note,lang);
  assert.ok(html.includes('<meta name="description" content="'+lead+'">'),lang);
  assert.ok(html.includes('<main><p>'+lead+'</p>'),lang);
  assert.ok(html.includes('<p id="capacity-note">'+note+'</p>'),lang);
  assert.equal((html.match(/\bid="capacity-note"/g)||[]).length,1,lang);
  assert.ok(html.includes('aria-describedby="capacity-note estimate-help"'),lang);
  const footer=html.match(/<footer>[\s\S]*?<\/footer>/)?.[0];
  assert.ok(footer,lang);
  const allAnchors=[...footer.matchAll(/<a\b[^>]*>[^<]*<\/a>/g)].map(x=>x[0]);
  assert.equal(allAnchors.length,7,lang);
  const anchors=allAnchors.slice(0,6);
  const s=surveyContracts[lang];
  assert.equal(allAnchors[6],'<a href="'+s.href+'" id="survey-access-link" lang="'+lang+'" hreflang="'+lang+'" aria-describedby="travel-case">'+s.label+'</a>',lang);
  assert.equal((html.match(/\bid="survey-access-link"/g)||[]).length,1,lang);
  assert.equal((html.match(/\bid="travel-case"/g)||[]).length,1,lang);
  assert.ok(footer.includes('<p id="travel-case">'+s.note+'</p>'),lang);
  assert.equal(l.travelCase,s.note,lang);
  assert.equal(l.surveyLink,s.label,lang);
  assert.equal((html.match(/<a\b/g)||[]).length,12,lang);
  assert.match(anchors.at(-3),/\bid="dispatch-example-link"/);
  assert.equal(anchors.at(-2),'<a href="'+w.href+'" id="sla-workload-link" hreflang="'+lang+'">'+w.label+'</a>',lang);
  assert.equal((html.match(/\bid="sla-workload-link"/g)||[]).length,1,lang);
  const v=visitContracts[lang];
  assert.equal(anchors.at(-1),'<a href="'+v.href+'" id="visit-case-link" lang="'+lang+'" hreflang="'+lang+'" aria-describedby="visit-case-note">'+v.label+'</a>',lang);
  assert.equal((html.match(/\bid="visit-case-link"/g)||[]).length,1,lang);
  assert.equal((html.match(/\bid="visit-case-note"/g)||[]).length,1,lang);
  assert.ok(footer.includes('<p id="visit-case-note">'+v.note+'</p>'),lang);
  assert.equal(new URL(v.href).search+new URL(v.href).hash,'');
  console.log(lang+': exact native workload/visit case links, independent note and footer order OK');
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
  [['2','1','16'],3,80,4,'4'],
  [['10','1','4'],10,100,3,'2'],
  [['8','1','5'],8,100,3,'2'],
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
      const visit=visitContracts[lang];
      const survey=surveyContracts[lang];
      const surveyDoc=survey.href.split('#')[0];
      const dispatch=origin+'/smart-dispatch-optimizer/'+l.route;
      const directory=lang==='en'?origin+'/apps/':origin+'/zion-app-network/directory-'+l.catalog+'.html';
      await page.route('**/*', req=>{
        const u=req.request().url();
        seen.push([req.request().method(),u]);
        if(req.request().method()!=='GET')return req.abort();
        if(files[u])return req.fulfill({contentType:'text/html; charset=utf-8',body:files[u]});
        if(u===directory)return req.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><h1>Directory fixture</h1></html>'});
        if(u===workloadDoc)return req.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+workloadDoc+'"></head><main><h2 id="workload-calculator" tabindex="-1">Illustrative workload fixture</h2></main></html>'});
        if(u===visit.href)return req.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+visit.href+'"></head><main><h1>Visit case fixture</h1><input type="checkbox"><input type="checkbox"><input type="checkbox"></main></html>'});
        if(u===surveyDoc)return req.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><html lang="'+lang+'"><head><link rel="canonical" href="'+surveyDoc+'"></head><main><h2 id="visit-checklist" tabindex="-1">Access checklist fixture</h2>'+('<input type="checkbox">'.repeat(8))+'</main></html>'});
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
      const [lead,note]=capacityContracts[lang];
      assert.equal(await page.locator('main > p').first().innerText(),lead);
      assert.equal(await page.locator('#capacity-note').innerText(),note);
      assert.equal(await page.locator('.fields').getAttribute('aria-describedby'),'capacity-note estimate-help');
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
      await page.goBack();await page.waitForURL(base+l.route+'#window-overlap-example');
      const beforeVisit=await Promise.all(ids.map(id=>page.locator('#'+id).inputValue()));
      const beforeOutput=await page.locator('#out').innerText();
      await page.locator('#sla-workload-link').press('Tab');
      assert.equal(await page.locator('#visit-case-link:focus').count(),1);
      assert.equal(await page.locator('#visit-case-link').getAttribute('href'),visit.href);
      assert.equal(await page.locator('#visit-case-link').getAttribute('lang'),lang);
      assert.equal(await page.locator('#visit-case-link').getAttribute('hreflang'),lang);
      assert.equal(await page.locator('#visit-case-link').getAttribute('aria-describedby'),'visit-case-note');
      assert.equal(await page.locator('#visit-case-link').innerText(),visit.label);
      assert.equal(await page.locator('#visit-case-note').innerText(),visit.note);
      await Promise.all([page.waitForURL(visit.href),page.keyboard.press('Enter')]);
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),visit.href);
      assert.equal(await page.locator('input[type=checkbox]').count(),3);
      assert.equal(await page.locator('input:checked,form').count(),0);
      await page.goBack();await page.waitForURL(base+l.route+'#window-overlap-example');
      assert.deepEqual(await Promise.all(ids.map(id=>page.locator('#'+id).inputValue())),beforeVisit);
      assert.equal(await page.locator('#out').innerText(),beforeOutput);
      assert(seen.every(([method,url])=>method==='GET'&&(files[url]||url===directory||url===dispatch||url===workloadDoc||url===visit.href)));
      console.log(lang+' '+width+'px: native visit case Tab/Enter, independent unchecked fixture and unchanged estimate state OK');

      await page.locator('#visit-case-link').press('Tab');
      assert.equal(await page.locator('#survey-access-link:focus').count(),1);
      assert.equal(await page.locator('#survey-access-link').getAttribute('href'),survey.href);
      assert.equal(await page.locator('#survey-access-link').getAttribute('lang'),lang);
      assert.equal(await page.locator('#survey-access-link').getAttribute('hreflang'),lang);
      assert.equal(await page.locator('#survey-access-link').getAttribute('aria-describedby'),'travel-case');
      assert.equal(await page.locator('#survey-access-link').innerText(),survey.label);
      assert.equal(await page.locator('#travel-case').innerText(),survey.note);
      await Promise.all([page.waitForURL(survey.href),page.keyboard.press('Enter')]);
      await page.waitForFunction(()=>document.activeElement?.id==='visit-checklist');
      assert.equal(await page.locator('html').getAttribute('lang'),lang);
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),surveyDoc);
      assert.equal(await page.locator('input[type=checkbox]').count(),8);
      assert.equal(await page.locator('input:checked,form').count(),0);
      await page.goBack();await page.waitForURL(base+l.route+'#window-overlap-example');
      assert.deepEqual(await Promise.all(ids.map(id=>page.locator('#'+id).inputValue())),beforeVisit);
      assert.equal(await page.locator('#out').innerText(),beforeOutput);
      assert(seen.every(([method,url])=>method==='GET'&&(files[url]||url===directory||url===dispatch||url===workloadDoc||url===visit.href||url===surveyDoc)));
      console.log(lang+' '+width+'px: native survey evidence link Tab/Enter, focus, untouched 8 checks fixture and Back OK');
      await page.close();
      console.log(lang+' '+width+'px: 9 fictional numeric cases; keyboard, language switch, same-language example and directory passed');
    }
  } finally {await browser.close();}
}
if(!process.argv.includes('--static-only'))main().catch(e=>{console.error(e);process.exitCode=1;});
