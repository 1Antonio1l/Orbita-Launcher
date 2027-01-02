
const el=id=>document.getElementById(id);
const langParam=new URLSearchParams(location.search).get('lang');
const it=(langParam||(document.documentElement.lang==='it'?'it':navigator.language)||'en').startsWith('it');
if(it!==(document.documentElement.lang==='it')){
 document.documentElement.lang=it?'it':'en';
 const demo=el('homeDemo');
 demo.src=demo.src.replace(/home-(en|it)\.png/,it?'home-it.png':'home-en.png');
 demo.alt=["Orbita Home demo with Beyond the Peaks in Continue watching, music and favorite apps", "Home dimostrativa di Orbita con Oltre le vette in Continua a guardare, musica e app preferite"][it?1:0];
 const local={

  "homeTitle": [
    "The Orbita Home screen",
    "La Home di Orbita"
  ],
  "title": [
    "Download both APKs",
    "Scarica entrambi gli APK"
  ],
  "intro": [
    "Handles the Home button and power controls.",
    "Gestisce il tasto Home e lo spegnimento."
  ],
  "info": [
    "Your new TV Home screen.",
    "È la nuova schermata Home della TV."
  ],
  "one": [
    "Save the file and install it with ADB TV.",
    "Conserva il file e installalo con ADB TV."
  ],
  "two": [
    "Install the APK directly.",
    "Installa direttamente l’APK."
  ],
  "help": [
    "Setup guide ↗",
    "Guida all’installazione ↗"
  ],
  "themes": [
    "Three ways to light up Home",
    "Tre modi per illuminare la Home"
  ],
  "ambientText": [
    "Orbita Ambient picks up the color of the app you highlight. Choose a theme to preview its lighting.",
    "Orbita Ambient riprende il colore dell’app che selezioni. Scegli un tema per vedere come cambia la luce."
  ],
  "apps": [
    "Favorites",
    "Preferiti"
  ],
  "appText": [
    "Pin the apps you use most to Home. Press Down on the remote to see them all.",
    "Fissa sulla Home le app che usi di più. Premi Giù sul telecomando per vederle tutte."
  ],
  "musicText": [
    "See what’s playing on Home. Expand the island with your remote to pause the music or skip a track in compatible apps.",
    "Sulla Home vedi il brano in riproduzione. Espandi l’isola con il telecomando per mettere in pausa la musica o cambiare brano nelle app compatibili."
  ],
  "guide": [
    "What does Orbita Accessibility do?",
    "A cosa serve Orbita Accessibility?"
  ],
  "serviceText": [
    "Orbita Accessibility handles Home button mapping and power controls. Install it through ADB, then enable it in your TV’s Accessibility settings. If Home still opens the original launcher, enable Home button interception in Orbita’s Home screen settings.",
    "Orbita Accessibility gestisce la mappatura del tasto Home e i comandi di spegnimento. Installalo tramite ADB e attivalo nelle impostazioni di accessibilità della TV. Se il tasto Home apre ancora il launcher originale, in Orbita vai su Impostazioni → Schermata Home e attiva Intercetta tasto Home."
  ],
  "setup": [
    "Read the installation guide →",
    "Leggi la guida all’installazione →"
  ],
  "project": [
    "Official Orbita Launcher repository on GitHub ↗",
    "Progetto ufficiale di Orbita Launcher su GitHub ↗"
  ],
  "back": [
    "Back to downloads ↑",
    "Torna ai download ↑"
  ],
  "headline": [
    "Lightweight by design.\nPowerful by nature.",
    "Leggero per design.\nPotente per natura."
  ],
  "lead": [
    "A launcher under 1 MB with Dynamic Island and adaptive wallpapers.",
    "Un launcher sotto 1 MB con Dynamic Island e sfondi che si adattano alle tue app."
  ],
  "auto": [
    "Install once. Update from your couch.",
    "Installalo una volta. Aggiornalo dal divano."
  ],
  "install": [
    "Orbita checks for updates automatically. Install them right from the launcher with your remote.",
    "Orbita trova gli aggiornamenti in automatico. Con il telecomando li installi direttamente dal launcher."
  ],
  "hint": [
    "For Accessibility, cancel the installation prompt in Downloader. After installing with ADB TV, enable the service in your TV settings.",
    "Per Accessibility annulla l’installazione proposta da Downloader. Dopo l’installazione con ADB TV, attiva il servizio nelle impostazioni della TV."
  ],
  "watch": [
    "Continue watching",
    "Continua a guardare"
  ],
  "watchText": [
    "Pick up a film or series where you left off in apps that share playback progress with Android TV.",
    "Riprendi film e serie da dove eri rimasto nelle app che condividono i progressi con Android TV."
  ]
};
 for(const k of Object.keys(local))el(k).textContent=local[k][it?1:0];
 el('help').href=el('setup').href=el('help').href.replace(/GUID[EA].md$/,it?'GUIDA.md':'GUIDE.md');
 el('lang').textContent=it?'English':'Italiano';
 el('lang').href=it?'?lang=en':'?lang=it';
 document.title=it?'Orbita Launcher per Android TV e Google TV | Download ufficiale':'Orbita Launcher for Android TV and Google TV | Official download';
}
const repo='1Antonio1l/Orbita-Launcher';
function selectFiles(release){
 if(!release||release.draft||release.prerelease||!/^v\d+\.\d+\.\d+$/.test(release.tag_name))throw Error();
 const v=release.tag_name.slice(1);
 const assets=release.assets.filter(a=>a.state==='uploaded'&&a.size>0);
 const urls=['Orbita-Accessibility-'+v+'.apk','Orbita-'+v+'.apk'].map(name=>{
  const url='https://github.com/'+repo+'/releases/download/'+release.tag_name+'/'+name;
  if(!assets.some(a=>a.name===name&&a.browser_download_url===url))throw Error();
  return url;
 });
 return {urls,v};
}
el('back').addEventListener('click',e=>{e.preventDefault();window.scrollTo(0,0);el('service').focus();});
const root=document.documentElement;
const pointerMode=()=>{root.classList.remove('keys');root.classList.add('pointer')};
document.addEventListener('pointermove',pointerMode);
document.addEventListener('pointerdown',pointerMode);
// 132 downloads through 3.6.4 and 12 for superseded 3.6.5 launcher builds.
async function apkTotal(){
 let total=144;
 for(let page=1; ; page++){
  const res=await fetch('https://api.github.com/repos/'+repo+'/releases?per_page=100&page='+page,{cache:'no-store'});
  if(!res.ok)throw Error();
  const releases=await res.json();
  if(!Array.isArray(releases)||(!releases.length&&page===1))throw Error();
  for(const release of releases)if(!release.draft&&!release.prerelease)for(const file of release.assets)
   if(file.state==='uploaded'&&file.name.endsWith('.apk'))total+=file.download_count;
  if(releases.length<100)return total;
 }
}
if(new URLSearchParams(location.search).get('stats')==='1'){
 const stats=el('stats');
 stats.hidden=false;
 stats.textContent=it?'Conteggio download…':'Counting downloads…';
 apkTotal().then(n=>{
  stats.textContent=it?'Download totali degli APK · '+n+' (Launcher e Accessibility)':'Total APK downloads · '+n+' (Launcher and Accessibility)';
 }).catch(()=>{stats.textContent=it?'Conteggio temporaneamente non disponibile':'Download count temporarily unavailable';});
 const target=new URL(el('lang').href);target.searchParams.set('stats','1');el('lang').href=target.href;
}
const scene=document.querySelector('.lights');
const choices=Array.from(scene.querySelectorAll('button'));
const selectedTheme=()=>choices[Number(scene.dataset.mode)];
document.addEventListener('keydown',e=>{
 if(e.key==='Tab'||e.key.startsWith('Arrow')){
  root.classList.remove('pointer');root.classList.add('keys');
 }
 const k=e.key,links=Array.from(document.links);
 const dir=['ArrowRight','ArrowDown'].includes(k)?1:['ArrowLeft','ArrowUp'].includes(k)?-1:0;
 if(dir){
  e.preventDefault();
  const current=choices.indexOf(document.activeElement);
  if(current!==-1){
   if(k==='ArrowUp'){el('look').focus({preventScroll:true});window.scrollBy(0,-Math.floor(innerHeight*.7));return;}
   if(k==='ArrowDown'){el('setup').focus();return;}
   const next=(current+dir+choices.length)%choices.length;
   choices[next].focus();selectTheme(next);return;
  }
  if(document.activeElement!==el('look')&&!links.includes(document.activeElement)){
   el('service').focus({preventScroll:true});return;
  }
  if(dir>0&&document.activeElement===el('launcher')){el('look').focus();return;}
  if(dir<0&&document.activeElement===el('setup')){selectedTheme().focus();return;}
  if(document.activeElement===el('look')){
   if(dir<0){
    if(el('look').getBoundingClientRect().top < -10){window.scrollBy(0,-Math.floor(innerHeight*.7));return;}
    el('launcher').focus();return;
   }
   if(scene.getBoundingClientRect().bottom>innerHeight){window.scrollBy(0,Math.floor(innerHeight*.7));return;}
   selectedTheme().focus();return;
  }
  links[(links.indexOf(document.activeElement)+dir+links.length)%links.length].focus()}
});
fetch('https://api.github.com/repos/'+repo+'/releases/latest',{cache:'no-store'}).then(r=>r.json()).then(selectFiles).then(data=>{
 el('service').href=data.urls[0];el('launcher').href=data.urls[1];
}).catch(()=>{
 el('fallback').hidden=false;el('fallback').textContent=it?'Apri la release su GitHub e cerca i due APK in Assets.':'Open the GitHub release and look for both APKs under Assets.';
});

// The music preview is decorative. It never takes focus or plays audio.
const preview=document.querySelector('.island-art');
if(preview && 'IntersectionObserver' in window){
 let inView=false;
 const syncPreview=()=>preview.classList.toggle('playing',inView && !document.hidden);
 const observer=new IntersectionObserver(entries=>{
  inView=entries[entries.length-1].intersectionRatio>=.35;
  syncPreview();
 },{threshold:.35});
 observer.observe(preview);
 document.addEventListener('visibilitychange',syncPreview);
}

// Preview one cycle only. A manual choice always wins.
const walls=scene.querySelectorAll('.wall');
const captions=it?['Onde di luce verde menta','Il fascio caldo di un proiettore','Riflessi freddi sul vetro']:
 ['Waves of mint light','The warm beam of a projector','Cool reflections on glass'];
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
let timers=[],played=false;
function stopTour(){
 timers.forEach(clearTimeout);
 timers=[];
}
function selectTheme(index){
 scene.dataset.mode=index;
 el('themeName').textContent=choices[index].textContent;
 el('themeCaption').textContent=captions[index];
 choices.forEach((button,i)=>{
  button.setAttribute('aria-pressed',String(i===index));
  walls[i].classList.toggle('show',i===index);
 });
}
function manualTheme(){played=true;stopTour()}
choices.forEach((button,index)=>{
 button.addEventListener('focus',manualTheme);
 button.addEventListener('click',()=>{manualTheme();selectTheme(index)});
});
selectTheme(0);
scene.querySelector('.chips').hidden=false;
if('IntersectionObserver' in window){
 let visible=false;
 function syncTour(){
  if(!visible||document.hidden||motion.matches){stopTour();return;}
  if(played)return;
  played=true;
  timers=[1800,4100,6400].map((ms,i)=>setTimeout(()=>selectTheme((i+1)%3),ms));
 }
 const tour=new IntersectionObserver(entries=>{
  visible=entries[entries.length-1].intersectionRatio>=.65;
  syncTour();
 },{threshold:.65});
 tour.observe(scene);
 document.addEventListener('visibilitychange',syncTour);
 if(motion.addEventListener)motion.addEventListener('change',syncTour);
 else if(motion.addListener)motion.addListener(syncTour);

 // Content remains visible with JavaScript off or if observers are unavailable.
 const arrivals=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   arrivals.unobserve(entry.target);
   if(!motion.matches)entry.target.classList.add('arrive');
  }
 },{rootMargin:'0px 0px -24px 0px'});
 document.querySelectorAll('#look,#homeDemo,.island,.columns,#ambient,.guide').forEach(node=>{
  if(node.getBoundingClientRect().top>=innerHeight)arrivals.observe(node);
 });
}

// Keep the feature explanation near the downloads, without duplicating it below.
{
 const hint=el('hint'), oldGuide=el('guide')?.closest('.guide'), setup=el('setup');
 if(hint && oldGuide && setup){
  const purpose=document.createElement('p');
  purpose.id='companionPurpose';
  purpose.className='hint';
  purpose.style.lineHeight='1.5';
  const heading=document.createElement('strong');
  heading.style.color='#f5fbff';
  heading.style.fontWeight='700';
  heading.textContent=it?'A cosa serve Orbita Accessibility?':'What is Orbita Accessibility for?';
  const description=document.createTextNode(it?' Gestisce la mappatura del tasto Home e i comandi di spegnimento sui televisori compatibili.':' It handles Home-button mapping and power controls on compatible TVs.');
  purpose.append(heading,description);
  hint.after(purpose);
  oldGuide.replaceChildren(setup);
  oldGuide.classList.remove('guide');
 }
}

const starLink=el('starLink');
starLink.title=it?'Lascia una stella su GitHub':'Star Orbita on GitHub';
el('starAction').textContent=it?starLink.title:'Star on GitHub';
starLink.setAttribute('aria-label',starLink.title);
const counter=el('starCount');
if(counter)fetch('https://api.github.com/repos/'+repo,{cache:'no-cache'})
 .then(response=>response.ok?response.json():null)
 .then(data=>{
  const count=data?.stargazers_count;
  if(!Number.isSafeInteger(count)||count<0)return;
  counter.textContent=count.toLocaleString(it?'it-IT':'en-US');
  counter.hidden=false;
  starLink.setAttribute('aria-label',starLink.title+', '+counter.textContent+(it?(count===1?' stella':' stelle'):(count===1?' star':' stars')));
 }).catch(()=>{}); // Keep the link usable when GitHub is unavailable.
