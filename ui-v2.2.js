const L={ru:'RU — Русский',az:'AZ — Azərbaycan',tr:'TR — Türkçe',en:'EN — English',es:'ES — Español'};
const T={ru:{p:'[прош.]',f:'[буд.]',n:'не',a:'[призн.]',v:'[действ.]'},az:{p:'[keçmiş]',f:'[gələcək]',n:'deyil',a:'[əlamət]',v:'[hərəkət]'},tr:{p:'[geçmiş]',f:'[gelecek]',n:'değil',a:'[sıfat]',v:'[eylem]'},en:{p:'[past]',f:'[will]',n:'not',a:'[adj]',v:'[do]'},es:{p:'[pasado]',f:'[futuro]',n:'no',a:'[adj]',v:'[hacer]'}};
const S={'покупаю':{c:'29',t:'present'},'покупал':{c:'29',t:'past'},'купил':{c:'29',t:'past'},'куплю':{c:'29',t:'future'},'купить':{c:'29',t:'future'},'сказал':{c:'27',t:'past'},'скажу':{c:'27',t:'future'},'пошёл':{c:'26',t:'past'},'пойду':{c:'26',t:'future'},'alıram':{c:'29',t:'present'},'aldım':{c:'29',t:'past'},'alacağam':{c:'29',t:'future'}};
let dict=[],cm=new Map(),ri=[];
const gw=(it,l)=>!it?'':(l==='ru'?(it.meaning||it.ru||''):(it[l]||it.meaning||it.ru||'')).trim();
const nw=w=>w.toLowerCase().replace(/[.,!?;:"'«»(){}؟،]/g,'').trim();

window.addEventListener('DOMContentLoaded',()=>{
  const st=document.createElement('style');
  st.textContent='*{box-sizing:border-box;margin:0;padding:0}body{font-family:system-ui,sans-serif;background:#0f172a;color:#f1f5f9;padding:20px}.wrap{max-width:1150px;margin:auto}.top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid #334155;padding-bottom:15px;margin-bottom:18px}.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}select,button,input{background:#1e293b;color:#f1f5f9;border:1px solid #334155;border-radius:8px;padding:8px 12px;font-size:14px}button,.btn{cursor:pointer;font-weight:600}.btn{background:#0284c7;border:1px solid #38bdf8;color:#fff;padding:8px 12px;border-radius:8px}.pill{background:#162033;border:1px solid #334155;padding:6px 12px;border-radius:20px;font-size:13px}.pill b{color:#22c55e}.grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:18px}@media(max-width:800px){.grid{grid-template-columns:1fr}}.card{background:#1e293b;border:1px solid #334155;border-radius:12px;padding:16px}.lbl{font-size:13px;color:#94a3b8;margin-bottom:8px}textarea{width:100%;height:95px;background:#162033;color:#f1f5f9;border:1px solid #334155;border-radius:8px;padding:10px;font-family:monospace;font-size:16px}.out{min-height:95px;background:#162033;border:1px solid #334155;border-radius:8px;padding:10px;font-size:18px;font-weight:600;color:#38bdf8}.tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.tag{font-size:12px;padding:3px 8px;border-radius:6px;background:#162033;border:1px solid #334155}.list{max-height:360px;overflow:auto;border:1px solid #334155;border-radius:8px;margin-top:10px}.drow{display:grid;grid-template-columns:80px 55px 1fr 1fr 1fr;gap:8px;padding:8px 10px;border-bottom:1px solid #334155;font-size:13px}.crow{display:grid;grid-template-columns:170px 1fr;gap:10px;padding:8px 10px;border-bottom:1px solid #334155;font-size:14px}';
  document.head.appendChild(st);

  const el=(tag,props,kids)=>{const n=document.createElement(tag);if(props)Object.assign(n,props);if(kids)kids.forEach(k=>n.append(k));return n};
  const selLang=el('select',{},Object.entries(L).map(([k,v])=>el('option',{value:k,textContent:v})));
  const fin=el('input',{type:'file',accept:'.csv,.json,.txt',multiple:true,style:'display:none'});
  const lblFile=el('label',{className:'btn',textContent:'📂 Загрузить CSV / JSON'},[fin]);
  const btnExp=el('button',{textContent:'⬇ Скачать dict-v2.2.js'});
  const cnt=el('b',{textContent:'0'});
  const pill=el('div',{className:'pill'},['Кодов в базе: ',cnt]);

  const cin=el('textarea',{value:'1 29+ 311'});
  const cout=el('div',{className:'out'});
  const ctok=el('div',{className:'tags'});
  const cmpBox=el('div',{className:'list'});

  const tin=el('textarea',{value:'Я куплю хлеб'});
  const tout=el('div',{className:'out'});
  const ttok=el('div',{className:'tags'});

  const cflt=el('select',{},[['all','Все классы (0-9)'],['0','0 — Операторы'],['1','1 — Коммуникация'],['2','2 — Действия'],['3','3 — Предметы и еда'],['4','4 — Люди и природа'],['5','5 — Признаки'],['6','6 — Время и место'],['7','7 — Предлоги и союзы'],['8','8 — Общество и наука'],['9','9 — Кулинария']].map(([k,v])=>el('option',{value:k,textContent:v})));
  const srch=el('input',{placeholder:'Поиск по коду или слову...',style:'flex:1'});
  const dbody=el('div',{className:'list'});

  document.body.append(el('div',{className:'wrap'},[
    el('div',{className:'top'},[
      el('div',{},[el('h2',{textContent:'INTOS v2.2 — Переводчик и тренажёр'}),el('div',{style:'font-size:12px;color:#94a3b8',textContent:'-22 (прош.) • 22 (наст.) • 22+ (буд.) • 0 (не) • 5 (признак) • 20 (действие)'})]),
      el('div',{className:'row'},[selLang,lblFile,btnExp,pill])
    ]),
    el('div',{className:'grid'},[
      el('div',{className:'card'},[el('div',{className:'lbl',textContent:'🔢 Коды Intos:'}),cin]),
      el('div',{className:'card'},[el('div',{className:'lbl',textContent:'Перевод:'}),cout,ctok])
    ]),
    el('div',{className:'grid'},[
      el('div',{className:'card'},[el('div',{className:'lbl',textContent:'💬 Текст на любом из 5 языков:'}),tin]),
      el('div',{className:'card'},[el('div',{className:'lbl',textContent:'Коды Intos:'}),tout,ttok])
    ]),
    el('div',{className:'card',style:'margin-bottom:18px'},[el('div',{className:'lbl',textContent:'🌍 Сравнение на всех 5 языках:'}),cmpBox]),
    el('div',{className:'card'},[el('div',{className:'row'},[cflt,srch]),dbody])
  ]));

  function trC2T(raw,l){
    const toks=raw.trim().split(/\s+/).filter(Boolean),w=[],b=[],tl=T[l]||T.ru;let prop=false;
    for(let i=0;i<toks.length;i++){
      let tk=toks[i];
      if(tk==='000'){prop=!prop;continue}
      if(prop){w.push(tk);b.push(tk);continue}
      if(tk.startsWith('.')&&/^\.\d+$/.test(tk)){w.push(tk.slice(1));b.push(tk);continue}
      if(tk==='5'&&toks[i+1]){let nt=toks[i+1].replace(/[+-]$/,''),ne=cm.get(nt);if(ne){const r=tl.a+' '+gw(ne,l);w.push(r);b.push('5 '+toks[i+1]+' → '+r);i++;continue}}
      if(tk==='20'&&toks[i+1]){let nt=toks[i+1],vt='present';if(nt.startsWith('-')){vt='past';nt=nt.slice(1)}else if(nt.endsWith('+')){vt='future';nt=nt.slice(0,-1)}const ne=cm.get(nt);if(ne){const r=tl.v+' '+gw(ne,l)+(vt==='past'?' '+tl.p:vt==='future'?' '+tl.f:'');w.push(r);b.push('20 '+toks[i+1]+' → '+r);i++;continue}}
      if(tk==='0'){w.push(tl.n);b.push('0 → '+tl.n);continue}
      let tn='present',dg='',ot=tk;
      if(tk.startsWith('-')&&tk.length>1){tn='past';tk=tk.slice(1)}
      else if(tk.endsWith('+')&&tk.length>1){tn='future';dg='+';tk=tk.slice(0,-1)}
      else if(tk.endsWith('-')&&tk.length>1){dg='-';tk=tk.slice(0,-1)}
      const e=cm.get(tk);
      if(e){let wt=gw(e,l),cl=String(e.class??tk[0]);if(cl==='2'&&tn==='past')wt+=' '+tl.p;else if(cl==='2'&&tn==='future')wt+=' '+tl.f;else if(cl==='5'&&dg)wt+=dg;w.push(wt);b.push(ot+' → '+wt)}
      else{w.push('[?'+ot+']');b.push(ot+'?')}
    }
    return{s:w.join(' '),b};
  }

  function updC2T(){
    const raw=cin.value,l=selLang.value,{s,b}=trC2T(raw,l);
    cout.textContent=s||'—';
    ctok.replaceChildren(...b.map(x=>el('span',{className:'tag',textContent:x})));
    cmpBox.replaceChildren(...Object.entries(L).map(([c,n])=>el('div',{className:'crow'},[el('b',{textContent:n}),el('span',{textContent:trC2T(raw,c).s||'—'})])));
  }

  function findW(word,al){
    const w=nw(word);if(!w)return null;
    if(S[w]){const s=S[w],e=cm.get(s.c);if(e)return{c:s.c,cls:String(e.class??s.c[0]),t:s.t}}
    if(['не','нет','not','deyil','değil','no'].includes(w))return{c:'0',cls:'0',t:'present'};
    let cands=[w],tn='present';
    if(/(ил|ал|ел|ял)(а|о|и)?$/.test(w)&&w.length>3){tn='past';const b=w.replace(/(ил|ал|ел|ял)(а|о|и)?$/,'');cands.push(b+'ить',b+'ать',b+'еть',b)}
    if(/(ю|у|ешь|ишь|ет|ит|ем|им|ете|ите|ут|ют|ат|ят)$/.test(w)&&w.length>3){const s=w.replace(/(ю|у|ешь|ишь|ет|ит|ем|им|ете|ите|ут|ют|ат|ят)$/,'');cands.push(s+'ить',s+'ать',s+'еть',s)}
    if(/(d[ıiuü]|t[ıiuü])(m|n|q|k|lar|lər)?$/.test(w)&&w.length>3){tn='past';const r=w.replace(/(d[ıiuü]|t[ıiuü])(m|n|q|k|lar|lər)?$/,'');cands.push(r+'maq',r+'mək',r+'mak',r+'mek',r)}
    if(/(aca[qğ]|əcə[ky]|acağ|ece[kğ])([ıiuüaəe]?m|s[ıiuüaəe]n|[ıiuü][qk])?$/.test(w)&&w.length>4){tn='future';const r=w.replace(/(aca[qğ]|əcə[ky]|acağ|ece[kğ])([ıiuüaəe]?m|s[ıiuüaəe]n|[ıiuü][qk])?$/,'');cands.push(r+'maq',r+'mək',r+'mak',r+'mek',r)}
    const ord=[al,'ru',...Object.keys(L).filter(x=>x!==al&&x!=='ru')];
    for(const c of cands)for(const l of ord){const ex=ri.find(r=>r.l===l&&r.t===c);if(ex)return{c:ex.c,cls:ex.cls,t:tn}}
    return null;
  }

  function updT2C(){
    const raw=tin.value.trim(),l=selLang.value;
    if(!raw){tout.textContent='—';ttok.replaceChildren();return}
    const oc=[],bg=[];
    for(const orig of raw.split(/\s+/)){
      const cl=nw(orig);if(!cl)continue;
      const f=findW(orig,l);
      if(f){let fc=f.c,iv=f.cls==='2'&&!['2','20'].includes(f.c);if(iv&&f.t==='past')fc='-'+f.c;else if(iv&&f.t==='future')fc=f.c+'+';oc.push(fc);bg.push(fc+' '+orig)}
      else if(/^\d+$/.test(cl)){oc.push('.'+cl);bg.push('.'+cl)}
      else{oc.push('000 '+orig+' 000');bg.push(orig+'?')}
    }
    tout.textContent=oc.join(' ');
    ttok.replaceChildren(...bg.map(x=>el('span',{className:'tag',textContent:x})));
  }

  function rndDict(){
    const l=selLang.value,cf=cflt.value,q=srch.value.trim().toLowerCase();
    const fl=dict.filter(it=>(cf==='all'||String(it.class)===cf)&&(!q||String(it.code).toLowerCase().includes(q)||Object.keys(L).some(x=>gw(it,x).toLowerCase().includes(q))));
    dbody.replaceChildren(...fl.slice(0,300).map(it=>el('div',{className:'drow'},[el('b',{style:'color:#38bdf8',textContent:it.code}),el('span',{textContent:it.class??''}),el('span',{textContent:gw(it,'ru')}),el('span',{textContent:gw(it,l)}),el('span',{style:'color:#94a3b8',textContent:it.notes||''})])));
  }

  function loadDB(recs){
    const m=new Map();
recs.forEach(r=>{const c=String(r.code||'').trim();if(c)m.set(c,r)});
dict=Array.from(m.values());cm.clear();ri=[];
dict.forEach(it=>{
const c=String(it.code).trim();cm.set(c,it);
Object.keys(L).forEach(l=>{const t=gw(it,l).toLowerCase();if(t)ri.push({t,l,c,cls:String(it.class??c[0])})});
});
ri.sort((a,b)=>a.c.length-b.c.length);cnt.textContent=cm.size;
updC2T();updT2C();rndDict();
}
selLang.onchange=()=>{updC2T();updT2C();rndDict()};
cin.oninput=updC2T;tin.oninput=updT2C;cflt.onchange=rndDict;srch.oninput=rndDict;
btnExp.onclick=()=>{const bl=new Blob(['const DICTIONARY_ENTRIES = '+JSON.stringify(dict,null,2)+';'],{type:'application/javascript;charset=utf-8'}),a=el('a',{href:URL.createObjectURL(bl),download:'dict-v2.2.js'});a.click()};
if(typeof DICTIONARY_ENTRIES!=='undefined'&&Array.isArray(DICTIONARY_ENTRIES))loadDB(DICTIONARY_ENTRIES);
});