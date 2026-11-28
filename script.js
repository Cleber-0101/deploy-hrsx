const DEFAULT_PHOTO = "data:image/jpeg;base64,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";
const TAGS = [
  {id:"integracao",   label:"Integração",                c:"#14a8d9"},
  {id:"usuario",      label:"Problema com usuário",      c:"#e9b04f"},
  {id:"terceirizado", label:"Problema com terceirizado", c:"#e5384f"},
  {id:"blackfriday",  label:"Black Friday",              c:"#a77bff"},
  {id:"plantao",      label:"Plantão",                   c:"#2bb497"}
];
/* busca segura: se faltar algum elemento no HTML, o resto do sistema continua funcionando */
const _miss = {};
const $ = id => document.getElementById(id) || (_miss[id] ||= (console.warn("Elemento não encontrado no HTML:", id), document.createElement("div")));

/* ---------- storage seguro ---------- */
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ toast("Não foi possível salvar no navegador"); return false; } }
};
const DEFAULT_CFG = {salario:5500, divisor:220, pctUtil:100, pctFds:100}; // hora extra paga a 100% em qualquer dia
let cfg      = {...DEFAULT_CFG, ...store.get("he_cfg2", {})};
let sessions = store.get("he_sessions", []);   // {id,start,end,tag,note,pct}
let running  = store.get("he_running", null);  // {start,tag,note}
let photo    = store.get("he_photo", {src:DEFAULT_PHOTO, x:0, y:0, z:1});
let selTag   = running ? running.tag : null;
let view     = new Date(); view.setDate(1);

/* ---------- helpers ---------- */
const pad = n => String(n).padStart(2,"0");
const hms = ms => { const s=Math.floor(ms/1000); return `${pad(Math.floor(s/3600))}:${pad(Math.floor(s%3600/60))}:${pad(s%60)}`; };
const hm  = ms => { const m=Math.round(ms/60000); const h=Math.floor(m/60), r=m%60; return h ? (r ? `${h}h${pad(r)}` : `${h}h`) : `${r}min`; };
const hhmm = t => { const d=new Date(t); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const dayKey = t => { const d=new Date(t); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; };
const fmtD = k => k.split("-").reverse().join("/");
const brl = v => "R$ " + (Math.round(v*100)/100).toLocaleString("pt-BR",{minimumFractionDigits:2, maximumFractionDigits:2});
const esc = t => t.replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tagOf = id => TAGS.find(t=>t.id===id) || {label:"Sem etiqueta", c:"#8b8b93"};
const cap = s => s[0].toUpperCase()+s.slice(1);
const wday = t => cap(new Date(t).toLocaleDateString("pt-BR",{weekday:"long"}));
let toastT;
function toast(msg, ms=2400){ const t=$("toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove("show"),ms); }

/* ---------- cálculo de hora extra ----------
   valor hora = salário / divisor (padrão 220h)
   seg–sex: +pctUtil (50%)   sáb/dom: +pctFds (100%)
   Se o período cruzar a meia-noite, cada pedaço usa o % do seu dia.
   Em cada registro dá para forçar 50% ou 100% (ex.: feriado). */
const valorHora = () => cfg.salario / cfg.divisor;
const isFds = t => { const w=new Date(t).getDay(); return w===0 || w===6; };
const pctDia = t => isFds(t) ? cfg.pctFds : cfg.pctUtil;
function calc(start, end, pctFixo){
  let v=0, t=start; const pcts=new Set();
  while(t<end){
    const d=new Date(t); const fim=Math.min(end, new Date(d.getFullYear(),d.getMonth(),d.getDate()+1).getTime());
    const pct = pctFixo!=null && pctFixo!=="" ? +pctFixo : pctDia(t); pcts.add(pct);
    v += (fim-t)/3600000 * valorHora() * (1+pct/100); t=fim;
  }
  return {valor:v, pct:[...pcts].sort((a,b)=>a-b).join("/")+"%"};
}
const valOf = s => calc(s.start, s.end, s.pct).valor;
const pctOf = s => calc(s.start, s.end, s.pct).pct;

/* ---------- foto ---------- */
function applyPhoto(img, p){ img.src = p.src; img.style.transform = `translate(${p.x*100}%, ${p.y*100}%) scale(${p.z})`; }
applyPhoto($("avImg"), photo);
let draft, drag=null;
$("avatar").onclick = () => { draft = {...photo}; $("zoom").value = draft.z; applyPhoto($("cropImg"), draft); $("modal").classList.add("show"); };
$("zoom").oninput = e => { draft.z = +e.target.value; clamp(); applyPhoto($("cropImg"), draft); };
function clamp(){ const lim = 0.5*draft.z; draft.x=Math.max(-lim,Math.min(lim,draft.x)); draft.y=Math.max(-lim,Math.min(lim,draft.y)); }
const crop = $("crop");
crop.addEventListener("pointerdown", e => { drag={x:e.clientX,y:e.clientY,ox:draft.x,oy:draft.y}; crop.setPointerCapture(e.pointerId); });
crop.addEventListener("pointermove", e => { if(!drag) return; const s=crop.clientWidth;
  draft.x = drag.ox + (e.clientX-drag.x)/s; draft.y = drag.oy + (e.clientY-drag.y)/s; clamp(); applyPhoto($("cropImg"), draft); });
["pointerup","pointercancel"].forEach(ev=>crop.addEventListener(ev,()=>drag=null));
$("pick").onclick = () => $("file").click();
$("file").onchange = e => {
  const f = e.target.files[0]; if(!f) return;
  const r = new FileReader();
  r.onload = () => { const im = new Image(); im.onload = () => {
      const max=600, k=Math.min(1, max/Math.max(im.width,im.height));
      const c=document.createElement("canvas"); c.width=im.width*k; c.height=im.height*k;
      c.getContext("2d").drawImage(im,0,0,c.width,c.height);
      draft = {src:c.toDataURL("image/jpeg",0.85), x:0, y:0, z:1}; $("zoom").value=1; applyPhoto($("cropImg"), draft);
    }; im.src = r.result; };
  r.readAsDataURL(f); e.target.value="";
};
$("saveP").onclick = () => { photo = draft; store.set("he_photo", photo); applyPhoto($("avImg"), photo); closeM("modal"); toast("Foto atualizada"); };

/* modais: fechar clicando fora */
const closeM = id => $(id).classList.remove("show");
document.querySelectorAll(".modal").forEach(m => m.addEventListener("click", e => { if(e.target===m) m.classList.remove("show"); }));

/* nome */
$("pname").textContent = store.get("he_name","Cleber");
$("pname").addEventListener("blur", e => { const v=e.target.textContent.trim()||"Cleber"; e.target.textContent=v; store.set("he_name", v); });
$("pname").addEventListener("keydown", e => { if(e.key==="Enter"){ e.preventDefault(); e.target.blur(); } });

/* ---------- configurações ---------- */
const num = v => parseFloat(String(v).replace(/\./g,"").replace(",", "."));
function cfgPreview(){
  const s=num($("cfSal").value), d=num($("cfDiv").value), u=num($("cfUtil").value), f=num($("cfFds").value);
  if([s,d,u,f].some(isNaN) || d<=0){ $("cfInfo").textContent="Preencha todos os campos"; return; }
  const vh=s/d; $("cfInfo").innerHTML = `Valor da hora: <b>${brl(vh)}</b><br>Hora extra seg–sex (+${u}%): <b>${brl(vh*(1+u/100))}</b><br>Hora extra sáb/dom (+${f}%): <b>${brl(vh*(1+f/100))}</b>`;
}
$("cfgBtn").onclick = () => {
  $("cfSal").value = cfg.salario.toLocaleString("pt-BR",{minimumFractionDigits:2}); $("cfDiv").value = cfg.divisor;
  $("cfUtil").value = cfg.pctUtil; $("cfFds").value = cfg.pctFds; cfgPreview(); $("cfgModal").classList.add("show");
};
["cfSal","cfDiv","cfUtil","cfFds"].forEach(id => $(id).addEventListener("input", cfgPreview));
$("cfCancel").onclick = () => closeM("cfgModal");
$("cfOk").onclick = () => {
  const c={salario:num($("cfSal").value), divisor:num($("cfDiv").value), pctUtil:num($("cfUtil").value), pctFds:num($("cfFds").value)};
  if(Object.values(c).some(isNaN) || c.divisor<=0){ toast("Valores inválidos"); return; }
  cfg=c; store.set("he_cfg2", cfg); closeM("cfgModal"); renderAll(); toast("Configurações salvas");
};

/* ---------- etiquetas ---------- */
function renderTags(){
  $("tags").innerHTML = TAGS.map(t=>`<button class="tag ${selTag===t.id?"on":""}" style="--c:${t.c}" data-id="${t.id}">${t.label}</button>`).join("");
  $("tags").querySelectorAll(".tag").forEach(b => b.onclick = () => {
    selTag = selTag===b.dataset.id ? null : b.dataset.id; $("warn").textContent="";
    if(running){ running.tag = selTag; store.set("he_running", running); }
    renderTags();
  });
}

/* ---------- saldo (hoje e mês atual) ---------- */
function renderSaldo(){
  const now=new Date(), hoje=dayKey(now), y=now.getFullYear(), m=now.getMonth();
  let vHoje=0, vMes=0, msMes=0; const dias=new Set();
  sessions.forEach(s=>{ const d=new Date(s.start);
    if(d.getFullYear()===y && d.getMonth()===m){ const v=valOf(s); vMes+=v; msMes+=s.end-s.start; dias.add(dayKey(s.start)); if(dayKey(s.start)===hoje) vHoje+=v; } });
  $("svHoje").textContent = brl(vHoje); $("svMes").textContent = brl(vMes);
  $("svMesLb").textContent = `Saldo de ${now.toLocaleDateString("pt-BR",{month:"long"})}`;
  $("svDias").textContent = `${dias.size} dia${dias.size===1?"":"s"} com extra · ${hm(msMes)}`;
}

/* ---------- timer ---------- */
let tick;
$("note").addEventListener("input", e => { if(running){ running.note = e.target.value; store.set("he_running", running); } });
function renderTimer(){
  const card = $("timerCard");
  $("note").value = running ? (running.note||"") : "";
  clearInterval(tick);
  if(running){
    card.classList.add("running"); $("statusTxt").textContent="Contando hora extra"; $("mainBtn").textContent="Finalizar";
    const up = () => { const now=Date.now(), t=hms(now-running.start); const c=calc(running.start, now);
      $("clock").textContent=t; document.title=`${t} · Horas Extras`;
      $("since").textContent = `Iniciado às ${hhmm(running.start)}` + (dayKey(running.start)!==dayKey(now) ? ` de ${new Date(running.start).toLocaleDateString("pt-BR")}` : "") + ` · +${c.pct} · ${brl(c.valor)}`; };
    up(); tick=setInterval(up,1000);
  } else {
    card.classList.remove("running"); $("statusTxt").textContent="Parado"; $("mainBtn").textContent="Iniciar";
    $("clock").textContent="00:00:00"; document.title="Horas Extras · Aramis";
    $("since").textContent = `Hora extra: ${brl(valorHora()*(1+pctDia(Date.now())/100))}/h · adicional de ${pctDia(Date.now())}%`;
  }
}
$("mainBtn").onclick = () => {
  if(!running){
    running = {start:Date.now(), tag:selTag}; store.set("he_running", running); renderTimer(); toast("Hora extra iniciada");
  } else {
    if(!selTag){ $("warn").textContent="Escolha uma etiqueta para finalizar"; return; }
    const s = {id:Date.now().toString(36), start:running.start, end:Date.now(), tag:selTag, note:($("note").value||"").trim()};
    running=null; store.set("he_running", null); selTag=null;
    if(s.end - s.start < 1000){ toast("Contagem muito curta, descartada"); }
    else { sessions.push(s); store.set("he_sessions", sessions); }
    view = new Date(s.start); view.setDate(1);
    renderAll();
    if(s.end - s.start >= 1000){ toast(`Salvo ${hm(s.end-s.start)} · ${brl(valOf(s))} — mês: ${$("svMes").textContent}`, 4000);
      const b=$("saldo"); b.classList.remove("flash"); void b.offsetWidth; b.classList.add("flash"); }
  }
};
let cancelArm=false;
$("cancelBtn").onclick = () => {
  if(!cancelArm){ cancelArm=true; $("cancelBtn").textContent="toque de novo para descartar"; setTimeout(()=>{cancelArm=false;$("cancelBtn").textContent="descartar esta contagem";},3000); return; }
  cancelArm=false; $("cancelBtn").textContent="descartar esta contagem";
  running=null; store.set("he_running", null); renderTimer(); toast("Contagem descartada");
};

/* ---------- lista ---------- */
const openDays = new Set();
function monthSessions(){ const y=view.getFullYear(), m=view.getMonth();
  return sessions.filter(s=>{ const d=new Date(s.start); return d.getFullYear()===y && d.getMonth()===m; }); }
function renderList(){
  $("mTitle").textContent = cap(view.toLocaleDateString("pt-BR",{month:"long",year:"numeric"}));
  const ms = monthSessions(), byDay = {};
  ms.forEach(s => (byDay[dayKey(s.start)] ||= []).push(s));
  const days = Object.keys(byDay).sort().reverse();
  const total = ms.reduce((a,s)=>a+s.end-s.start,0), totV = ms.reduce((a,s)=>a+valOf(s),0);
  $("sTotal").textContent = hm(total); $("sDays").textContent = days.length; $("sVal").textContent = brl(totV);
  $("byTag").innerHTML = TAGS.map(t=>{ const v=ms.filter(s=>s.tag===t.id).reduce((a,s)=>a+s.end-s.start,0);
    return v ? `<em style="--c:${t.c}">${t.label}: <b style="color:var(--txt)">${hm(v)}</b></em>` : ""; }).join("");
  if(!days.length){ $("list").innerHTML = `<div class="empty">Nenhuma hora extra neste mês.</div>`; return; }
  $("list").innerHTML = days.map(k=>{
    const arr = byDay[k].sort((a,b)=>a.start-b.start), d=new Date(arr[0].start);
    const tot = arr.reduce((a,s)=>a+s.end-s.start,0), val = arr.reduce((a,s)=>a+valOf(s),0);
    return `<div class="day ${openDays.has(k)?"open":""} ${isFds(arr[0].start)?"fds":""}" data-k="${k}">
      <button class="row"><span class="d">${pad(d.getDate())}/${pad(d.getMonth()+1)}/${String(d.getFullYear()).slice(2)}</span>
      <span class="w"><span class="wl">${wday(d)}</span><span class="ws">${cap(d.toLocaleDateString("pt-BR",{weekday:"short"}).replace(".",""))}</span></span><span class="t">${hm(tot)}</span>
      <span class="v">${brl(val)}</span><span class="chev">›</span></button>
      <div class="sess">${arr.map(s=>{ const t=tagOf(s.tag); return `<div class="s" style="--c:${t.c}"><span class="bar"></span>
        <div class="info"><div class="hr">${hhmm(s.start)} – ${hhmm(s.end)} <span class="pct">+${pctOf(s)}</span></div><div class="lb">${t.label}</div>${s.note?`<div class="nt">${esc(s.note)}</div>`:""}</div>
        <div class="du">${hm(s.end-s.start)}<small>${brl(valOf(s))}</small></div><div class="act"><button class="edb" data-id="${s.id}">editar</button><button class="del" data-id="${s.id}">excluir</button></div></div>`; }).join("")}
        <div class="dayact"><button class="del delday" data-k="${k}">excluir dia inteiro</button></div></div></div>`;
  }).join("");
  $("list").querySelectorAll(".row").forEach(r=>r.onclick=()=>{ const el=r.parentElement, k=el.dataset.k;
    el.classList.toggle("open"); el.classList.contains("open")?openDays.add(k):openDays.delete(k); });
  $("list").querySelectorAll(".edb").forEach(b=>b.onclick=()=>openEdit(b.dataset.id));
  $("list").querySelectorAll(".delday").forEach(b=>b.onclick=e=>{ e.stopPropagation();
    if(!b.classList.contains("arm")){ b.classList.add("arm"); b.textContent="toque para confirmar"; setTimeout(()=>{b.classList.remove("arm");b.textContent="excluir dia inteiro";},3000); return; }
    const k=b.dataset.k; sessions=sessions.filter(s=>dayKey(s.start)!==k);
    store.set("he_sessions", sessions); openDays.delete(k); renderAll(); toast("Dia excluído");
  });
  $("list").querySelectorAll(".del:not(.delday)").forEach(b=>b.onclick=()=>{
    if(!b.classList.contains("arm")){ b.classList.add("arm"); b.textContent="confirmar"; setTimeout(()=>{b.classList.remove("arm");b.textContent="excluir";},3000); return; }
    sessions = sessions.filter(s=>s.id!==b.dataset.id); store.set("he_sessions", sessions); renderAll(); toast("Registro excluído");
  });
}
$("prev").onclick = () => { view.setMonth(view.getMonth()-1); renderList(); };
$("next").onclick = () => { view.setMonth(view.getMonth()+1); renderList(); };
function renderAll(){ renderTags(); renderTimer(); renderList(); renderSaldo(); }

/* ---------- editar / lançar ---------- */
let editId=null;
$("edTag").innerHTML = TAGS.map(t=>`<option value="${t.id}">${t.label}</option>`).join("");
function edPreview(){
  const d=$("edDate").value, a=$("edStart").value, b=$("edEnd").value; if(!d||!a||!b){ $("edCalc").textContent=""; return; }
  const r=rangeOf(d,a,b); const c=calc(r.start, r.end, $("edPct").value);
  $("edCalc").innerHTML = `${hm(r.end-r.start)} · +${c.pct} · <b>${brl(c.valor)}</b>`;
}
function rangeOf(d,a,b){ const [Y,M,D]=d.split("-").map(Number), [ah,am]=a.split(":").map(Number), [bh,bm]=b.split(":").map(Number);
  const start=new Date(Y,M-1,D,ah,am).getTime(); let end=new Date(Y,M-1,D,bh,bm).getTime(); if(end<=start) end+=86400000; return {start,end}; }
["edDate","edStart","edEnd","edPct"].forEach(id=>$(id).addEventListener("input", edPreview));
function openEdit(id){
  editId=id||null; const s = id ? sessions.find(x=>x.id===id) : null;
  const now=Date.now(), st = s ? s.start : now-3600000, en = s ? s.end : now;
  $("edTitle").textContent = s ? "Editar hora extra" : "Lançar hora extra";
  $("edDate").value = dayKey(st); $("edStart").value = hhmm(st); $("edEnd").value = hhmm(en);
  $("edTag").value = s ? (s.tag||TAGS[0].id) : (selTag||TAGS[0].id); $("edNote").value = s ? (s.note||"") : "";
  $("edPct").value = s && s.pct!=null ? String(s.pct) : ""; $("edWarn").textContent=""; edPreview();
  $("edModal").classList.add("show");
}
$("addBtn").onclick = () => openEdit(null);
$("edCancel").onclick = () => closeM("edModal");
$("edOk").onclick = () => {
  const d=$("edDate").value, a=$("edStart").value, b=$("edEnd").value;
  if(!d||!a||!b){ $("edWarn").textContent="Preencha data, início e fim"; return; }
  const {start,end}=rangeOf(d,a,b);
  const rec={start,end,tag:$("edTag").value,note:$("edNote").value.trim(),pct:$("edPct").value===""?null:+$("edPct").value};
  if(editId){ Object.assign(sessions.find(x=>x.id===editId), rec); }
  else { sessions.push({id:Date.now().toString(36),...rec}); }
  store.set("he_sessions", sessions); openDays.add(dayKey(start));
  view=new Date(start); view.setDate(1); renderAll();
  closeM("edModal"); toast(editId?"Registro atualizado":"Hora extra lançada");
};

/* ---------- exportar (PDF / Excel) ---------- */
function loadScript(src){ return new Promise((ok,err)=>{ const s=document.createElement("script"); s.src=src; s.onload=ok; s.onerror=err; document.head.appendChild(s); }); }
let pdfLibs, xlsLib;
const pdfReady = () => pdfLibs ||= loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js")
  .then(()=>loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js"));
const xlsReady = () => xlsLib ||= loadScript("https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js");
// dentro do Claude usa o salvamento da plataforma; no GitHub Pages / navegador baixa direto
let dl=null; try{ window.claude?.use?.("downloads").then(d=>dl=d).catch(()=>{}); }catch(e){}
async function saveFile(name, blob){
  if(dl){ try{ await dl.save({filename:name, data:blob}); toast("Arquivo salvo"); }catch(e){ if(e?.code!=="declined") toast("Não foi possível salvar"); } return; }
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 4000); toast("Arquivo gerado");
}

let expFmt="pdf";
function openExport(fmt){
  expFmt=fmt; const y=view.getFullYear(), m=view.getMonth();
  $("pdTitle").textContent = fmt==="pdf" ? "Relatório em PDF" : "Relatório em Excel";
  $("pdOk").textContent = fmt==="pdf" ? "Gerar PDF" : "Gerar Excel";
  $("pdSumWrap").style.display = "block";
  $("pdFrom").value = dayKey(new Date(y,m,1)); $("pdTo").value = dayKey(new Date(y,m+1,0));
  $("pdWarn").textContent=""; $("pdfModal").classList.add("show");
  (fmt==="pdf"?pdfReady():xlsReady()).catch(()=>{});
}
$("pdfBtn").onclick = () => openExport("pdf");
$("xlsBtn").onclick = () => openExport("xlsx");
$("pdCancel").onclick = () => closeM("pdfModal");

function reportData(from, to){
  const ps = sessions.filter(s=>{ const k=dayKey(s.start); return k>=from && k<=to; }).sort((a,b)=>a.start-b.start);
  const byDay={}; ps.forEach(s=>(byDay[dayKey(s.start)] ||= []).push(s));
  const days=Object.keys(byDay).sort().map(k=>{ const arr=byDay[k];
    return {k, data:fmtD(k), dia:wday(arr[0].start), arr, ms:arr.reduce((a,s)=>a+s.end-s.start,0), valor:arr.reduce((a,s)=>a+valOf(s),0),
      pct:[...new Set(arr.map(pctOf))].join(" e ")}; });
  const sameMonth = from.slice(0,7)===to.slice(0,7);
  const mName = new Date(from+"T12:00").toLocaleDateString("pt-BR",{month:"long"});
  return {ps, days, tot:days.reduce((a,d)=>a+d.ms,0), totV:days.reduce((a,d)=>a+d.valor,0),
    rotulo: sameMonth ? `em ${mName}` : "no período", from, to, name:$("pname").textContent.trim(), sum:$("pdSum").value.trim()};
}

$("pdOk").onclick = async () => {
  const from=$("pdFrom").value, to=$("pdTo").value;
  if(!from||!to||from>to){ $("pdWarn").textContent="Período inválido"; return; }
  const R = reportData(from, to);
  if(!R.ps.length){ $("pdWarn").textContent="Nenhuma hora extra nesse período"; return; }
  const btn=$("pdOk"), txt=btn.textContent; btn.textContent="Gerando..."; btn.disabled=true;
  try{
    const blob = expFmt==="pdf" ? await buildPdf(R) : await buildXlsx(R);
    closeM("pdfModal");
    await saveFile(`horas-extras-${from}_a_${to}.${expFmt}`, blob);
  }catch(e){ console.error(e); toast("Erro ao gerar arquivo (precisa de internet)"); }
  btn.textContent=txt; btn.disabled=false;
};

async function buildPdf(R){
  await pdfReady();
  const { jsPDF } = window.jspdf; const doc = new jsPDF({unit:"mm", format:"a4"}); const W=210;
  doc.setFillColor(11,11,12); doc.rect(0,0,W,38,"F");
  [[233,176,79],[20,168,217],[229,56,79],[43,180,151]].forEach((c,i)=>{ doc.setFillColor(...c); doc.rect(i*W/4,38,W/4,1.6,"F"); });
  try{ doc.addImage(document.querySelector("header img").src,"JPEG",W-32,7,24,24); }catch(e){}
  doc.setTextColor(255); doc.setFont("helvetica","bold"); doc.setFontSize(18); doc.text("Relatório de Horas Extras",14,17);
  doc.setFont("helvetica","normal"); doc.setFontSize(10.5); doc.setTextColor(200);
  doc.text(`${R.name}  ·  Aramis Inc.`,14,24); doc.text(`Período: ${fmtD(R.from)} a ${fmtD(R.to)}`,14,30);
  // 3 cards de resumo
  const cw=58, gap=4;
  const card=(i,label,val,color)=>{ const x=14+i*(cw+gap); doc.setFillColor(246,246,248); doc.roundedRect(x,47,cw,24,3,3,"F");
    doc.setFillColor(...color); doc.rect(x,47,2.2,24,"F");
    doc.setFont("helvetica","normal"); doc.setFontSize(8.5); doc.setTextColor(110); doc.text(label,x+6,55);
    doc.setFont("helvetica","bold"); doc.setFontSize(15); doc.setTextColor(15); doc.text(val,x+6,65); };
  card(0, `Horas extras ${R.rotulo}`, hm(R.tot), [20,168,217]);
  card(1, `Dias com hora extra`, String(R.days.length), [233,176,79]);
  card(2, `Valor de hora extra ${R.rotulo}`, brl(R.totV), [43,180,151]);
  doc.setFont("helvetica","normal"); doc.setFontSize(8.5); doc.setTextColor(110);
  doc.text(`Base: salário ${brl(cfg.salario)} ÷ ${cfg.divisor}h = ${brl(valorHora())}/h · seg a sex +${cfg.pctUtil}% · sáb e dom +${cfg.pctFds}%`,14,78);
  const body = R.days.map(d=>[d.data, d.dia,
    d.arr.map(s=>`${tagOf(s.tag).label} (${hhmm(s.start)} - ${hhmm(s.end)})`+(s.note?`\n${s.note}`:"")).join("\n\n"),
    hm(d.ms), "+"+d.pct, brl(d.valor)]);
  doc.autoTable({ startY:83, head:[["Data","Dia da semana","Motivo / o que aconteceu","Horas","Adic.","Valor"]], body,
    foot:[["Total", `${R.days.length} dia(s)`, "", hm(R.tot), "", brl(R.totV)]],
    theme:"grid", styles:{font:"helvetica",fontSize:9,cellPadding:2.8,lineColor:[225,225,228],textColor:[30,30,32],valign:"top"},
    headStyles:{fillColor:[27,27,30],textColor:255,fontStyle:"bold"}, footStyles:{fillColor:[242,242,244],textColor:[11,11,12],fontStyle:"bold"},
    columnStyles:{0:{cellWidth:22},1:{cellWidth:26},3:{cellWidth:15,halign:"right"},4:{cellWidth:21,halign:"right"},5:{cellWidth:24,halign:"right"}},
    didParseCell:d=>{ if((d.section==="head"||d.section==="foot") && d.column.index>=3) d.cell.styles.halign="right"; },
    alternateRowStyles:{fillColor:[250,250,251]}, margin:{left:14,right:14} });
  let y=doc.lastAutoTable.finalY+10;
  // resumo por motivo
  const porTag = TAGS.map(t=>{ const a=R.ps.filter(s=>s.tag===t.id); return [t.label, a.reduce((x,s)=>x+s.end-s.start,0), a.reduce((x,s)=>x+valOf(s),0)]; }).filter(r=>r[1]);
  if(y+10+porTag.length*6>280){ doc.addPage(); y=20; }
  doc.setFont("helvetica","bold"); doc.setFontSize(11); doc.setTextColor(30); doc.text("Por motivo",14,y); y+=6;
  doc.setFont("helvetica","normal"); doc.setFontSize(9.5); doc.setTextColor(50);
  porTag.forEach(r=>{ doc.text(`${r[0]}: ${hm(r[1])} · ${brl(r[2])}`,14,y); y+=5.5; });
  if(R.sum){ y+=5; doc.setFont("helvetica","normal"); doc.setFontSize(10); const lines=doc.splitTextToSize(R.sum, W-28);
    if(y+12+lines.length*5>280){ doc.addPage(); y=20; }
    doc.setFont("helvetica","bold"); doc.setFontSize(11); doc.setTextColor(30); doc.text("Resumo",14,y);
    doc.setFont("helvetica","normal"); doc.setFontSize(10); doc.setTextColor(50); doc.text(lines,14,y+7,{lineHeightFactor:1.4}); }
  const pages=doc.getNumberOfPages();
  for(let i=1;i<=pages;i++){ doc.setPage(i); doc.setFont("helvetica","normal"); doc.setFontSize(8); doc.setTextColor(140);
    doc.text(`Gerado em ${new Date().toLocaleString("pt-BR")}`,14,289); doc.text(`${i}/${pages}`,W-14,289,{align:"right"}); }
  return doc.output("blob");
}

async function buildXlsx(R){
  await xlsReady(); const X=window.XLSX;
  const h = ms => Math.round(ms/36000)/100; // horas decimais
  // Aba 1: resumo por dia
  const a1 = [
    ["Relatório de Horas Extras"],
    [`${R.name} · Aramis Inc.`],
    [`Período: ${fmtD(R.from)} a ${fmtD(R.to)}`],
    [],
    [`Horas extras ${R.rotulo}`, hm(R.tot)],
    ["Dias com hora extra", R.days.length],
    [`Valor de hora extra ${R.rotulo}`, Math.round(R.totV*100)/100],
    [`Base: salário ${brl(cfg.salario)} ÷ ${cfg.divisor}h = ${brl(valorHora())}/h · seg–sex +${cfg.pctUtil}% · sáb/dom +${cfg.pctFds}%`],
    [],
    ["Data","Dia da semana","Motivo","Horas","Horas (decimal)","Adicional","Valor (R$)"],
    ...R.days.map(d=>[d.data, d.dia, [...new Set(d.arr.map(s=>tagOf(s.tag).label))].join(", "), hm(d.ms), h(d.ms), "+"+d.pct, Math.round(d.valor*100)/100]),
    ["Total", `${R.days.length} dia(s)`, "", hm(R.tot), h(R.tot), "", Math.round(R.totV*100)/100]
  ];
  if(R.sum){ a1.push([], ["Resumo"], [R.sum]); }
  const ws1 = X.utils.aoa_to_sheet(a1);
  ws1["!cols"] = [{wch:14},{wch:16},{wch:34},{wch:10},{wch:15},{wch:12},{wch:14}];
  const money = "\"R$\" #,##0.00";
  if(ws1["B7"]) ws1["B7"].z = money;
  for(let r=11; r<=11+R.days.length; r++){ const c=ws1["G"+r]; if(c) c.z=money; const e=ws1["E"+r]; if(e) e.z="0.00"; }
  // Aba 2: detalhado por período
  const a2 = [["Data","Dia da semana","Início","Fim","Horas","Horas (decimal)","Motivo","O que aconteceu","Adicional","Valor (R$)"],
    ...R.ps.map(s=>[fmtD(dayKey(s.start)), wday(s.start), hhmm(s.start), hhmm(s.end), hm(s.end-s.start), h(s.end-s.start), tagOf(s.tag).label, s.note||"", "+"+pctOf(s), Math.round(valOf(s)*100)/100])];
  const ws2 = X.utils.aoa_to_sheet(a2);
  ws2["!cols"] = [{wch:12},{wch:15},{wch:8},{wch:8},{wch:8},{wch:14},{wch:26},{wch:50},{wch:10},{wch:12}];
  for(let r=2; r<=a2.length; r++){ const c=ws2["J"+r]; if(c) c.z=money; const e=ws2["F"+r]; if(e) e.z="0.00"; }
  const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, ws1, "Resumo"); X.utils.book_append_sheet(wb, ws2, "Detalhado");
  const out = X.write(wb, {bookType:"xlsx", type:"array"});
  return new Blob([out], {type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
}

renderAll();
setInterval(renderSaldo, 60000);
if(Object.keys(_miss).length){ toast("index.html desatualizado — substitua pelo novo", 6000); console.warn("Faltando no HTML:", Object.keys(_miss).join(", ")); }
