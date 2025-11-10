// Compact build: access pane => IG message; 'beyourself' reveals discount code.
const BEATSTARS_URL = "https://www.beatstars.com/sevvyn_";
const isMobile = () => window.matchMedia("(max-width: 900px)").matches;
let audioCtx=null; function initAudio(){ if(audioCtx) return; audioCtx=new (window.AudioContext||window.webkitAudioContext)(); }
document.addEventListener('pointerdown', ()=>initAudio(), {once:true}); document.addEventListener('keydown', ()=>initAudio(), {once:true});
const audio=document.getElementById('audio'); const nowPlaying=document.getElementById('nowPlaying'); const seekBar=document.getElementById('seekBar');
function cleanTitle(t){ return t.split(' —')[0].split(' -')[0]; }
let currentIndex=0; function loadTrackByIndex(i){ currentIndex=(i+TRACKS.length)%TRACKS.length; audio.src=TRACKS[currentIndex].src; const t=cleanTitle(TRACKS[currentIndex].title); nowPlaying.textContent=`> [${t}]`; }
function showPlayerDesktop(){ const pRoot=document.getElementById('player-root'); pRoot.style.display='block'; pRoot.style.left='50%'; pRoot.style.top='9%'; pRoot.style.transform='translate(-50%,-9%)'; }
const out=document.getElementById('terminal-output'); function appendLine(t){ const d=document.createElement('div'); d.textContent=t; out.appendChild(d); out.scrollTop=out.scrollHeight; }
function typeLines(arr){ out.textContent=""; arr.forEach((t,i)=> setTimeout(()=>{ appendLine(t); }, i*60)); }
const pane=document.getElementById('pane'), mainview=document.getElementById('mainview'), paneTitle=document.getElementById('paneTitle'), paneTerm=document.getElementById('paneTerm');
function addPaneLine(s){ const d=document.createElement('div'); d.className='tline'; d.textContent=s; paneTerm.appendChild(d); paneTerm.scrollTop=paneTerm.scrollHeight; }
function openPane(key){ paneTitle.textContent=`/${key}`; mainview.classList.add('hidden'); pane.classList.remove('hidden'); pane.classList.add('show'); renderPane(key); }
function closePane(){ pane.classList.remove('show'); setTimeout(()=>{ pane.classList.add('hidden'); mainview.classList.remove('hidden'); },160); }
function renderInfo(){ return [`> [back]`,`> links:`,`> instagram.com/sevvyn`,`> soundcloud.com/sevvyn`,`done_`]; }
const ACCESS_CODES = { "v7-access": [], "beyourself": ["discount"] };
function unlockByCode(code){ const items=ACCESS_CODES[code]; return items?{ok:true,added:items}: {ok:false}; }
async function renderPane(section){
  paneTerm.innerHTML=""; addPaneLine(`loading /${section}...`); setTimeout(()=>{
    if(section==='info'){ paneTerm.innerHTML=""; renderInfo().forEach(addPaneLine); attachBack(); return; }
    if(section==='access'){ paneTerm.innerHTML=""; ["> [back]","> unlocks drop on instagram","> follow: instagram.com/sevvyn","> codes appear in stories/highlights","> enter codes here: access <code>","done_"].forEach(addPaneLine); attachBack(); return; }
    if(section==='beats'){ paneTerm.innerHTML=""; ["> [back]","> player loaded","> use [▶︎] to start","done_"].forEach(addPaneLine); attachBack(); return; }
  },120);
}
function attachBack(){ const node=[...paneTerm.querySelectorAll('.tline')].find(n=>/\[back\]/i.test(n.textContent)); if(!node) return; node.innerHTML=node.textContent.replace(/\[back\]/i,'<span class="titem" data-back>[back]</span>'); paneTerm.querySelector('[data-back]').onclick=()=>closePane(); }
const COMMANDS = {
  help: ()=> appendLine("> commands: beats | store | info | access <code> | clear | open <info|access> | theme <neon|mono>"),
  beats: ()=>{ typeLines(["> opening player...", "> loading tracks...", "> done_"]); loadTrackByIndex(0); showPlayerDesktop(); },
  store: ()=>{ typeLines(["> opening BeatStars portal...", "> done_"]); window.open(BEATSTARS_URL, "_blank", "noopener,noreferrer"); },
  info: ()=>{ typeLines(["> whoami: producer from Poland", "> done_"]); openPane('info'); },
  clear: ()=>{ out.textContent=""; },
  open: (arg)=>{ if(['info','access'].includes(arg)) openPane(arg); else appendLine("> usage: open info|access"); },
  access: (arg)=>{
    if(!arg) return appendLine("> usage: access <code>");
    const res=unlockByCode(arg);
    if(res.ok){
      if(arg.toLowerCase()==='beyourself'){
        const code="SEVVYN10";
        appendLine("> code accepted.");
        appendLine("> BeatStars discount code:");
        appendLine("> ------------------------");
        appendLine("> " + code);
        appendLine("> ------------------------");
        try{ navigator.clipboard.writeText(code); appendLine("> copied to clipboard."); }catch(e){}
      } else { appendLine("> code accepted."); }
    } else appendLine("> invalid code.");
  },
  theme: (arg)=>{ if(!arg) return appendLine("> usage: theme <neon|mono>"); document.documentElement.classList.toggle('theme-mono', arg==='mono'); appendLine(`> theme: ${arg}`); }
};
document.getElementById('cli-input').addEventListener('keydown', e=>{ if(e.key==='Enter'){ const v=e.target.value.trim(); if(!v) return; appendLine("> "+v); const [c,...r]=v.split(/\s+/); const fn=COMMANDS[c.toLowerCase()]; fn?fn(r.join(" ")):appendLine("> unknown. try: help"); e.target.value=""; }});
document.querySelectorAll('.menu-vertical .item').forEach(el=>{ el.tabIndex=0; el.onclick=()=>{ const key=el.dataset.section; if(key!=='store') typeLines([`> opening ${key}...`, `> done_`]); if(key==='beats') { loadTrackByIndex(0); showPlayerDesktop(); } else if(key==='store'){ window.open(BEATSTARS_URL, "_blank", "noopener,noreferrer"); } else openPane(key); }; });
(function boot(){ const boot=document.getElementById('boot'); const bf=document.getElementById('bfill'); let p=0; const t=setInterval(()=>{ p=Math.min(100,p+5); bf.style.width=p+'%'; if(p>=100){ clearInterval(t); boot.style.opacity='0'; setTimeout(()=>{ boot.style.display='none'; document.getElementById('xp-root').style.display='block'; document.getElementById('dock').style.opacity='1'; typeLines(["> Welcome to SevvynOS", "> type 'store' to open BeatStars", "> type 'help' to see commands"]); },250); } },80); })();
