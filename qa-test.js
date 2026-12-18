const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/fermentkit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const txt=s=>$(s).textContent.trim();
const near=(a,b)=>Math.abs(a-b)<0.05;
setTimeout(()=>{click($('#intro'));},80);
setTimeout(()=>{
 try{
  ok(txt('#introTitle')==='FermentKit','intro title');
  ok($('#intro').classList.contains('hide'),'intro tap-to-skip hides');
  ok($('.heroImg').getAttribute('src')==='fermentkit-hero.webp','hero image');
  ok($('.flatImg').getAttribute('src')==='fermentkit-flatlay.webp','flatlay image');
  ok(!!w.FermentKit,'API exposed');
  ok(w.FermentKit.PRESETS.length===14,'14 presets');
  ok($$('.preset').length===14,'14 preset cards');
  ok($$('.jarCard').length===4,'4 seed jars');
  ok($$('#guideList details').length===6,'6 guides');
  ok($$('.kitItem').length===8,'8 kit items');
  ok($$('.sign').length===8,'8 safety signs');
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(d.body.textContent),'no emoji/dingbats');
  ok(txt('#stJars')==='4','stat jars 4');
  ok(txt('#stLog')==='2','stat log 2');
  ok(txt('#stTemp')==='28°C','stat temp');
  // salt maths hand-checked: 800+200=1000g at 2.5% -> 1000*2.5/97.5=25.64g, tsp 4.27
  const sc=w.FermentKit.saltCalc(800,200,2.5);
  ok(sc.total===1000,'salt total 1000');
  ok(near(sc.salt,25.64),'salt 25.64g');
  ok(near(sc.tsp,4.27),'salt 4.27 tsp');
  ok(near(w.FermentKit.saltCalc(1000,0,2).salt,20.41),'kraut 2% salt 20.4g');
  ok(txt('#saltGrams')==='25.6 g salt','salt grams rendered');
  ok(txt('#saltTotal')==='1,000 g','salt total rendered');
  // temperature factor: batter ideal 29; at 19C factor 2, at 39 factor 0.5, at 29 factor 1
  const batter=w.FermentKit.PRESETS[0];
  ok(near(w.FermentKit.tempFactor(batter,29),1),'factor 1 at ideal');
  ok(near(w.FermentKit.tempFactor(batter,19),2),'factor 2 ten degrees cold');
  ok(near(w.FermentKit.tempFactor(batter,39),0.5),'factor 0.5 ten degrees hot');
  ok(w.FermentKit.tempFactor(batter,0)<=2.6,'factor clamped high');
  ok(w.FermentKit.tempFactor(batter,60)>=0.45,'factor clamped low');
  const adj=w.FermentKit.adjusted(batter,19);
  ok(adj.minH===16&&adj.maxH===24,'cold batter window 16-24h');
  ok(w.FermentKit.fmtH(0.5)==='30 min','fmt minutes');
  ok(w.FermentKit.fmtH(10)==='10 hours','fmt hours');
  ok(w.FermentKit.fmtH(336)==='14 days','fmt days');
  // status: seed batter 5h into 8h min at 28C (factor ~1.07 -> min 8.57) brewing
  const st=w.FermentKit.getState();
  const s0=w.FermentKit.statusOf(st.jars[0],28);
  ok(s0.stage==='brew','seed batter brewing');
  ok(s0.pct>50&&s0.pct<65,'seed batter pct ~58');
  // mango pickle 6 days in, window ~6.5-13d at 28C -> brewing or taste, not ready
  const s2=w.FermentKit.statusOf(st.jars[2],28);
  ok(s2.stage!=='ready','mango not ready yet');
  // synthetic ready jar
  const old={preset:'curd',started:Date.now()-30*3600000};
  ok(w.FermentKit.statusOf(old,28).stage==='ready','old curd ready');
  const mid={preset:'curd',started:Date.now()-7*3600000};
  ok(w.FermentKit.statusOf(mid,28).stage==='taste','curd 7h taste now');
  // safety verdicts
  ok(w.FermentKit.safetyVerdict({}).k==='wait','safety wait');
  ok(w.FermentKit.safetyVerdict({bubbles:true,sour:true}).k==='good','safety good');
  ok(w.FermentKit.safetyVerdict({mould:true,bubbles:true}).k==='bad','safety bad wins');
  ok(w.FermentKit.safetyVerdict({pink:true}).k==='bad','pink slime bad');
  ok(w.FermentKit.safetyVerdict({kahm:true,cloudy:true}).k==='good','kahm+cloudy good');
  // kit totals: total 499+699+299+249+399+199+149+179=2672; owned jars+scale=1198; left 1474
  const kt=w.FermentKit.kitTotals();
  ok(kt.total===2672,'kit total 2672');
  ok(kt.left===1474,'kit left 1474');
  ok(kt.owned===2,'kit owned 2');
  ok(/1,474/.test(txt('#kitSummary')),'kit summary rendered');
  // start a ferment
  click($('[data-start="kraut"]'));
  ok(w.FermentKit.getState().jars.length===5,'start kraut adds jar');
  ok(txt('#stJars')==='5','stat jars 5');
  // add existing jar
  $('#addName').value='Test <b>pickle</b>';$('#addAgo').value='48';
  click($('#addJarBtn'));
  ok(w.FermentKit.getState().jars.length===6,'add jar works');
  ok(!d.body.innerHTML.includes('<b>pickle</b>'),'jar name escaped');
  // temperature slider re-renders
  const slider=$('#kitchenTemp');slider.value='20';
  slider.dispatchEvent(new w.Event('input',{bubbles:true}));
  ok(txt('#stTemp')==='20°C','temp slider updates stat');
  ok(/cool kitchen/i.test(txt('#tempHelp')),'cold kitchen help');
  slider.value='28';slider.dispatchEvent(new w.Event('input',{bubbles:true}));
  // salt inputs
  $('#vegG').value='1000';$('#waterMl').value='0';$('#saltPct').value='2';
  $('#vegG').dispatchEvent(new w.Event('input',{bubbles:true}));
  ok(txt('#saltGrams')==='20.4 g salt','salt input recalculates');
  // safety UI
  click($('[data-sign="mould"]'));
  ok($('#verdict').classList.contains('bad'),'verdict bad in UI');
  ok(/Throw this jar out/.test(txt('#verdict')),'verdict bad text');
  click($('[data-sign="mould"]'));click($('[data-sign="bubbles"]'));
  ok($('#verdict').classList.contains('good'),'verdict good in UI');
  // taste log add + validation
  $('#logName').value='';click($('#logBtn'));
  ok(w.FermentKit.getState().log.length===2,'empty log name rejected');
  $('#logName').value='Kraut day 10';$('#logNote').value='Crunchy, clean sour';
  click($('#logBtn'));
  ok(w.FermentKit.getState().log.length===3,'log entry added');
  ok(txt('#stLog')==='3','stat log 3');
  // kit toggle
  click($('[data-kit="ph"]'));
  ok(w.FermentKit.kitTotals().left===1225,'kit toggle reduces left');
  // remove samples keeps user jars/log
  click($('#samplesBtn'));
  ok(w.FermentKit.getState().jars.length===2,'samples removed, user jars kept');
  ok(w.FermentKit.getState().log.length===1,'sample log removed, user log kept');
  click($('#samplesBtn'));
  ok(w.FermentKit.getState().jars.length===2,'samples second tap safe');
  // done button
  click($('[data-done]'));
  ok(w.FermentKit.getState().jars.length===1,'done clears jar');
  // persistence
  const saved=JSON.parse(w.localStorage.getItem('fermentkit-v1'));
  ok(saved&&saved.jars.length===1,'localStorage persisted');
  ok(errors.length===0,'zero uncaught JS errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('exception: '+e.message)}
 console.log('QA '+pass+'/'+(pass+fail)+' passed');
 if(fails.length)console.log('FAILURES:\n- '+fails.join('\n- '));
 process.exit(fail?1:0);
},700);
