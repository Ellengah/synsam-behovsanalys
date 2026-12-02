const questions = [
  {section:'DIN VARDAG', title:'Hur använder du glasögon idag?', help:'Välj det som bäst beskriver din vardag.', type:'single', key:'use', options:[
    ['allDay','Jag använder glasögon hela dagen'],['part','Jag använder dem framför allt i vissa situationer'],['rare','Jag använder dem ganska sällan']
  ]},
  {section:'DINA BEHOV', title:'Har du behov av mer än ett par glasögon?', help:'Tänk på arbete, fritid, sol, aktiviteter och backup.', type:'single', key:'multiple', options:[
    ['yes','Ja, flera olika användningsområden'],['maybe','Kanske – jag har olika behov'],['no','Nej, ett par räcker']
  ]},
  {section:'DINA BEHOV', title:'Vilka situationer vill du kunna ha en särskild lösning för?', help:'Välj alla som stämmer.', type:'multi', key:'situations', options:[
    ['work','Arbete / mycket skärm'],['terminal','Terminalglasögon'],['sun','Solglasögon'],['training','Träning'],['cycling','Cykling'],['golf','Golf'],['social','Fest / sociala tillfällen'],['backup','Extra par / slit- och släng']
  ]},
  {section:'LINSER', title:'Använder du kontaktlinser?', help:'Det går att kombinera glasögon och linsabonnemang i Lifestyle.', type:'single', key:'lenses', options:[
    ['yes','Ja, regelbundet'],['sometimes','Ja, ibland'],['no','Nej']
  ]},
  {section:'TRYGGHET', title:'Hur viktigt är det att kunna byta glas om din syn förändras?', help:'Tänk på tryggheten över tid snarare än dagens behov.', type:'single', key:'change', options:[
    ['high','Mycket viktigt'],['medium','Ganska viktigt'],['low','Inte särskilt viktigt']
  ]},
  {section:'TRYGGHET', title:'Vilken service skulle du uppskatta?', help:'Välj alla som är viktiga för dig.', type:'multi', key:'service', options:[
    ['exam','Återkommande synundersökningar'],['clean','Rengöringsprodukter'],['adjust','Justering och hjälp i butik'],['insurance','Försäkring mot skada, stöld och förlust'],['annual','Möjlighet att byta en produkt varje år']
  ]},
  {section:'ANVÄNDNING', title:'Hur hårt använder du dina glasögon?', help:'Det hjälper oss förstå värdet av försäkring och flexibilitet.', type:'single', key:'wear', options:[
    ['hard','De följer med överallt – jobb, fritid och aktiviteter'],['normal','Normal vardagsanvändning'],['careful','Jag är försiktig och använder dem främst hemma/arbete']
  ]},
  {section:'EKONOMI', title:'Hur vill du helst betala?', help:'Det finns inget rätt svar – vi vill förstå vad som passar dig.', type:'single', key:'payment', options:[
    ['monthly','Jag föredrar en lägre månadskostnad'],['upfront','Jag vill helst betala allt direkt'],['open','Jag är öppen för båda']
  ]},
  {section:'EKONOMI', title:'Hur viktigt är en förutsägbar kostnad?', help:'Tänk på att slippa större oväntade kostnader när behov förändras.', type:'single', key:'predictable', options:[
    ['high','Mycket viktigt'],['medium','Ganska viktigt'],['low','Inte viktigt']
  ]},
  {section:'ABONNEMANG', title:'Hur ställer du dig till att hyra glasögon istället för att äga dem?', help:'Lifestyle är ett abonnemang där du hyr produkterna och får förmåner över tid.', type:'single', key:'subscription', options:[
    ['positive','Det låter intressant'],['unsure','Jag vill förstå fördelarna först'],['negative','Jag vill helst äga mina glasögon']
  ]},
  {section:'DIN STIL', title:'Hur mycket värdesätter du variation?', help:'Olika glasögon kan passa olika situationer och uttryck.', type:'single', key:'variation', options:[
    ['high','Jag gillar att byta efter situation och stil'],['medium','Det vore trevligt med något extra par'],['low','Jag vill helst ha ett par som fungerar överallt']
  ]},
  {section:'SUMMERING', title:'Vad är viktigast för dig?', help:'Välj det som väger tyngst när du väljer glasögonlösning.', type:'single', key:'priority', options:[
    ['flex','Flexibilitet och flera användningsområden'],['security','Trygghet och service över tid'],['cost','Lägsta möjliga totalkostnad'],['ownership','Att äga och betala direkt']
  ]}
];

let current = 0;
let answers = {};
const $ = id => document.getElementById(id);

function show(id){ document.querySelectorAll('.view').forEach(v=>v.classList.remove('active')); $(id).classList.add('active'); window.scrollTo({top:0,behavior:'smooth'}); }
function renderQuestion(){
  const q=questions[current];
  $('sectionLabel').textContent=q.section;
  $('progressText').textContent=`Fråga ${current+1} av ${questions.length}`;
  $('progressPercent').textContent=`${Math.round(((current+1)/questions.length)*100)}%`;
  $('progressBar').style.width=`${((current+1)/questions.length)*100}%`;
  $('questionNumber').textContent=String(current+1).padStart(2,'0');
  $('questionTitle').textContent=q.title;
  $('questionHelp').textContent=q.help;
  $('backBtn').style.visibility=current===0?'hidden':'visible';
  $('nextBtn').textContent=current===questions.length-1?'Se min rekommendation →':'Nästa →';
  const selected=answers[q.key] || (q.type==='multi'?[]:'');
  $('answerArea').innerHTML='';
  const grid=document.createElement('div'); grid.className='option-grid';
  q.options.forEach(([value,label,sub])=>{
    const el=document.createElement('label'); el.className='option';
    const input=document.createElement('input'); input.type=q.type==='multi'?'checkbox':'radio'; input.name=q.key; input.value=value;
    input.checked=q.type==='multi'?selected.includes(value):selected===value;
    input.addEventListener('change',()=>{
      if(q.type==='multi'){
        const vals=[...grid.querySelectorAll('input:checked')].map(x=>x.value); answers[q.key]=vals;
      } else answers[q.key]=value;
      syncSelection();
    });
    const text=document.createElement('span'); text.textContent=label;
    el.append(input,text); grid.append(el);
  });
  $('answerArea').append(grid); syncSelection();
}
function syncSelection(){ document.querySelectorAll('.option').forEach(o=>{const i=o.querySelector('input');o.classList.toggle('selected',i.checked)}); }
function valid(){const q=questions[current];const a=answers[q.key];return q.type==='multi'?(Array.isArray(a)&&a.length>0):Boolean(a)}

$('startBtn').onclick=()=>{show('quizView');renderQuestion()};
$('restartBtn').onclick=()=>{answers={};current=0;show('startView')};
$('restartResultBtn').onclick=()=>{answers={};current=0;show('startView')};
$('backBtn').onclick=()=>{if(current>0){current--;renderQuestion()}};
$('nextBtn').onclick=()=>{if(!valid()){alert('Välj minst ett svar för att gå vidare.');return} if(current<questions.length-1){current++;renderQuestion()}else renderResult()};

function calc(){
  let lifestyle=0, purchase=0;
  const reasons=[];
  const a=answers;
  if(a.multiple==='yes') lifestyle+=3; else if(a.multiple==='maybe') lifestyle+=1; else purchase+=2;
  const s=a.situations||[];
  lifestyle += Math.min(s.length,5);
  if(s.includes('terminal')||s.includes('work')) lifestyle+=1;
  if(s.includes('training')||s.includes('cycling')||s.includes('golf')) lifestyle+=2;
  if(s.includes('sun')||s.includes('social')||s.includes('backup')) lifestyle+=1;
  if(a.lenses==='yes') lifestyle+=3; else if(a.lenses==='sometimes') lifestyle+=1;
  if(a.change==='high') lifestyle+=3; else if(a.change==='medium') lifestyle+=1;
  const sv=a.service||[]; lifestyle += Math.min(sv.length,4);
  if(a.wear==='hard') lifestyle+=2; else if(a.wear==='careful') purchase+=1;
  if(a.payment==='monthly') lifestyle+=4; else if(a.payment==='upfront') purchase+=4;
  if(a.predictable==='high') lifestyle+=3; else if(a.predictable==='low') purchase+=1;
  if(a.subscription==='positive') lifestyle+=4; else if(a.subscription==='negative') purchase+=5; else lifestyle+=1;
  if(a.variation==='high') lifestyle+=2; else if(a.variation==='low') purchase+=1;
  if(a.priority==='flex'||a.priority==='security') lifestyle+=3;
  if(a.priority==='cost'||a.priority==='ownership') purchase+=3;
  if(a.use==='allDay') lifestyle+=1;
  if(a.use==='rare') purchase+=1;
  const strongNo = a.subscription==='negative' && a.payment==='upfront' && a.multiple==='no';
  const recommendLifestyle = !strongNo && lifestyle>=purchase+3;
  return {lifestyle,purchase,recommendLifestyle};
}
function renderResult(){
  const {recommendLifestyle,lifestyle,purchase}=calc();
  const s=answers.situations||[]; const sv=answers.service||[];
  const hero=$('resultHero'); hero.className='result-hero '+(recommendLifestyle?'good':'neutral');
  hero.innerHTML= recommendLifestyle ? `<div class="tag">REKOMMENDATION</div><h1>Lifestyle kan passa dig.</h1><p>Du har flera behov över tid och verkar värdera flexibilitet, service och en mer förutsägbar löpande kostnad.</p>` : `<div class="tag">REKOMMENDATION</div><h1>Köp separat kan passa bättre.</h1><p>Utifrån dina svar verkar ett traditionellt köp bättre matcha ditt behov och din betalningspreferens just nu.</p>`;
  const needs=[];
  if(answers.multiple==='yes'||s.length>1) needs.push('Du har mer än ett användningsområde för glasögon.');
  if(s.includes('work')||s.includes('terminal')) needs.push('Du har ett tydligt arbets-/skärmbehov.');
  if(s.includes('training')||s.includes('cycling')||s.includes('golf')) needs.push('Du har behov kopplade till aktivitet eller sport.');
  if(s.includes('sun')) needs.push('Du har behov av solglasögon.');
  if(answers.lenses==='yes'||answers.lenses==='sometimes') needs.push('Du använder även kontaktlinser.');
  if(answers.change==='high') needs.push('Du värdesätter glasbyte när synen förändras.');
  if(sv.length) needs.push('Du värdesätter service och trygghet över tid.');
  if(answers.variation==='high') needs.push('Du uppskattar variation mellan olika situationer och stilar.');
  if(!needs.length) needs.push('Du har ett relativt enkelt och tydligt glasögonbehov.');
  $('needsList').innerHTML=needs.map(x=>`<div class="need-item">${x}</div>`).join('');
  const why=[];
  if(recommendLifestyle){
    if(answers.payment==='monthly') why.push('Du föredrar en lägre månadskostnad framför en större engångskostnad.');
    if(answers.predictable==='high') why.push('Förutsägbara kostnader är viktigt för dig.');
    if(s.length>=2) why.push('Du har flera situationer där olika produkter kan fylla olika funktioner.');
    if(answers.change==='high') why.push('Du värdesätter tryggheten i att kunna byta glas när synen förändras.');
    if(sv.length>=2) why.push('Du ser värde i återkommande synundersökningar och service.');
    if(answers.lenses==='yes') why.push('Du kan ha nytta av att kombinera glasögon med linsabonnemang.');
  } else {
    why.push('Du föredrar att betala och äga glasögonen direkt.');
    if(answers.multiple==='no') why.push('Du verkar främst behöva ett par som fungerar i vardagen.');
    if(answers.subscription==='negative') why.push('Du vill helst inte hyra glasögon via ett abonnemang.');
  }
  $('whyList').innerHTML=why.map(x=>`<div class="why-item">${x}</div>`).join('');
  const products=[];
  if(s.includes('work')||s.includes('terminal')) products.push(['Arbete / skärm','Terminal- eller arbetslösning']);
  if(s.includes('sun')) products.push(['Sol','Solglasögon med eller utan styrka']);
  if(s.includes('training')||s.includes('cycling')||s.includes('golf')) products.push(['Aktiv fritid','Sportglasögon eller aktivitetsanpassad lösning']);
  if(s.includes('backup')||s.includes('social')) products.push(['Extra par','Backup eller glasögon för annan stil/situation']);
  if(!products.length) products.push(['Vardag','Glasögon anpassade efter ditt huvudsakliga behov']);
  const panel=$('solutionPanel');
  if(recommendLifestyle){
    panel.innerHTML=`<span class="badge">FÖRSLAG PÅ LÖSNING</span><h2>Synsam Lifestyle</h2><p>Synsam Lifestyle kan idag omfatta tre eller fler produkter. Sortimentet kan bland annat kombineras med glasögon, solglasögon, sportglasögon och linsabonnemang. På Synsams webbplats anges från 99 kr/mån för tre par, men priset beror på val av produkter, glas och slipning.</p><div class="solution-cards">${products.slice(0,3).map(p=>`<div class="solution-card"><strong>${p[0]}</strong><span>${p[1]}</span></div>`).join('')}</div><p class="price-note">I abonnemanget ingår bland annat synundersökningar, glasbyte vid förändrad syn, försäkring, rengöringsprodukter och justering. Bindningstid och aktuella villkor behöver alltid bekräftas innan avtal tecknas.</p>`;
  } else {
    panel.innerHTML=`<span class="badge">FÖRSLAG PÅ LÖSNING</span><h2>Köp glasögonen separat</h2><p>Det här är en bättre matchning när kunden främst behöver ett par, vill äga produkten och föredrar en engångskostnad. Ett abonnemang kan ändå vara värt att jämföra om kundens behov förändras.</p><div class="solution-cards"><div class="solution-card"><strong>Huvudbehov</strong><span>${products[0][1]}</span></div><div class="solution-card"><strong>Betalning</strong><span>Engångskostnad</span></div><div class="solution-card"><strong>Nästa steg</strong><span>Jämför totalpris och behov i butik</span></div></div>`;
  }
  window.resultText=hero.innerText+'\n\nDet här har vi fångat:\n'+needs.map(x=>'• '+x).join('\n')+'\n\nVarför?\n'+why.map(x=>'• '+x).join('\n');
  show('resultView');
}
$('copyBtn').onclick=async()=>{try{await navigator.clipboard.writeText(window.resultText);$('copyBtn').textContent='Resultatet är kopierat ✓';setTimeout(()=>$('copyBtn').textContent='Kopiera resultat',1800)}catch(e){alert(window.resultText)}};
$('printBtn').onclick=()=>window.print();
