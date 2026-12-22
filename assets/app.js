(()=>{const USER="khavishauckaloo",TOPIC="portfolio",CATS=[["Apps", "app"], ["Scripts", "script"]],TYPES={"Apps": [["Productivity", "productivity"], ["Privacy", "privacy"], ["Media", "media"], ["Automation", "automation"]], "Scripts": [["Developer tools", "developer-tools"], ["Encryption", "cryptography"]]},OTHER="Other",R=document.documentElement,B=R.dataset.root||"",$=s=>document.querySelector(s),U=x=>/^https?:/.test(x.u)?x.u:B+x.u,esc=v=>String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const D=$("#s"),I=$("#q"),L=$("#l"),SC=$("#fscope");let sel=0,res=[],scope="";
const GRP=["Projects","Pages"];
function row(x,i){const glyph=`<svg class="i"><use href="#i-${esc(x.i||"code")}"/></svg>`;const img=x.p?`<img class="ai" src="${esc(x.p)}" alt="" width="28" height="28" onerror="this.remove()">`:"";return `<li data-i="${i}"${i===sel?' class="sel"':''}><a href="${esc(U(x))}"><span class="ib sm">${img}${glyph}</span><span class="txt"><b>${esc(x.t)}</b><br><span>${esc(x.d)}</span></span></a></li>`}
function draw(){const q=I.value.trim().toLowerCase();res=SITE.filter(x=>(!scope||x.c===scope)&&(x.t+" "+x.d).toLowerCase().includes(q)).sort((a,b)=>GRP.indexOf(a.g)-GRP.indexOf(b.g));sel=res.length?0:-1;if(!res.length){L.innerHTML='<li class="empty">No matches. Try another keyword.</li>';return}let h="",seen="";res.forEach((x,i)=>{if(x.g!==seen){seen=x.g;h+=`<li class="grp">${esc(seen)}</li>`}h+=row(x,i)});L.innerHTML=h}
function items(){return [...L.querySelectorAll("li[data-i]")]}
function mark(){items().forEach(e=>{const on=+e.dataset.i===sel;e.classList.toggle("sel",on);if(on)e.scrollIntoView({block:"nearest"})})}
function open(){if(D.open)return;D.showModal();I.value="";draw();I.focus()}
function resetSearch(){I.value="";sel=0;res=[];L.replaceChildren()}
if(SC)SC.onclick=e=>{const b=e.target.closest(".fchip");if(!b)return;scope=b.dataset.c||"";[...SC.children].forEach(x=>x.classList.toggle("on",x===b));draw();I.focus()};
$("#so").onclick=open;
addEventListener("keydown",e=>{const t=e.target.tagName;if((e.key=="k"&&(e.ctrlKey||e.metaKey))||(e.key=="/"&&t!=="INPUT"&&t!=="TEXTAREA"&&!e.metaKey&&!e.ctrlKey)){e.preventDefault();open()}});
I.oninput=draw;
I.onkeydown=e=>{if(e.key==="ArrowDown"){if(res.length)sel=Math.min(sel+1,res.length-1);mark();e.preventDefault()}else if(e.key==="ArrowUp"){if(res.length)sel=Math.max(sel-1,0);mark();e.preventDefault()}else if(e.key==="Enter"&&res[sel]){e.preventDefault();location=U(res[sel])}};
D.addEventListener("close",resetSearch);D.onclick=e=>{if(e.target===D)D.close()};L.addEventListener("click",e=>{if(e.target.closest("a"))D.close()});
document.querySelectorAll("[data-c]").forEach(b=>b.onclick=async()=>{const s=b.querySelector("span");try{await navigator.clipboard.writeText(b.dataset.c);s.textContent="Copied"}catch(e){s.textContent="Select and copy"}setTimeout(()=>s.textContent="Copy",1800)});
(async()=>{const g=$("#grid");if(!g)return;let d;try{d=JSON.parse(sessionStorage.getItem("repos"))}catch(e){}
if(!d){try{const r=await fetch("https://api.github.com/users/"+USER+"/repos?per_page=100&sort=pushed");if(!r.ok)return;d=await r.json();try{sessionStorage.setItem("repos",JSON.stringify(d))}catch(e){}}catch(e){return}}
const live=new Set(d.filter(r=>!r.archived&&(r.topics||[]).includes(TOPIC)).map(r=>r.name));[...g.children].forEach(c=>{if(!live.has(c.dataset.slug))c.remove()});
const have=new Set([...g.children].map(c=>c.dataset.slug));
d.filter(r=>!r.fork&&!r.archived&&(r.topics||[]).includes(TOPIC)&&!have.has(r.name)).forEach(r=>{const a=document.createElement("a");a.className="card";a.href=r.html_url+((r.topics||[]).includes("app")?"/releases/latest":"");a.dataset.slug=r.name;a.dataset.cat=pick(r.topics,CATS,OTHER);a.dataset.type=pick(r.topics,TYPES[a.dataset.cat]||[],"");a.dataset.topics=(r.topics||[]).join(" ");
a.innerHTML='<span class="ib"><img class="ai" src="https://raw.githubusercontent.com/'+USER+'/'+r.name+'/HEAD/.github/icon.png" alt="" width="40" height="40" onerror="this.remove()"><svg class="i"><use href="#i-code"/></svg></span><svg class="i go"><use href="#i-arrow-up-right"/></svg><h3></h3><p></p><ul class="chips"></ul>';
a.querySelector("h3").textContent=r.name;a.querySelector("p").textContent=r.description||"Open source project on GitHub";
if(r.language){const l=document.createElement("li");l.textContent=r.language;a.querySelector("ul").append(l)}
g.append(a);SITE.push({c:pick(r.topics,CATS,OTHER),t:r.name,u:r.html_url,d:r.description||"Project on GitHub",g:"Projects",i:"code",p:"https://raw.githubusercontent.com/"+USER+"/"+r.name+"/HEAD/.github/icon.png"})});refilter()})();
const pick=(topics,pairs,fb)=>{for(const[l,tp]of pairs)if((topics||[]).includes(tp))return l;return fb};
let refilter=()=>{};
(()=>{const bar=$("#fcat");if(!bar)return;
const subs=[...document.querySelectorAll(".filters.sub")],grid=$("#grid"),count=$("#fcount"),find=$("#pq"),clr=$(".pclear");
let cat="",typ="",q="";
const clearChips=s=>[...s.children].forEach(x=>x.classList.toggle("on",!x.dataset.type));
function apply(){
const live=subs.find(s=>s.dataset.for===cat)||null;
subs.forEach(s=>{const on=s===live;s.hidden=!on;if(!on)clearChips(s)});
if(!live)typ="";
const cards=[...grid.querySelectorAll(".card")];let n=0;
const words=q.split(/\s+/).filter(Boolean);
cards.forEach(c=>{const name=(c.dataset.slug+" "+(c.querySelector("h3")?.textContent||"")).toLowerCase();
const hay=name+" "+c.textContent.toLowerCase();
const hits=words.every(w=>hay.includes(w));
const ok=(!cat||c.dataset.cat===cat)&&(!typ||c.dataset.type===typ)&&(!words.length||hits);
c.hidden=!ok;c.style.order=words.length&&ok&&!words.some(w=>name.includes(w))?"1":"";if(ok)n++});
if(clr)clr.hidden=!q;
if(count)count.textContent=n===cards.length?"":(n?`${n} of ${cards.length} shown`:`Nothing matches${q?' "'+q+'"':""}`)}

refilter=apply;
if(find){find.oninput=()=>{q=find.value.trim().toLowerCase();apply()};
find.onkeydown=e=>{if(e.key==="Escape"&&find.value){e.stopPropagation();find.value="";q="";apply()}}}
if(clr)clr.onclick=()=>{find.value="";q="";apply();find.focus()};
bar.onclick=e=>{const b=e.target.closest(".fchip");if(!b)return;cat=b.dataset.cat||"";typ="";
[...bar.children].forEach(x=>x.classList.toggle("on",x===b));subs.forEach(clearChips);apply()};
subs.forEach(s=>s.onclick=e=>{const b=e.target.closest(".fchip");if(!b)return;typ=b.dataset.type||"";
[...s.children].forEach(x=>x.classList.toggle("on",x===b));apply()});
apply()})();
let ty="",on=0;addEventListener("keydown",e=>{if(e.target.tagName=="INPUT")return;ty=(ty+e.key).slice(-6);if(ty=="matrix")rain()});
function rain(){if(on||matchMedia("(prefers-reduced-motion:reduce)").matches)return;on=1;const c=document.createElement("canvas");c.id="rain";document.body.append(c);const x=c.getContext("2d");let w,h,k;const f=()=>{w=c.width=innerWidth;h=c.height=innerHeight;k=Array.from({length:Math.ceil(w/16)},()=>Math.random()*h)};f();addEventListener("resize",f);
setInterval(()=>{if(document.hidden)return;x.clearRect(0,0,w,h);x.fillStyle=getComputedStyle(R).getPropertyValue("--ac");x.font="14px monospace";k.forEach((y,i)=>{for(let j=0;j<10;j++){x.globalAlpha=1-j/10;x.fillText("01{}</>"[Math.random()*7|0],i*16,y-j*16)}k[i]=y>h+160&&Math.random()>.97?0:y+16})},80)}
})();
;(async()=>{try{const r=await fetch("https://api.github.com/users/khavishauckaloo/social_accounts");if(!r.ok)return;
for(const s of await r.json()){const h=new URL(s.url).hostname.replace("www.","");document.querySelectorAll('a[href*="'+h+'/"]').forEach(e=>e.href=s.url)}}catch(e){}})();

// Download dropdown: offers only the platforms that have a file in the latest release
;(async()=>{const btn=document.querySelector(".dls a.dl");if(!btn)return;
const m=btn.href.match(/github\.com\/([^/]+\/[^/]+)\/releases/);if(!m)return;
const OS=[["Windows",/\.(exe|msi|msix)$|(windows|win32|win64|[-_.]win[-_.]).*\.(zip|7z)$/i],
["macOS",/\.(dmg|pkg)$|(macos|darwin|osx|[-_.]mac[-_.]).*\.(zip|tar\.gz|tgz)$/i],
["Linux",/\.(appimage|deb|rpm|flatpak|snap)$|linux.*\.(zip|tar\.gz|tar\.xz|tgz)$/i]];
let files;const key="rel:"+m[1];
try{files=JSON.parse(sessionStorage.getItem(key))}catch(e){}
if(!files){try{const r=await fetch("https://api.github.com/repos/"+m[1]+"/releases/latest");if(!r.ok)return;
files=(await r.json()).assets.map(a=>({n:a.name,u:a.browser_download_url,s:a.size}));
try{sessionStorage.setItem(key,JSON.stringify(files))}catch(e){}}catch(e){return}}
const menu=document.createElement("div");menu.className="dlmenu";
for(const[os,re]of OS){const found=files.filter(f=>re.test(f.n)&&f.u.startsWith("https://github.com/"));if(!found.length)continue;
const h=document.createElement("b");h.textContent=os;menu.append(h);
for(const f of found){const a=document.createElement("a");a.href=f.u;a.textContent=f.n;
const s=document.createElement("small");s.textContent=(f.s/1048576).toFixed(1)+" MB";a.append(s);menu.append(a)}}
const note=btn.closest(".dls").nextElementSibling;
if(!menu.children.length)return; // no installers: keep a plain link to the release
const d=document.createElement("details");d.className="dldrop";const sum=document.createElement("summary");sum.className="btn pri";sum.textContent="Download \u25BE";
d.append(sum,menu);btn.replaceWith(d);if(note&&note.classList.contains("sub"))note.textContent="Files from the latest release on GitHub.";
addEventListener("click",e=>{if(!d.contains(e.target))d.open=false});
addEventListener("keydown",e=>{if(e.key==="Escape"&&d.open){d.open=false;sum.focus()}})})();
