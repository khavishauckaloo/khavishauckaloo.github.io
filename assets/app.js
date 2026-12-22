(()=>{const R=document.documentElement,B=R.dataset.root||"",$=s=>document.querySelector(s),U=x=>/^https?:/.test(x.u)?x.u:B+x.u,esc=v=>String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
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

// Download menu: close it on a click elsewhere or Escape
document.querySelectorAll("details.dldrop").forEach(d=>{addEventListener("click",e=>{if(!d.contains(e.target))d.open=false});
addEventListener("keydown",e=>{if(e.key==="Escape"&&d.open){d.open=false;d.querySelector("summary").focus()}})});

// Links marked "keep updated" follow the matching file of the newest release
;(async()=>{const links=[...document.querySelectorAll(".dlmenu a[data-keep]")];const done={};
for(const a of links){const m=a.href.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/releases\/download\//);if(!m)continue;
const key="rel:"+m[1];let files=done[key];
if(!files){try{files=JSON.parse(sessionStorage.getItem(key))}catch(e){}}
if(!files){try{const r=await fetch("https://api.github.com/repos/"+m[1]+"/releases/latest");if(!r.ok)continue;
files=(await r.json()).assets.map(f=>({n:f.name,u:f.browser_download_url}));try{sessionStorage.setItem(key,JSON.stringify(files))}catch(e){}}catch(e){continue}}
done[key]=files;
// Version numbers may change between releases; everything else in the name must match
const same=new RegExp("^"+a.dataset.keep.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/(?<![a-z\d])v?\d+(?:\\\.\d+)+|(?<![a-z\d])v\d+/gi,"v?\\d+(?:\\.\\d+)*")+"$","i");
const f=files.find(f=>f.n===a.dataset.keep)||files.find(f=>same.test(f.n));
if(f&&f.u.startsWith("https://github.com/")){a.href=f.u;a.querySelector("span").textContent=f.n}}})();

// Screenshot slideshow: buttons, arrow keys, swipe (native scrolling) and mouse drag
document.querySelectorAll("figure.gallery").forEach(fig=>{const box=fig.querySelector(".slides"),count=fig.querySelector(".gcount"),btns=[...fig.querySelectorAll(".gbtn")];
const all=()=>[...box.children],at=()=>Math.round(box.scrollLeft/(box.clientWidth||1));
const show=i=>{const n=all().length;if(n)box.scrollTo({left:((i%n)+n)%n*box.clientWidth,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})};
const update=()=>{const n=all().length;if(count)count.textContent=Math.min(at()+1,n)+" / "+n};
const drop=img=>{img.remove();const n=all().length;if(!n)fig.hidden=true;if(n<2){fig.classList.remove("many");btns.forEach(b=>b.remove());if(count)count.remove()}else update()};
all().forEach(img=>{if(img.complete&&!img.naturalWidth&&img.src)drop(img);else img.addEventListener("error",()=>drop(img))});
box.addEventListener("scroll",update,{passive:true});
btns.forEach(b=>b.addEventListener("click",()=>show(at()+(b.classList.contains("next")?1:-1))));
box.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();show(at()+(e.key==="ArrowRight"?1:-1))}});
let x=null,start=0,from=0;
box.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button||all().length<2)return;x=e.clientX;start=box.scrollLeft;from=at();box.classList.add("drag");box.setPointerCapture(e.pointerId)});
box.addEventListener("pointermove",e=>{if(x!==null)box.scrollLeft=start-(e.clientX-x)});
const end=e=>{if(x===null)return;const d=e.clientX-x;x=null;box.classList.remove("drag");const n=all().length;show(Math.max(0,Math.min(n-1,Math.abs(d)>40?from+(d<0?1:-1):from)))};
box.addEventListener("pointerup",end);box.addEventListener("pointercancel",end);
addEventListener("resize",()=>{box.scrollLeft=at()*box.clientWidth})});
