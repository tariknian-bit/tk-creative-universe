(()=>{
const trigger=document.querySelector('#files a'),pdf=trigger.href;
const projects=[
 ['Kabbani Furniture',4,40,'Outdoor · Print · Social · Motion','Kabbani',['kabbani-ramadan','kabbani-sale','insta2','insta3','insta1']],
 ['WellCart',41,70,'Products · Social · Motion','WellCart',['products','hip-resistance','amazon','locations']],
 ['Dezinu',71,75,'Jewellery · Brand identity'],
 ['GoBill',76,98,'Healthcare · Campaigns · Motion','GoBill',['hero-final','hero-process','website-promo','wellness-month','rehab-trailer','justin-moore-intro']],
 ['Pello',99,103,'Beauty · Packaging'],
 ['Hands of Hope',104,150,'Healthcare · Design · Motion','Hands-of-Hope',['across-nyc','acupuncture','desk-break','listen-to-your-body','loyalty-landscape','loyalty-portrait','loyalty-reel','sports-injuries','year-in-review']],
 ['Arpay',151,153,'Gaming · Social'],
 ['Healn',154,165,'Healthcare · Brand identity'],
 ['B.Z School Bags',166,172,'Back to school · Social'],
 ['Egytech',173,177,'Technology · Social'],
 ['FIPCO',178,180,'Corporate presentation'],
 ['Sultan Al Asal',181,182,'Food · Social'],
 ['Shami',183,183,'Restaurant · Social'],
 ['AlDiyar Hackathon',184,188,'Education · Displays']
].map(([name,from,to,type,dir,movies=[]],id)=>({id,name,from,to,type,dir,movies,count:to-from+1}));
const cvLink=document.querySelector('#files a:nth-child(2)'),cvURL=cvLink.href;
for(const link of [trigger,cvLink]){
 link.removeAttribute('target');link.href=link===trigger?'#folio':'#resume';
 link.setAttribute('aria-haspopup','dialog')
}
const resume=document.createElement('dialog');
resume.id='resume';resume.setAttribute('aria-label','Tarik Kamal · Art Director CV');
resume.innerHTML=`<div><a href="${cvURL}" download="Tarik-Kamal-Art-Director-CV.pdf">Download CV ↓</a><button>← Back to desk</button></div><section tabindex="0"><button class="cvZoom" aria-label="Zoom in" aria-pressed="false"><img loading="lazy" src="work/media/cv-1.jpg" alt="Tarik Kamal · Art Director · CV"></button></section>`;
document.body.append(resume);
cvLink.onclick=e=>{e.preventDefault();stop();resume.showModal();resume.querySelector('section').scrollTop=0};
resume.querySelector('button').onclick=()=>resume.close();
resume.onclick=e=>{if(e.target===resume)resume.close()};
resume.onclose=()=>cvLink.focus({preventScroll:true});
const cvZoom=resume.querySelector(".cvZoom");cvZoom.onclick=()=>{const on=cvZoom.getAttribute("aria-pressed")!=="true";cvZoom.setAttribute("aria-pressed",on);cvZoom.ariaLabel=on?"Fit page":"Zoom in"};resume.addEventListener("close",()=>{cvZoom.setAttribute("aria-pressed","false");cvZoom.ariaLabel="Zoom in"});
const titles={'kabbani-ramadan':'Ramadan','kabbani-sale':'The Offer Takes the Stage',insta2:'Mafesh Cash',insta3:'Kabbani & Contact',insta1:'Summer offer', 'across-nyc':'Across NYC','hero-final':'Hero · Final','hero-process':'Hero · Process','justin-moore-intro':'Justin Moore · Intro'};
const filmName=k=>titles[k]||k.replaceAll('-',' ').replace(/^./,c=>c.toUpperCase());
function filmCards(p){
 return p.movies.map((key,i)=>`<button class="plate film" data-p="${p.id}" data-at="${p.count+i}" data-n="${p.count+i}" aria-label="Play ${filmName(key)}"><img loading="lazy" src="work/media/${key}.jpg" alt=""><span>▶ &nbsp; ${filmName(key)}</span></button>`).join('')
}
// PDF artwork retains its printed play icons. Route those clicks to the local film.
const motionPages={
 36:['kabbani-ramadan'],37:['kabbani-sale'],38:['insta2'],39:['insta3'],40:['insta1'],69:['products','amazon'],70:['hip-resistance','locations'],
 94:['hero-final','hero-process'],95:['website-promo'],96:['rehab-trailer'],97:['wellness-month'],98:['justin-moore-intro'],
 146:['loyalty-reel'],147:['across-nyc'],148:['desk-break'],149:['listen-to-your-body'],150:['loyalty-landscape','loyalty-portrait']
};
function clickedMedia(item,n,event){
 const page=item.from+n,keys=motionPages[page];
 if(!keys||n>=item.count||!event.detail)return n;
 const box=event.target.getBoundingClientRect();
 const x=(event.clientX-box.left)/box.width,y=(event.clientY-box.top)/box.height;
 const secondary=page===94?x<.34&&y>.565:x>(page===150?.635:.5);
 const key=keys[+secondary]||keys[0];
 return item.count+item.movies.indexOf(key)
}
const featured=[
 {id:1,tab:'WellCart',paper:'#452075',type:'#fff5da',tag:'Wellness  /  Product campaigns',text:'Violet lighting and carefully staged product shots carry WellCart’s wellness range from print to social campaigns.',art:[[41,39.5,10,53,80],[42,39,12,52,77],[55,54,28,39,57]]},
 {id:2,tab:'Dezinu',paper:'#c9d1a2',type:'#33261d',tag:'Jewellery  /  Brand identity',text:'A looping wordmark for a Bahraini jeweller, carried through to the storefront, shopping bags and printed stationery.',art:[[71,42,7,56,85],[74,12,20,32,68],[75,4,21,60,60]]},
 {id:0,tab:'Kabbani',paper:'#ab2232',type:'#fff1dc',tag:'Furniture  /  Outdoor campaigns',text:'An outdoor sale campaign built around a single bold number, adapted for building façades, roadside panels and social posts.',art:[[4,41,12,54,78],[6,60,30,35,35],[9,38,18,57,57]]}
,
 ...[
 [3,'GoBill','#253986','#fff','Healthcare / Campaigns','A recurring superhero turns billing problems into comic strips, seasonal posts and animated stories.',[[76,41,11,53,80],[82,55,28,35,59],[92,10,27,36,60]]],
 [4,'Pello','#f4a8bb','#40132c','Beauty / Packaging','A handwritten wordmark and fruit-inspired colour palette connect three flavours of lip balm.',[[99,39,5,60,90],[101,31,17,44,72],[103,31,17,44,72]]],
 [5,'Hands of Hope','#97d7f7','#122961','Healthcare / Print & digital','From clinic signage to short exercise videos, each format gives patients a clear next step.',[[115,11,27,39,62],[105,33,18,30,54],[134,36,31,27,44]]],
 [6,'Arpay','#e65b1b','#190e0c','Gaming / Social media','Game characters lead the campaign, with each composition adapted to the title and audience.',[[152,4,25,44,65],[153,51,25,45,65],[151,5,25,42,65]]],
 [7,'Healn','#194dbb','#fff','Healthcare / Identity','A bilingual identity applied to stationery, patient folders and healthcare campaigns.',[[154,13,26,74,63],[157,33,29,52,54],[159,10,25,37,64]]],
 [8,'B.Z School Bags','#55324e','#fff1db','Retail / Back to school','Unicorns, superheroes and fantasy settings bring each school bag into its own world.',[[166,29,20,32,66],[168,33,30,31,43],[171,6,24,33,65]]],
 [9,'Egytech','#12515a','#dcffcf','Technology / Social media','Gaming scenes and product-led layouts put laptop features and offers in context.',[[173,42,11,51,80],[175,16,24,22,30],[176,39,24,21,32]]],
 [10,'FIPCO','#bed4e1','#112c42','Corporate / Presentation','A consistent slide grid connects company information, product photography and project data.',[[178,31,11,65,59],[179,8,26,36,31],[180,8,26,36,31]]],
 [11,'Sultan Al Asal','#f4ba50','#452411','Food / Social media','Warm honey tones carry through product launches, offers and seasonal posts.',[[181,35,29,29,53],[182,5,20,22,39],[182,74,20,21,39]]],
 [12,'Shami','#83350f','#fff0c3','Restaurant / Social media','Three meal offers set against the glow of a busy street at night.',[[183,34,30,30,55],[183,4,30,29,55],[183,66,30,29,55]]],
 [13,'AlDiyar Hackathon','#45633b','#faffd9','Education / Displays','Promotional posts and school display boards organise services, events and information for students.',[[184,47,11,42,80],[185,12,24,34,60],[187,53,25,34,60]]]
 ].map(([id,tab,paper,type,tag,text,art])=>({id,tab,paper,type,tag,text,art}))
];
const last=featured.length-1;
const pad=n=>String(n).padStart(2,'0'),source=n=>'work/plates/'+n+'.jpg';
const dialog=document.createElement('dialog');dialog.id='folio';dialog.setAttribute('aria-label','Portfolio');document.body.append(dialog);
dialog.innerHTML=`<div id="shade"></div><div id="cabinet">
<div class="bar"><span class="brand">TARIK KAMAL</span><a href="${pdf}" download="Tarik-Kamal-Portfolio.pdf">Download portfolio ↓</a><button id="presentation" aria-controls="deck" aria-expanded="false">View full portfolio</button><button id="exitDesk" autofocus>← Back to desk</button></div>
<div id="tabs" role="tablist"></div>
<div id="roll" tabindex="0"><div id="stack"></div>${'<div class="stop"></div>'.repeat(last)}</div>
<section id="index" hidden><h2>All projects</h2><div id="filters"></div><div id="entries"></div></section>
<div id="deck" tabindex="0" hidden></div><section id="viewer" hidden><div class="bar"><strong></strong><button id="full">Zoom in</button><button id="exitMedia">← Back to desk</button><button id="backProject">×</button></div><div id="display"></div><div id="filmPicker" hidden></div><div class="controls"><button id="prevPage">←</button><output aria-live="polite"></output><button id="nextPage">→</button></div></section>
<div id="lid">Portfolio</div></div>`;
const get=id=>dialog.querySelector('#'+id),cab=get('cabinet'),shade=get('shade'),lid=get('lid'),tabs=get('tabs'),roll=get('roll'),stack=get('stack'),index=get('index'),viewer=get('viewer'),display=get('display'),entries=get('entries');
let jump,active=0,st,filter='all',opened=null,selected,position=0,focusBefore,timeline,busy=false,oldWind,closing=false;
const colors=p=>'--paper:'+p.paper+';--type:'+p.type;
const all=()=>'All projects';
const button=(label,attr='')=>'<button '+attr+'>'+label+'</button>';
function fill(){
 get('exitDesk').ariaLabel='Back to desk';
 roll.ariaLabel='Client projects';
 tabs.innerHTML=[...featured,{tab:all(),paper:'#8b1532',type:'#fff8e9'}].map((p,i)=>
  button('<span class="fileLabel"><small>'+(i===featured.length?'↗':pad(i+1))+'</small>'+p.tab+'</span>',
   'role="tab" style="'+colors(p)+';--tilt:'+[-.6,.3,-.25,.55,-.4][i%5]+'deg"')).join('');
 stack.innerHTML=featured.map((p,i)=>{
 const item=projects[p.id];
 return `<article class="sheet" style="${colors(p)}">
 <div class="intro" dir="ltr"><div class="eyebrow">${p.tag}</div>
 <h2 dir="ltr" style="--letters:${Math.max(7,...p.tab.split(" ").map(w=>w.length))}">${p.tab}</h2><p class="desc">${p.text}</p>
 <button class="view" data-view="${p.id}">${'View project'} ↗</button>
 ${item.movies.length?button('▶ Videos','class="filmJump" data-view="'+p.id+'" data-page="'+item.count+'"'):''}</div>
 <div class="mosaic">${p.art.map(([n,x,y,w,h])=>`<button class="crop" data-view="${p.id}" data-page="${n-item.from}" aria-label="${item.name} · ${n-item.from+1}"><img loading="lazy" src="${source(n)}" alt="" data-box="${[x,y,w,h]}"></button>`).join('')}</div>
 <div class="foot"><b>${pad(i+1)} / ${pad(featured.length)}</b><button data-step="${i+1}">${i===last?all()+' ↗':'Next project'+' ↓'}</button></div></article>`
 }).join('');
 get('backProject').ariaLabel='Back';
 get('prevPage').ariaLabel='Previous';get('nextPage').ariaLabel='Next';

 layout();mark(active);filters();
}
function layout(){
 for(const img of stack.querySelectorAll('img')){
 const [x,y,w,h]=img.dataset.box.split(',').map(Number),r=img.parentElement.getBoundingClientRect();
 const scale=Math.max(r.width/(1.5*w),r.height/h);
 Object.assign(img.style,{width:150*scale+'px',height:100*scale+'px',left:r.width/2-(x+w/2)*scale*1.5+'px',top:r.height/2-(y+h/2)*scale+'px'})
 }
}
function mark(i){
 active=i;
 const current=index.hidden?i:featured.length;
 if(tabs.dataset.current===String(current))return;
 tabs.dataset.current=current;
 let slot=0;
 for(const [j,el] of [...tabs.children].entries()){
  const front=j===current;
  el.setAttribute('aria-selected',front);
  el.classList.toggle('near',!front&&slot%2===1);
  el.style.setProperty('--labelInk',front?'var(--type)':'#241d14');
  if(front)cab.style.setProperty('--front',el.style.getPropertyValue('--paper'));
  el.style.setProperty('--row',front?3:1+slot%2);
  el.style.setProperty('--col',front?1:1+Math.floor(slot/2));
  if(!front)slot++;
 }
 [...stack.children].forEach((el,j)=>el.inert=i!==j||!index.hidden)
}
function slide(progress){
 let p=progress*last;
 [...stack.children].forEach((el,j)=>{el.style.transform='translateY('+(j?Math.max(0,Math.min(1,j-p))*102:0)+'%)'});
 if(!jump?.isActive())mark(Math.round(p))
}
function go(i){
 if(i===featured.length){archive();return}
 index.hidden=true;roll.inert=false;
 jump?.kill();
 roll.style.scrollSnapType='none';
 const from={pos:roll.scrollTop},target=i*roll.clientHeight;
 const done=()=>{jump=null;roll.scrollTop=target;roll.style.scrollSnapType='';slide(i/last)};
 if(still||target===from.pos){done();return}
 jump=gsap.to(from,{pos:target,ease:'power3.inOut',duration:.52,onUpdate:()=>{roll.scrollTop=from.pos},onComplete:done,onInterrupt:()=>{roll.style.scrollSnapType='';mark(Math.round(roll.scrollTop/roll.clientHeight))}})
}
for(const ev of ['wheel','touchstart'])roll.addEventListener(ev,()=>jump?.kill(),{passive:true});
tabs.onclick=e=>{const b=e.target.closest('button');if(b)go([...tabs.children].indexOf(b))};
stack.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.step)go(+b.dataset.step);else show(projects[b.dataset.view],+(b.dataset.page||0))};
// Page ranges in the source PDF. The index and the presentation share one taxonomy.
const chapters=[
 ['social','Social media',[[12,22],[56,68],[76,93],[114,145],[151,153],[161,165],[166,172],[173,177],[181,182],[183,183],[184,186]]],
 ['brand','Brand identity',[[71,73],[99,100],[154,158]]],
 ['products','Product campaigns',[[41,55]]],
 ['pack','Packaging',[[101,103]]],
 ['out','Outdoor',[[4,11]]],
 ['vehicle','Vehicle graphics',[[33,35]]],
 ['print','Print',[[30,32],[74,74],[104,109],[159,160]]],
 ['space','Displays & signage',[[23,29],[75,75],[110,113],[187,188]]],
 ['editorial','Presentations',[[178,180]]],
 ['motion','Motion design',[[36,40],[69,70],[94,98],[146,150]]]
].map(([id,name,ranges])=>{
 const groups=[];
 for(const [start,end] of ranges){
  const p=projects.find(p=>p.from<=start&&p.to>=end);
  let group=groups.find(g=>g.project===p);
  if(!group){group={project:p,pages:[]};groups.push(group)}
  for(let n=start;n<=end;n++)group.pages.push(n)
 }
 return {id,name,groups}
});
const cats=[['all','All'],...chapters.map(c=>[c.id,c.name])];
const deck=get('deck'),toggle=get('presentation');
// A single ordered collection drives the directory, chapter links and page count.
const slides=[], clientPage=new Map(), chapterPage=new Map();
function buildDeck(){
 const add=(title,style,body)=>slides.push({title,style,body})-1;
 add('Introduction','opening',
  '<div class="greeting" aria-label="hello">'+[...'hello'].map(c=>'<span aria-hidden="true">'+c+'</span>').join('')+'</div>'+
  '<div class="signature"><p>Tarik Kamal<br>Senior Graphic Designer &amp; Art Director</p><button data-slide="1">Explore the portfolio ↓</button></div>');
 add('Clients','clients','<div class="clientList">'+projects.map(p=>button(p.name,'data-client="'+p.id+'"')).join('')+'</div>');
 add('Contents','yellow','<div class="directory">'+chapters.map((c,i)=>button('<small>'+pad(i+1)+'</small>'+c.name+' ↘','data-chapter="'+c.id+'"')).join('')+'</div>');
 for(const [i,c] of chapters.entries()){
  chapterPage.set(c.id,add('Chapter '+pad(i+1),'yellow',
    '<div class="divider"><span>'+pad(i+1)+'</span><strong>'+c.name+'</strong></div>'));
  for(const {project:p,pages} of c.groups){
   if(!clientPage.has(p.id))clientPage.set(p.id,slides.length);
   const clips=c.id==='motion'?p.movies.length:0;
   const art=pages.map(n=>button('<img loading="lazy" decoding="async" src="'+source(n)+'" alt="'+p.name+' · Page '+n+'">','data-p="'+p.id+'" data-at="'+(n-p.from)+'"')).join('');
   add(c.name,'project',`<div class="case" data-kind="${c.id}">
    <div class="caption"><strong>${p.name}</strong><p>${pages.length} ${pages.length===1?'page':'pages'}${clips?' · '+clips+' videos':''}</p>
    <button data-p="${p.id}" data-at="${clips?p.count:pages[0]-p.from}">${clips?'Play videos':'View project'} ↗</button></div>
    <div class="gallery"><div class="run">${clips?filmCards(p):''}${art}</div>
    ${pages.length+clips>1?'<button data-move="-1" aria-label="Previous work">←</button><button data-move="1" aria-label="Next work">→</button>':''}
    </div></div>`)
  }
 }
 add('Contact','yellow closing','<div class="thanks">Thanks</div><a href="mailto:tarik.kamal@live.com">tarik.kamal@live.com ↗</a><button data-slide="0">Back to top ↑</button>');
 deck.innerHTML=slides.map(({title,style,body},i)=>`<section class="spread ${style}" aria-label="${title}">
  <div class="folioLine"><span>Tarik Kamal<br>Portfolio</span><span>[ ${title} ]</span><span>Art Director<br>Graphic Designer</span></div>
  ${body}
  <div class="folioLine"><span>${i>2?'<button data-slide="2">↑ Contents</button>':'TK Creative Universe'}</span><span>${pad(i+1)} / ${pad(slides.length)}</span></div>
  </section>`).join('');
 deck.setAttribute('aria-label','Full portfolio');
 deck.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.p!=null){
   const p=projects[d.p];
   show(p,clickedMedia(p,+d.at,e),b.closest('.case').dataset.kind);return
  }
  if(d.move){
   const run=b.parentElement.querySelector('.run');
   run.scrollBy({left:+d.move*(run.children[1].offsetLeft-run.children[0].offsetLeft),behavior:still?'instant':'smooth'});return
  }
  goPage(d.chapter!=null?chapterPage.get(d.chapter):d.client!=null?clientPage.get(+d.client):+d.slide)
 }
}
function pageIndex(){return Math.round(deck.scrollTop/deck.getBoundingClientRect().height)}
function goPage(i){
 const target=deck.children[i];if(!target)return;
 deck.scrollTo({top:target.offsetTop,behavior:still?'instant':'smooth'});
 deck.focus({preventScroll:true})
}
// Keep continuous wheel and trackpad input native to the portfolio.
deck.addEventListener('wheel',e=>e.stopPropagation(),{passive:true});
deck.onkeydown=e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 const i=pageIndex(),to={ArrowUp:i-1,PageUp:i-1,ArrowDown:i+1,PageDown:i+1,Home:0,End:slides.length-1}[e.key];
 if(to!=null){e.preventDefault();goPage(to)}
};
function presentation(on){
 if(on&&!slides.length)buildDeck();
 deck.hidden=!on;tabs.inert=on;index.inert=on;roll.inert=on||!index.hidden;
 toggle.textContent=on?'Back to folder':'View full portfolio';
 toggle.setAttribute('aria-expanded',on);
 if(!on){toggle.focus({preventScroll:true});return}
 deck.scrollTop=0;deck.focus({preventScroll:true});
 if(still)return;
 // The yellow paper pulls away before the letters rise through their mask.
 deck.getAnimations({subtree:true}).forEach(a=>a.cancel());
 const ease='cubic-bezier(.2,.88,.25,1)';
 const cover=deck.firstElementChild;
 cover.animate([{clipPath:'inset(100% 0 0)'},{clipPath:'inset(0% 0 0)'}],{duration:330,easing:ease});
 [...cover.querySelectorAll('.greeting span')].forEach((l,i)=>l.animate(
  [{transform:'translateY(115%)'},{transform:'translateY(0)'}],
  {duration:450,delay:180+54*i,easing:ease,fill:'backwards'}));
 cover.querySelector('.signature').animate([{opacity:0},{opacity:1}],{duration:280,delay:540,fill:'backwards'})
}
toggle.onclick=()=>presentation(deck.hidden);

function filters(){
 get('filters').innerHTML=cats.map(([id,label])=>button(label,'data-cat="'+id+'" aria-pressed="'+(id===filter)+'"')).join('')
}
function archive(){
 jump?.kill();const first=index.hidden;
 index.hidden=false;roll.inert=true;mark(active);
 if(first){if(!entries.children.length)list();gsap.fromTo(index,{yPercent:80},{yPercent:0,duration:still?0:.46,ease:'power3.out'})}
}
function list(){
 const rows=projects.filter(item=>filter==='all'||chapters.find(c=>c.id===filter).groups.some(g=>g.project===item));
 entries.innerHTML=rows.map(p=>`<section class="entry" data-id="${p.id}"><button class="titleRow" aria-expanded="false"><span class="serial">${pad(p.id+1)}</span><strong>${p.name}</strong><span>${p.type}</span><i>+</i></button><div class="details" hidden></div></section>`).join('');
 expand(rows.find(p=>p.id===opened)||rows[0],false)
}
function expand(item,animate=true){
 opened=item?.id;
 for(const row of entries.children){
  const b=row.firstElementChild,box=row.lastElementChild,chosen=+row.dataset.id===opened;
  b.setAttribute('aria-expanded',chosen);b.lastElementChild.textContent=chosen?'−':'+';
  box.hidden=!chosen;if(!chosen){box.replaceChildren();continue}
  const clips=['all','motion'].includes(filter)?item.movies.length:0;
  const nums=filter==='all'?Array.from({length:item.count},(_,i)=>item.from+i):chapters.find(c=>c.id===filter).groups.find(g=>g.project===item).pages;
  box.innerHTML='<div class="reel"></div><div class="tools">'+button('View project'+' ↗','class="read" data-n="'+(nums[0]-item.from)+'"')+(clips?button('▶ '+'Motion','data-n="'+item.count+'"'):'')+(nums.length>1?button('←','data-shift="-1" aria-label="Previous"')+button('→','data-shift="1" aria-label="Next"'):'')+'</div>';
  const strip=box.firstElementChild;
  strip.innerHTML=(clips?filmCards(item):'')+nums.map(page=>{const i=page-item.from;return `<button class="plate" data-n="${i}" aria-label="${item.name} · ${i+1}"><img loading="lazy" src="${source(item.from+i)}" alt=""></button>`}).join('');
  if(animate){gsap.fromTo(box,{opacity:0,y:10},{opacity:1,y:0,duration:still?0:.32});index.scrollTo({top:row.offsetTop-8,behavior:still?'instant':'smooth'})}
 }
}
get('filters').onclick=e=>{if(!e.target.dataset.cat)return;filter=e.target.dataset.cat;opened=null;filters();list();index.scrollTop=0};
entries.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 const r=b.closest('.entry'),item=projects[r.dataset.id];
 if(b.classList.contains('titleRow'))expand(item.id===opened?null:item);
 else if(b.dataset.shift){const strip=r.querySelector('.reel');strip.scrollBy({left:+b.dataset.shift*(strip.firstChild.offsetWidth+14),behavior:still?'instant':'smooth'})}
 else show(item,clickedMedia(item,+b.dataset.n,e),filter)
};
// Keep navigation within the selected chapter. Project view includes all its pages.
let queue=[];
function show(item,n,kind='all'){
 const group=chapters.find(c=>c.id===kind)?.groups.find(g=>g.project===item);
 const pages=group?group.pages.map(page=>page-item.from):Array.from({length:item.count},(_,i)=>i);
 const films=item.movies.map((_,i)=>item.count+i);
 queue=kind==='motion'?[...films,...pages]:group?pages:[...pages,...films];
 selected=item;focusBefore=document.activeElement;viewer.hidden=false;
 for(const el of cab.children)if(el!==viewer)el.inert=true;
 get('backProject').focus({preventScroll:true});renderMedia(queue.indexOf(n))
}
function clearMedia(){
 const video=display.querySelector('video');
 if(video){
  video.onerror=null;
  video.pause();
  video.removeAttribute('src');
  video.load()
 }
 display.replaceChildren();display.classList.remove('zoom');display.scrollTo(0,0)
}
function zoom(){
 get('full').textContent=display.classList.toggle('zoom')?'Fit image':'Zoom in'
}
get('full').onclick=zoom;
function startFilm(video){
 // If autoplay is blocked, keep the native play button and sound enabled.
 video.play().catch(error=>{
  if(video.isConnected&&error.name==='NotAllowedError')video.focus({preventScroll:true})
 })
}
const silentFilms=new Set(['insta1','insta2','insta3','kabbani-sale']);
function renderMedia(i){
 if(i<0||i>=queue.length)return;
 position=i;clearMedia();
 const item=selected,n=queue[i],key=item.movies[n-item.count],clip=!!key;
 const media=document.createElement(clip?'video':'img');
 get('full').hidden=clip;get('full').textContent='Zoom in';
 if(clip){
  media.controls=true;media.playsInline=true;media.poster='work/media/'+key+'.jpg';
  media.setAttribute('aria-label',filmName(key));
  media.muted=false;
  let fallback=false;
  media.onerror=()=>{
   if(!media.isConnected||!media.error)return;
   if(!fallback){
    fallback=true;
    media.src='work/films/'+key+'.mp4?retry=1';
    startFilm(media);
    return
   }
   clearMedia();
   const retry=document.createElement('button');
   retry.textContent='Video unavailable · Retry';
   retry.onclick=()=>renderMedia(i);
   display.append(retry);
   retry.focus()
  };
  media.src='work/films/'+key+'.mp4'
 }else{
  media.src=source(item.from+n);media.alt=item.name+' · '+(n+1);media.onclick=e=>{
   const target=clickedMedia(item,n,e);
   if(target===n||display.classList.contains('zoom'))zoom();else renderMedia(queue.indexOf(target))
  };
  if(motionPages[item.from+n])media.style.cursor='pointer'
 }
 display.append(media);
 if(clip){
  if(silentFilms.has(key)){
   const note=document.createElement('span');
   note.className='audio-note';note.textContent='No audio in source';display.append(note)
  }
  startFilm(media)
 }
 viewer.querySelector('strong').textContent=item.name+(clip?' · '+filmName(key):'');
 viewer.querySelector('output').textContent=pad(i+1)+' / '+pad(queue.length);
 get('prevPage').disabled=i===0;get('nextPage').disabled=i===queue.length-1;
 const picks=get('filmPicker');picks.hidden=!queue.includes(item.count);
 picks.innerHTML=picks.hidden?'':item.movies.map((k,j)=>button('▶ '+filmName(k),'data-choice="'+queue.indexOf(item.count+j)+'" aria-pressed="'+(k===key)+'"')).join('');
 picks.querySelector('[aria-pressed=true]')?.scrollIntoView({inline:'nearest',block:'nearest'})
}
get('filmPicker').onclick=e=>{if(e.target.dataset.choice!=null)renderMedia(+e.target.dataset.choice)};
function back(){
 clearMedia();viewer.hidden=true;for(let el of cab.children)el.inert=false;
 tabs.inert=!deck.hidden;index.inert=!deck.hidden;roll.inert=!deck.hidden||!index.hidden;focusBefore?.focus({preventScroll:true})
}
get('prevPage').onclick=()=>renderMedia(position-1);
get('nextPage').onclick=()=>renderMedia(position+1);
get('backProject').onclick=back;
gsap.registerPlugin(ScrollTrigger);
function closeDesk(){
 if(closing||!dialog.open)return;
 closing=true;
 if(!viewer.hidden)back();
 if(still){finish();return}
 timeline.reverse()
}
function finish(){
 jump?.kill();st?.kill();timeline?.kill();gsap.set(cab,{clearProps:'clipPath'});gsap.set($('shot'),{clearProps:'transform,transformOrigin'});
 dialog.close();if(!deck.hidden)presentation(false);wind=oldWind;dirty=true;busy=closing=false;
 trigger.focus({preventScroll:true})
}
function enter(e){

 e.preventDefault();if(dialog.open)return;
 stop();oldWind=wind;wind=false;busy=true;
 dialog.showModal();index.hidden=true;roll.inert=false;active=0;
 filter='all';opened=null;entries.replaceChildren();roll.scrollTop=0;delete tabs.dataset.current;tabs.scrollLeft=0;fill();
 gsap.set(cab,{clearProps:'transform,opacity'});gsap.set(lid,{clearProps:'transform,opacity,visibility'});
 const r=trigger.getBoundingClientRect(),box=cab.getBoundingClientRect(),shot=$('shot'),s=shot.getBoundingClientRect();
 const cx=r.left+r.width/2,cy=r.top+r.height/2;
 const initial={clipPath:'polygon(0% 8%,54% 8%,56% 7%,59% 1%,61% 0%,81% 0%,83% 1%,86% 7%,88% 8%,100% 8%,100% 100%,0% 100%)',x:cx-box.left-box.width/2,y:cy-box.top-box.height/2,scaleX:r.width/box.width,scaleY:r.width*.23/box.height,rotation:-11,skewX:55,opacity:0};
 st=ScrollTrigger.create({scroller:roll,start:0,end:()=>last*roll.clientHeight,onUpdate:self=>slide(self.progress)});
 slide(0);st.refresh();layout();
 gsap.set(shot,{transformOrigin:(cx-s.x)+'px '+(cy-s.y)+'px'});
 timeline=gsap.timeline({paused:true,onReverseComplete:finish,onComplete:()=>{busy=false}});
 timeline.fromTo(shade,{opacity:0},{opacity:1,duration:.68},0)
 .to(shot,{scale:1.32,duration:.78,ease:'power2.inOut'},0)
 .fromTo(cab,initial,{x:0,y:0,scaleX:1,scaleY:1,skewX:0,rotation:0,duration:.8,ease:'power3.inOut'},0)
 .to(cab,{opacity:1,duration:.13},0)
 .to(cab,{clipPath:'polygon(0% 0%,54% 0%,56% 0%,59% 0%,61% 0%,81% 0%,83% 0%,86% 0%,88% 0%,100% 0%,100% 100%,0% 100%)',duration:.28},.68)
 .to(lid,{rotationX:-104,duration:.72,ease:'power2.inOut'},.63)
 .set(lid,{autoAlpha:0},1.35);
 if(still)timeline.progress(1);else timeline.play()
}
trigger.addEventListener('click',enter);
trigger.setAttribute('aria-haspopup','dialog');
get('exitMedia').onclick=get('exitDesk').onclick=closeDesk;shade.onclick=closeDesk;
dialog.oncancel=e=>{e.preventDefault();if(!viewer.hidden)back();else if(!deck.hidden)presentation(false);else if(!index.hidden)go(active);else closeDesk()};
dialog.onkeydown=e=>{
 if(!viewer.hidden){if(e.target.tagName==='VIDEO')return;
 if(e.key==='ArrowLeft')get('prevPage').click();if(e.key==='ArrowRight')get('nextPage').click();return}
 if(!deck.hidden||!index.hidden||busy)return;
 let delta=['ArrowDown','PageDown','ArrowRight'].includes(e.key)?1:['ArrowUp','PageUp','ArrowLeft'].includes(e.key)?-1:0;
 if(delta){e.preventDefault();go(Math.max(0,Math.min(featured.length,active+delta)))}
};
window.addEventListener('resize',()=>{if(dialog.open){layout();st?.refresh()}});
})();
