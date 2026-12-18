/* Core: storage, patients, routing, panels, labs, summary. Care plan code is in care.js */
"use strict";
var KEY = "nurse-assess-v2", OLDKEY = "ha-checklist-v1";
var TECH = ["inspection","palpation","percussion","auscultation"];
var TABS = [["history","History"],["vitals","Vitals"],["exam","Exam"],["tests","Tests"],["care","Care plan"],["summary","Summary"]];
var ICON = {
 history:"M8 3h8v3H8zM6 5H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-1M8 11h8M8 15h5",
 vitals:"M3 12h4l2-6 4 12 2-6h6",
 exam:"M6 3v6a4 4 0 0 0 8 0V3M10 13v2a4 4 0 0 0 8 0v-1M18 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4",
 tests:"M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8",
 care:"M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2",
 summary:"M7 3h8l4 4v14H7zM14 3v5h5M10 13h6M10 17h6",
 plus:"M12 5v14M5 12h14", back:"M15 5l-7 7 7 7", x:"M6 6l12 12M18 6L6 18", search:"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5"
};
function ico(n,c){return '<svg class="ico '+(c||"")+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,5);}
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}

/* ---------- storage ---------- */
function blankS(){return {h:{},v:{},e:{},c:{},t:{},a:{},x:{},l:{},lo:[],dx:[]};}
function fixP(p){var b=blankS();for(var k in b){if(p.S[k]==null)p.S[k]=b[k];}p.info=p.info||{};return p;}
var DB={v:3,patients:[],custom:{hist:[],exam:{},nanda:[]},settings:{}},P=null,S=null;
var READY=false,idb=null,DIRTY={},GONE={},saveFail=false,saveT=null;
function byId(id){for(var i=0;i<DB.patients.length;i++){if(DB.patients[i].id===id)return DB.patients[i];}return null;}
function idbOpen(){return new Promise(function(res,rej){var r=indexedDB.open("nurse-assess",1);r.onupgradeneeded=function(){r.result.createObjectStore("kv");};r.onsuccess=function(){res(r.result);};r.onerror=function(){rej(r.error);};});}
function idbAll(){return new Promise(function(res,rej){var st=idb.transaction("kv","readonly").objectStore("kv"),out={},c=st.openCursor();c.onsuccess=function(){var cur=c.result;if(cur){out[cur.key]=cur.value;cur.continue();}else res(out);};c.onerror=function(){rej(c.error);};});}
function warn(){if(typeof updateBar==="function"&&P&&document.getElementById("bar-sub"))updateBar();var w=document.getElementById("savewarn");if(w)w.hidden=!saveFail;}
function flush(cb){
  clearTimeout(saveT);
  if(!idb){saveFail=true;warn();return;}
  var dirty=DIRTY,gone=GONE;DIRTY={};GONE={};
  try{
    var tx=idb.transaction("kv","readwrite"),st=tx.objectStore("kv");
    Object.keys(dirty).forEach(function(id){var p=byId(id);if(p)st.put(p,"p:"+id);});
    Object.keys(gone).forEach(function(id){st.delete("p:"+id);});
    st.put({custom:DB.custom,settings:DB.settings},"meta");
    tx.oncomplete=function(){saveFail=false;warn();if(cb)cb();};
    tx.onerror=tx.onabort=function(){saveFail=true;Object.keys(dirty).forEach(function(k){DIRTY[k]=1;});Object.keys(gone).forEach(function(k){GONE[k]=1;});warn();};
  }catch(e){saveFail=true;Object.keys(dirty).forEach(function(k){DIRTY[k]=1;});warn();}
}
function save(){if(P)DIRTY[P.id]=1;clearTimeout(saveT);saveT=setTimeout(flush,300);}
addEventListener("pagehide",function(){flush();});
document.addEventListener("visibilitychange",function(){if(document.hidden)flush();});
function legacyLoad(){
  try{
    var raw=localStorage.getItem(KEY);
    if(raw){var o=JSON.parse(raw);if(o&&o.patients){DB=o;return true;}}
    var old=localStorage.getItem(OLDKEY);
    if(old){var m=JSON.parse(old),has=Object.keys(m.h||{}).length||Object.keys(m.e||{}).length||(m.p&&m.p.name)||(m.dx&&m.dx.length);
      if(has){var s=blankS();["h","v","e","c","t","a","dx"].forEach(function(k){if(m[k])s[k]=m[k];});
        DB.patients.push({id:uid(),created:Date.now(),updated:Date.now(),info:Object.assign({},m.p||{},{name:(m.p&&m.p.name)||"Earlier patient"}),S:s});return true;}}
  }catch(e){}
  return false;
}
function boot(){
  var legacy=false;
  (window.indexedDB?idbOpen():Promise.reject()).then(function(d){idb=d;return idbAll();}).then(function(all){
    if(all.meta){DB.custom=all.meta.custom||{};DB.settings=all.meta.settings||{};DB.patients=Object.keys(all).filter(function(k){return k.indexOf("p:")===0;}).map(function(k){return all[k];});}
    else legacy=legacyLoad();
  }).catch(function(){saveFail=true;legacy=legacyLoad();}).then(function(){
    DB.custom=DB.custom||{};DB.custom.hist=DB.custom.hist||[];DB.custom.exam=DB.custom.exam||{};DB.custom.nanda=DB.custom.nanda||[];DB.settings=DB.settings||{};
    DB.patients=DB.patients.filter(function(p){return p&&p.id&&p.S;}).map(fixP);
    DB.custom.nanda.forEach(function(n){addAll(n,"My library","");});
    if(legacy&&idb){DB.patients.forEach(function(p){DIRTY[p.id]=1;});flush(function(){try{localStorage.removeItem(KEY);localStorage.removeItem(OLDKEY);}catch(e){}});}
    READY=true;render();
    try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(e){}
  });
}

function base(path){return path.indexOf("info.")===0?[P.info,path.slice(5)]:[S,path];}
function getP(path){var b=base(path),a=b[1].split("."),o=b[0];for(var i=0;i<a.length;i++){if(o==null)return undefined;o=o[a[i]];}return o;}
function setP(path,val){
  var b=base(path),a=b[1].split("."),o=b[0];
  for(var i=0;i<a.length-1;i++){if(typeof o[a[i]]!=="object"||o[a[i]]===null)o[a[i]]={};o=o[a[i]];}
  if(val===""||val===false||val===undefined)delete o[a[a.length-1]];else o[a[a.length-1]]=val;
  P.updated=Date.now();save();
}
function v(path){var x=getP(path);return x==null?"":x;}
function useP(p,fn){var a=P,b=S;P=p;S=p.S;try{return fn();}finally{P=a;S=b;}}

/* ---------- NANDA library ---------- */
var ALL=[],ALLNAMES={},NEWSET={},RETIREDSET={};
function addAll(n,src,ed){var k=n.toLowerCase();if(ALLNAMES[k])return;ALLNAMES[k]=1;ALL.push({n:n,src:src,ed:ed});if(ed)NEWSET[k]=1;}
DOMAINS.forEach(function(d){d[1].split("|").forEach(function(n){addAll(n,d[0],"");});});
CONDS.forEach(function(d){d[1].split("|").forEach(function(n){addAll(n,d[0],"");});});
NEW12.split("|").forEach(function(n){addAll(n,"NANDA-I 2021-2023","21");});
NEW13.split("|").forEach(function(n){addAll(n,"NANDA-I 2024-2026","24");});
var DOMLIST=DOMAINS.concat([["Newer: 2021-2023 edition",NEW12],["Newer: 2024-2026 edition",NEW13],["Retired in 2024-2026",RETIRED.join("|")]]);
RETIRED.forEach(function(n){RETIREDSET[n.toLowerCase()]=1;addAll(n,"Retired in 2024-2026","");});

/* ---------- exam helpers ---------- */
function xi(it){return Array.isArray(it)?{l:it[0],h:it[1]||"",xl:it[2]||"",xo:it[3]||null}:{l:it,h:"",xl:"",xo:null};}
function eachItem(t,cb){
  EXAM[t].groups.forEach(function(g,gi){g[1].forEach(function(it,ii){cb(t+"-"+gi+"-"+ii,g[0],xi(it));});});
  (DB.custom.exam[t]||[]).forEach(function(c){cb(t+"-c"+c.id,"My added items",{l:c.l,h:"",xl:"",xo:null});});
}
function histGroups(){var c=DB.custom.hist;return HIST.concat(c.length?[{name:"My added questions",items:c,custom:true}]:[]);}
function histAnswered(it){var a=S.h[it.id];return !!(a&&(a.s||a.val));}

function collect(){
  var out={abn:{},chips:{},counts:{done:0,total:0,abn:0}};
  TECH.forEach(function(t){
    out.abn[t]=[];out.chips[t]=[];
    eachItem(t,function(id,g,it){
      var e=S.e[id]||{};out.counts.total++;if(e.s)out.counts.done++;
      if(e.s==="a"){out.counts.abn++;out.abn[t].push({g:g,label:it.l,note:e.note||"",snd:e.snd||"",x:e.x||""});}
    });
    EXAM[t].chips.forEach(function(c,i){if(getP("c."+t+"."+i))out.chips[t].push(c);});
  });
  return out;
}
function vitalFlags(){var f=[];Object.keys(RANGE).forEach(function(k){var x=parseFloat(S.v[k]);if(!isNaN(x)&&(x<RANGE[k][0]||x>RANGE[k][1]))f.push(k);});return f;}
function vitalName(k){return VIT.filter(function(x){return x[0]===k;})[0][1];}
function bmiText(){var h=parseFloat(S.v.ht),w=parseFloat(S.v.wt);if(!(h>0&&w>0))return null;var b=w/Math.pow(h/100,2);return {v:b.toFixed(1),c:b<18.5?"Underweight":b<25?"Normal":b<30?"Overweight":"Obese"};}

/* ---------- labs ---------- */
function sexOf(){return (P&&P.info.sex)||"";}
function labRange(r){
  if(r.lo!=null)return [r.lo,r.hi];
  var s=sexOf();
  if(s==="Male")return [r.mlo,r.mhi];
  if(s==="Female")return [r.flo,r.fhi];
  return [Math.min(r.mlo,r.flo),Math.max(r.mhi,r.fhi)];
}
function fmtR(a,b){return b>=999?">"+a:a+" to "+b;}
function refText(r){
  if(r.t==="sel")return "Normal: "+r.n.join(" or ");
  if(r.t||r.t==="free")return "";
  if(r.lo!=null)return fmtR(r.lo,r.hi);
  var s=sexOf();
  if(s==="Male")return "Male "+fmtR(r.mlo,r.mhi);
  if(s==="Female")return "Female "+fmtR(r.flo,r.fhi);
  return "M "+fmtR(r.mlo,r.mhi)+", F "+fmtR(r.flo,r.fhi);
}
function labFlag(r,val){
  if(val===""||val==null)return "";
  if(r.t==="sel")return r.n.indexOf(val)<0?"Abnormal":"";
  if(r.t)return "";
  var x=parseFloat(val);if(isNaN(x))return "";
  var g=labRange(r);return x<g[0]?"Low":x>g[1]?"High":"";
}
function collectLab(){
  var out={abn:[],all:0,filled:{}};
  LAB.forEach(function(p){
    var d=(S.l[p.id])||{},n=0;
    p.rows.forEach(function(r){
      var val=d[r.k];if(val===""||val==null)return;
      n++;out.all++;var f=labFlag(r,val);
      if(f)out.abn.push({panel:p.name,label:r.l,val:val+(r.u?" "+r.u:""),flag:f,note:r.t==="sel"?"":refText(r)});
    });
    if(d.notes)n++;
    out.filled[p.id]=n;
  });
  (S.lo||[]).forEach(function(o){if(o&&(o.n||o.r)){out.all++;}});
  return out;
}

/* ---------- builders ---------- */
function segBtns(path,opts,cur){
  return '<div class="seg" role="group">'+opts.map(function(o){
    return '<button type="button" class="v-'+o[2]+'" data-path="'+path+'" data-v="'+o[0]+'" aria-pressed="'+(cur===o[0])+'">'+o[1]+'</button>';}).join("")+'</div>';
}
function selHtml(id,path,opts,cur,ph){
  return '<select id="'+id+'" data-bind="'+path+'"><option value="">'+esc(ph||"Select")+'</option>'+opts.map(function(x){return '<option'+(cur===x?" selected":"")+'>'+esc(x)+'</option>';}).join("")+'</select>';
}
function histItem(it,custom){
  var base="h."+it.id,cur=v(base+".s"),h='<div class="item" data-s="'+esc(cur)+'"><div class="row"><div class="q">'+esc(it.q)+'</div>';
  var del=custom?'<button type="button" class="xbtn" data-act="rmhist" data-id="'+it.id+'" aria-label="Remove this question">'+ico("x")+'</button>':'';
  if(it.t==="yn")h+=segBtns(base+".s",[["n","No","no"],["y","Yes","y"]],cur)+del+'</div><div class="note"><input type="text" id="n-'+it.id+'" data-bind="'+base+'.note" placeholder="Give details" value="'+esc(v(base+".note"))+'"></div>';
  else if(it.t==="ch")h+=del+'</div><div class="extra">'+selHtml("s-"+it.id,base+".val",it.o,v(base+".val"))+'</div>';
  else if(it.t==="n10")h+=del+'</div><div class="extra">'+selHtml("s-"+it.id,base+".val",["0","1","2","3","4","5","6","7","8","9","10"],v(base+".val"),"Score")+'</div>';
  else if(it.t==="line")h+=del+'</div><div class="extra"><input type="text" id="l-'+it.id+'" data-bind="'+base+'.val" value="'+esc(v(base+".val"))+'"></div>';
  else h+=del+'</div><div class="extra"><textarea id="t-'+it.id+'" data-bind="'+base+'.val">'+esc(v(base+".val"))+'</textarea></div>';
  return h+'</div>';
}
function examItem(tech,id,it,sound,custom,cid){
  var base="e."+id,cur=v(base+".s");
  var h='<div class="item" data-s="'+esc(cur)+'"><div class="row"><div class="q">'+esc(it.l)+(it.h?'<small>'+esc(it.h)+'</small>':'')+'</div>'+
    segBtns(base+".s",[["n","Normal","n"],["a","Abnormal","a"],["x","N/A","x"]],cur)+
    (custom?'<button type="button" class="xbtn" data-act="rmexam" data-t="'+tech+'" data-id="'+cid+'" aria-label="Remove this item">'+ico("x")+'</button>':'')+'</div>';
  if(it.xo)h+='<div class="extra">'+selHtml("x-"+id,base+".x",it.xo,v(base+".x"),it.xl)+'</div>';
  else if(sound)h+='<div class="extra">'+selHtml("snd-"+id,base+".snd",SOUNDS,v(base+".snd"),"Sound heard")+'</div>';
  h+='<div class="note"><input type="text" id="note-'+id+'" data-bind="'+base+'.note" placeholder="Describe the abnormality: site, size, color, description" value="'+esc(v(base+".note"))+'"></div></div>';
  return h;
}

var OPEN={"Source of the history":1,"Chief complaint":1,"History of present illness":1};
function panelHist(){
  var h='<h2>Patient and health history</h2><p class="lead">Introduce yourself, listen to the patient\'s own account, then ask specific questions. Ask a relative if the patient cannot answer. Groups open and close with a tap.</p>';
  h+='<div class="card"><h3>Identification</h3><div class="grid">'+
   [["name","Name","text"],["age","Age","text"],["sex","Sex","sel"],["ward","Ward, bed or room","text"],["mrn","Card number (MRN)","text"],["occ","Occupation","text"],["contact","Contact","text"],["date","Date","date"],["examiner","Examiner","text"]].map(function(f){
     if(f[2]==="sel")return '<label class="f" for="p-sex">Sex'+selHtml("p-sex","info.sex",["Male","Female"],v("info.sex"))+'</label>';
     return '<label class="f" for="p-'+f[0]+'">'+f[1]+'<input type="'+f[2]+'" id="p-'+f[0]+'" data-bind="info.'+f[0]+'" value="'+esc(v("info."+f[0]))+'"></label>';}).join("")+'</div></div>';
  histGroups().forEach(function(g,gi){
    h+='<details class="grp" data-g="'+esc(g.name)+'"'+(OPEN[g.name]?" open":"")+'><summary><span>'+esc(g.name)+'</span><span class="cnt" data-cnt="g'+gi+'"></span></summary><div class="grpbody">'+(g.note?'<p class="hint" style="margin:0 0 6px">'+esc(g.note)+'</p>':'')+g.items.map(function(it){return histItem(it,g.custom);}).join("")+'</div></details>';
  });
  h+='<div class="card"><h3>Add your own history question</h3><p class="hint" style="margin:0 0 10px">It is saved in the app and appears for every patient.</p><div class="grid"><label class="f" for="nq">Question<input type="text" id="nq" placeholder="e.g. Any history of snake bite?"></label>'+
    '<label class="f" for="nqt">Answer type<select id="nqt"><option value="yn">Yes or No, with details</option><option value="line">Short answer</option><option value="text">Long answer</option></select></label></div><div class="actions"><button class="btn pri" type="button" data-act="addhist">Add question</button></div></div>';
  return h;
}
function panelVitals(){
  var h='<h2>Vital signs and measurements</h2><p class="lead">Check vital signs first. They give baseline data and show actual or possible problems. Use the same scale and similar clothing, without shoes, for weight.</p><div class="card"><div class="vit">';
  VIT.forEach(function(f){h+='<label class="f" for="v-'+f[0]+'">'+f[1]+'<input type="number" inputmode="decimal" step="any" id="v-'+f[0]+'" data-bind="v.'+f[0]+'" value="'+esc(v("v."+f[0]))+'">'+(f[2]?'<span class="ref">Adult range '+f[2]+'</span>':'')+'<span class="flag" id="fl-'+f[0]+'"></span></label>';});
  h+='<div class="f">BMI (kg/m²)<div class="big" id="bmi">–</div><span class="ref" id="bmic">Calculated from height and weight</span></div><div class="f">Mean arterial pressure<div class="big" id="map">–</div><span class="ref">(systolic + 2 × diastolic) ÷ 3</span></div></div>'+
   '<p class="hint" style="margin:12px 0 0">Reference ranges are for a resting adult. Judge them against the patient\'s age, condition and baseline.</p></div>'+
   '<div class="card"><h3>Note on vital signs</h3><textarea id="t-vnote" data-bind="t.vnote" placeholder="Method, position, arm used, anything unusual">'+esc(v("t.vnote"))+'</textarea></div>';
  return h;
}
function gcsCard(){
  var E=["4 Spontaneous","3 To voice","2 To pain","1 None"],V=["5 Oriented","4 Confused","3 Inappropriate words","2 Incomprehensible sounds","1 None"],M=["6 Obeys commands","5 Localizes pain","4 Withdraws","3 Abnormal flexion","2 Extension","1 None"];
  return '<div class="card"><h3>Glasgow Coma Scale and pupils</h3><div class="grid">'+
   '<label class="f" for="g-e">Eye opening'+selHtml("g-e","x.gcs.e",E,v("x.gcs.e"))+'</label><label class="f" for="g-v">Best verbal response'+selHtml("g-v","x.gcs.v",V,v("x.gcs.v"))+'</label><label class="f" for="g-m">Best motor response'+selHtml("g-m","x.gcs.m",M,v("x.gcs.m"))+'</label>'+
   '<div class="f">GCS total<div class="big" id="gcs">–</div><span class="ref" id="gcsi">Choose all three</span></div>'+
   '<label class="f" for="g-pr">Right pupil (mm)<input type="number" step="0.5" id="g-pr" data-bind="x.pr" value="'+esc(v("x.pr"))+'"></label><label class="f" for="g-pl">Left pupil (mm)<input type="number" step="0.5" id="g-pl" data-bind="x.pl" value="'+esc(v("x.pl"))+'"></label>'+
   '<label class="f" for="g-px">Reaction to light'+selHtml("g-px","x.px",["Both reactive","Right sluggish","Left sluggish","Both sluggish","Fixed"],v("x.px"))+'</label></div></div>';
}
function gcsTotal(){var f=function(k){var s=v("x.gcs."+k);return s?parseInt(s,10):0;};var e=f("e"),vv=f("v"),m=f("m");return e&&vv&&m?e+vv+m:0;}
function panelExam(tech){
  var d=EXAM[tech];
  var h='<h2>'+d.title+'</h2><p class="lead">'+esc(d.lead)+'</p>';
  if(tech==="auscultation"){
    h+='<div class="card"><h3>Describe the sound heard</h3><div class="grid">'+
     '<label class="f" for="a-pitch">Pitch'+selHtml("a-pitch","a.pitch",["High","Low"],v("a.pitch"))+'</label>'+
     '<label class="f" for="a-int">Intensity'+selHtml("a-int","a.int",["Loud","Soft"],v("a.int"))+'</label>'+
     '<label class="f" for="a-dur">Duration'+selHtml("a-dur","a.dur",["Long","Short"],v("a.dur"))+'</label>'+
     '<label class="f" for="a-qual">Quality (whistling, gurgling, snapping)<input type="text" id="a-qual" data-bind="a.qual" value="'+esc(v("a.qual"))+'"></label></div></div>';
  }
  var group=null,body="";
  d.groups.forEach(function(g,gi){
    h+='<div class="card"><h3>'+esc(g[0])+'</h3>'+g[1].map(function(it,ii){return examItem(tech,tech+"-"+gi+"-"+ii,xi(it),d.sound);}).join("")+'</div>';
  });
  var cu=DB.custom.exam[tech]||[];
  if(cu.length)h+='<div class="card"><h3>My added items</h3>'+cu.map(function(c){return examItem(tech,tech+"-c"+c.id,{l:c.l,h:"",xl:"",xo:null},false,true,c.id);}).join("")+'</div>';
  if(tech==="inspection")h+=gcsCard();
  h+='<div class="card"><h3>Add your own '+tech+' item</h3><div class="grid"><label class="f" for="ne-'+tech+'">Item to check<input type="text" id="ne-'+tech+'" placeholder="e.g. No scalp lesions"></label></div><div class="actions"><button class="btn pri" type="button" data-act="addexam" data-t="'+tech+'">Add item</button></div></div>';
  h+='<div class="card"><h3>Abnormalities checklist</h3><p class="hint" style="margin:0 0 10px">Tick every abnormality found by '+tech+'.</p><div class="chips">'+
   d.chips.map(function(c,i){var p="c."+tech+"."+i;return '<label class="chip"><input type="checkbox" data-bind="'+p+'"'+(getP(p)?" checked":"")+'><span>'+esc(c)+'</span></label>';}).join("")+'</div></div>';
  h+='<div class="card"><h3>Abnormal findings: write here</h3><textarea id="t-'+tech+'" data-bind="t.'+tech+'" placeholder="Write each abnormal finding with its site, size, color, shape, sound or pain, and when it was noticed.">'+esc(v("t."+tech))+'</textarea></div>';
  return h;
}
function labRow(p,r){
  var path="l."+p.id+"."+r.k,val=v(path),id="lb-"+p.id+"-"+r.k,inp;
  if(r.t==="sel")inp=selHtml(id,path,r.o,val,"Result");
  else if(r.t==="txt")inp='<textarea id="'+id+'" data-bind="'+path+'" style="min-height:56px">'+esc(val)+'</textarea>';
  else if(r.t==="free")inp='<input type="text" id="'+id+'" data-bind="'+path+'" value="'+esc(val)+'">';
  else inp='<input type="number" inputmode="decimal" step="'+(r.step||"any")+'" id="'+id+'" data-bind="'+path+'" data-lab="'+p.id+"."+r.k+'" value="'+esc(val)+'">';
  var isNum=!r.t;
  return '<div class="lrow'+(r.t==="txt"?" wide":"")+'" id="lr-'+p.id+'-'+r.k+'" data-lab="'+(r.t==="sel"||isNum?p.id+"."+r.k:"")+'"><label class="ln" for="'+id+'">'+esc(r.l)+'<small class="lref">'+esc(refText(r))+'</small></label><span class="lin">'+inp+(r.u?'<em>'+esc(r.u)+'</em>':'')+'</span><span class="lf" id="lf-'+p.id+'-'+r.k+'"></span></div>';
}
function panelTests(sub){
  var p=LAB.filter(function(x){return x.id===sub;})[0]||LAB[0];
  var h='<h2>'+esc(p.name)+'</h2><p class="lead">Enter the result. Low, high or abnormal values are flagged. Typical adult reference ranges are shown. If your laboratory prints its own ranges, follow those.</p>';
  h+='<div class="card"><label class="f" for="ld">Date of test<input type="date" id="ld" data-bind="l.'+p.id+'.date" value="'+esc(v("l."+p.id+".date"))+'"></label></div>';
  h+='<div class="card lab">'+p.rows.map(function(r){return labRow(p,r);}).join("")+'</div>';
  if(p.id==="other"||p.id==="img"){
    h+='<div class="card"><h3>More tests</h3><p class="hint" style="margin:0 0 8px">Add any test that is not listed: name, result and remark.</p><div id="lolist">'+loList()+'</div><div class="actions"><button class="btn" type="button" data-act="addlab">Add a test</button></div></div>';
  }
  h+='<div class="card"><h3>Findings and remarks: write here</h3><textarea id="ln-'+p.id+'" data-bind="l.'+p.id+'.notes" placeholder="Write the abnormal results, how you interpret them and what you will report to the nurse in charge or doctor.">'+esc(v("l."+p.id+".notes"))+'</textarea></div>';
  return h;
}
function loList(){
  var a=S.lo||[];if(!a.length)return '<p class="empty" style="margin:0 0 8px">No extra tests added.</p>';
  return a.map(function(o,i){return '<div class="lorow"><input type="text" data-bind="lo.'+i+'.n" placeholder="Test name" aria-label="Test name" value="'+esc(o.n||"")+'"><input type="text" data-bind="lo.'+i+'.r" placeholder="Result" aria-label="Result" value="'+esc(o.r||"")+'"><input type="text" data-bind="lo.'+i+'.m" placeholder="Remark" aria-label="Remark" value="'+esc(o.m||"")+'"><button type="button" class="xbtn" data-act="rmlab" data-i="'+i+'" aria-label="Remove this test">'+ico("x")+'</button></div>';}).join("");
}
function panelSummary(){return '<h2>Summary</h2><p class="lead">Everything marked abnormal, ticked, flagged or written appears here. Copy it into the patient record or a handover note.</p><div id="sumbody"></div>';}

/* ---------- report and summary ---------- */
function infoLine(){var p=P.info;return "Name: "+(p.name||"-")+"   Age: "+(p.age||"-")+"   Sex: "+(p.sex||"-")+"   Ward/bed: "+(p.ward||"-")+"   Card no: "+(p.mrn||"-");}
function buildReport(){
  var c=collect(),L=[],p=P.info,lab=collectLab();
  L.push("HEALTH ASSESSMENT AND PHYSICAL EXAMINATION");L.push(infoLine());L.push("Date: "+(p.date||"-")+"   Examiner: "+(p.examiner||"-"));
  L.push("");L.push("HISTORY");
  var any=false;
  if(S.h.cc&&S.h.cc.val){L.push("Chief complaint: "+S.h.cc.val);any=true;}
  histGroups().forEach(function(g){g.items.forEach(function(it){var a=S.h[it.id];if(!a||it.id==="cc")return;
    if(it.t==="yn"&&a.s==="y"){L.push("- "+it.q+": Yes"+(a.note?" ("+a.note+")":""));any=true;}
    else if(it.t!=="yn"&&a.val){L.push("- "+it.q+": "+a.val);any=true;}});});
  if(!any)L.push("- Nothing recorded");
  L.push("");L.push("VITAL SIGNS");
  var vs=VIT.filter(function(f){return S.v[f[0]]!==undefined&&S.v[f[0]]!=="";}).map(function(f){return f[1]+": "+S.v[f[0]];});
  L.push(vs.length?vs.join("; "):"- Nothing recorded");
  var b=bmiText();if(b)L.push("BMI: "+b.v+" ("+b.c+")");
  var fl=vitalFlags();if(fl.length)L.push("Outside adult range: "+fl.map(vitalName).join(", "));
  if(S.t.vnote)L.push("Note: "+S.t.vnote);
  var g=gcsTotal();if(g)L.push("GCS: "+g+"/15 (E "+v("x.gcs.e").charAt(0)+" V "+v("x.gcs.v").charAt(0)+" M "+v("x.gcs.m").charAt(0)+")");
  if(S.x.pr||S.x.pl)L.push("Pupils: right "+(S.x.pr||"-")+" mm, left "+(S.x.pl||"-")+" mm"+(S.x.px?", "+S.x.px.toLowerCase():""));
  TECH.forEach(function(t){
    L.push("");L.push(t.toUpperCase());
    if(c.abn[t].length)c.abn[t].forEach(function(a){L.push("- ABNORMAL: "+a.label+(a.snd?" [sound: "+a.snd+"]":"")+(a.x?" ["+a.x+"]":"")+(a.note?" - "+a.note:""));});
    else L.push("- No items marked abnormal");
    if(c.chips[t].length)L.push("Abnormalities ticked: "+c.chips[t].join(", "));
    if(S.t[t])L.push("Written findings: "+S.t[t]);
    if(t==="auscultation"){var d=[S.a.pitch&&"pitch "+S.a.pitch,S.a.int&&"intensity "+S.a.int,S.a.dur&&"duration "+S.a.dur,S.a.qual&&"quality "+S.a.qual].filter(Boolean);if(d.length)L.push("Sound described: "+d.join(", "));}
  });
  L.push("");L.push("LABORATORY AND OTHER TESTS");
  var any2=false;
  LAB.forEach(function(pn){
    var d=S.l[pn.id]||{},lines=[];
    pn.rows.forEach(function(r){var val=d[r.k];if(val===""||val==null)return;var f=labFlag(r,val);lines.push("  "+r.l+": "+val+(r.u?" "+r.u:"")+(f?"  ["+f.toUpperCase()+"]":""));});
    if(d.notes)lines.push("  Remarks: "+d.notes);
    if(lines.length){any2=true;L.push(pn.name+(d.date?" ("+d.date+")":"")+":");lines.forEach(function(x){L.push(x);});}
  });
  (S.lo||[]).forEach(function(o){if(o&&(o.n||o.r)){any2=true;L.push("Other test: "+(o.n||"-")+": "+(o.r||"-")+(o.m?" ("+o.m+")":""));}});
  if(!any2)L.push("- Nothing recorded");
  dxReport(L);
  L.push("");L.push("NURSING IMPRESSION");L.push(S.t.imp||"-");
  return L.join("\n");
}
function abnTotal(){return collect().counts.abn+vitalFlags().length+collectLab().abn.length;}
function renderSummary(){
  var el=document.getElementById("sumbody");if(!el)return;
  var c=collect(),fl=vitalFlags(),lab=collectLab(),chipN=0;for(var t in c.chips)chipN+=c.chips[t].length;
  var h='<div class="stats"><div class="stat"><b>'+c.counts.done+' / '+c.counts.total+'</b><span>Exam items answered</span></div>'+
   '<div class="stat bad"><b>'+c.counts.abn+'</b><span>Marked abnormal</span></div>'+
   '<div class="stat bad"><b>'+chipN+'</b><span>Abnormalities ticked</span></div>'+
   '<div class="stat'+(fl.length?' bad':'')+'"><b>'+fl.length+'</b><span>Vitals outside range</span></div>'+
   '<div class="stat'+(lab.abn.length?' bad':'')+'"><b>'+lab.abn.length+'</b><span>Abnormal test results</span></div>'+
   '<div class="stat"><b>'+S.dx.length+'</b><span>Nursing diagnoses</span></div></div>';
  h+='<div class="card"><h3>Abnormal findings</h3>';
  var shown=false;
  TECH.forEach(function(t){
    if(c.abn[t].length||c.chips[t].length||S.t[t]){shown=true;
      h+='<p class="sh">'+t+'</p><ul class="find">'+
      c.abn[t].map(function(a){return '<li>'+esc(a.label)+(a.snd?' <span class="hint">(sound: '+esc(a.snd)+')</span>':'')+(a.x?' <span class="hint">('+esc(a.x)+')</span>':'')+(a.note?': '+esc(a.note):'')+'</li>';}).join("")+
      (c.chips[t].length?'<li>Ticked: '+esc(c.chips[t].join(", "))+'</li>':'')+(S.t[t]?'<li>Written: '+esc(S.t[t])+'</li>':'')+'</ul>';}
  });
  if(fl.length){shown=true;h+='<p class="sh">vital signs</p><ul class="find"><li>Outside adult range: '+esc(fl.map(vitalName).join(", "))+'</li></ul>';}
  if(lab.abn.length){shown=true;h+='<p class="sh">tests</p><ul class="find">'+lab.abn.map(function(a){return '<li>'+esc(a.label)+': '+esc(a.val)+' <span class="pill sm '+(a.flag==="Low"?"t-p":"t-a")+'">'+a.flag+'</span> <span class="hint">'+esc(a.panel)+'</span></li>';}).join("")+'</ul>';}
  if(!shown)h+='<p class="empty">No abnormal findings recorded yet.</p>';
  h+='</div>'+dxSummaryHtml()+'<div class="card"><h3>Overall nursing impression</h3><textarea id="t-imp" data-bind="t.imp" placeholder="Summarize the findings and the nursing action planned.">'+esc(v("t.imp"))+'</textarea></div>';
  h+='<div class="card"><h3>Report</h3><div class="actions" style="margin-top:0"><button class="btn pri" type="button" id="copy">Copy report</button><span class="hint" id="copied"></span></div><pre class="report" id="report">'+esc(buildReport())+'</pre></div>';
  h+='<div class="card"><h3>Patient record</h3><div class="actions" id="delbox"><button class="btn danger" type="button" data-act="delask">Delete this patient</button></div></div>';
  el.innerHTML=h;
}

/* ---------- live updates ---------- */
function updateVitals(){
  VIT.forEach(function(f){var el=document.getElementById("fl-"+f[0]);if(!el||!RANGE[f[0]])return;
    var x=parseFloat(S.v[f[0]]);el.textContent=(!isNaN(x)&&(x<RANGE[f[0]][0]||x>RANGE[f[0]][1]))?"Outside usual range":"";});
  var b=document.getElementById("bmi");if(b){var t=bmiText();b.textContent=t?t.v:"–";document.getElementById("bmic").textContent=t?t.c:"Calculated from height and weight";}
  var m=document.getElementById("map");if(m){var s=parseFloat(S.v.sys),d=parseFloat(S.v.dia);m.textContent=(s>0&&d>0)?Math.round((s+2*d)/3):"–";}
}
function updateGcs(){
  var g=document.getElementById("gcs");if(!g)return;var t=gcsTotal();g.textContent=t||"–";
  document.getElementById("gcsi").textContent=t?(t>=13?"Mild impairment (13 to 15)":t>=9?"Moderate impairment (9 to 12)":"Severe impairment (3 to 8)"):"Choose all three";
}
function updateLabs(){
  document.querySelectorAll(".lrow[data-lab]").forEach(function(row){
    var key=row.dataset.lab;if(!key)return;var ps=key.split("."),pn=LAB.filter(function(x){return x.id===ps[0];})[0],r=pn.rows.filter(function(x){return x.k===ps[1];})[0];
    var f=labFlag(r,v("l."+ps[0]+"."+ps[1]));row.dataset.f=f;
    var fe=document.getElementById("lf-"+ps[0]+"-"+ps[1]);if(fe)fe.textContent=f;
    var rf=row.querySelector(".lref");if(rf)rf.textContent=refText(r);
  });
}
function updateBar(){
  var n=document.getElementById("bar-name");if(!n||!P)return;
  n.textContent=P.info.name||"Unnamed patient";
  document.getElementById("bar-sub").textContent=saveFail?"Not saved: storage problem":([P.info.age&&P.info.age+" yr",P.info.sex,P.info.ward].filter(Boolean).join(" · ")||"No details yet");
  var a=abnTotal(),b=document.getElementById("bar-abn");b.textContent=a?a+" abnormal":"";b.hidden=!a;
}
function updateProgress(){
  document.querySelectorAll("[data-cnt]").forEach(function(el){
    var k=el.dataset.cnt,n=0,d=0;
    if(k.charAt(0)==="g"){var g=histGroups()[+k.slice(1)];if(g){g.items.forEach(function(it){n++;if(histAnswered(it))d++;});}el.textContent=d+"/"+n;}
    else if(k.charAt(0)==="x"){eachItem(k.slice(1),function(id){n++;if((S.e[id]||{}).s)d++;});el.textContent=d+"/"+n;}
    else if(k==="care"){el.textContent=S.dx.length||"";el.hidden=!S.dx.length;}
    else if(k.charAt(0)==="t"){var c=collectLab().filled[k.slice(1)];el.textContent=c?String(c):"";}
  });
  updateBar();
}
function refresh(){updateVitals();updateGcs();updateLabs();updateProgress();}

/* ---------- views ---------- */
var LAST={exam:"inspection",tests:"cbc"};
var $=function(id){return document.getElementById(id);};
function parseRoute(){
  var m=/^p-([a-z0-9]+)-(history|vitals|exam|tests|care|summary)(?:-([a-z0-9]+))?$/.exec((location.hash||"").slice(1));
  if(!m)return null;
  var sub=m[3]||"";
  if(m[2]==="exam"&&TECH.indexOf(sub)<0)sub=LAST.exam;
  if(m[2]==="tests"&&!LAB.some(function(x){return x.id===sub;}))sub=LAST.tests;
  if(m[2]==="exam"||m[2]==="tests")LAST[m[2]]=sub;
  return {id:m[1],tab:m[2],sub:sub};
}
function ago(ts){
  var s=(Date.now()-ts)/1000;if(s<60)return "just now";if(s<3600)return Math.floor(s/60)+" min ago";if(s<86400)return Math.floor(s/3600)+" h ago";
  var d=Math.floor(s/86400);return d<30?d+" day"+(d>1?"s":"")+" ago":new Date(ts).toLocaleDateString();
}
function initials(n){var w=String(n||"?").trim().split(/\s+/);return ((w[0]||"?").charAt(0)+(w.length>1?w[w.length-1].charAt(0):"")).toUpperCase();}
function hue(id){var h=0;for(var i=0;i<id.length;i++)h=(h*31+id.charCodeAt(i))%360;return h;}
var deferredInstall=null,HQ="",HSORT="recent",HSHOW=40,STAT={};
function pstats(p){
  var key=p.updated+"|"+DB.custom.hist.length+"|"+Object.keys(DB.custom.exam).reduce(function(n,t){return n+DB.custom.exam[t].length;},0),c=STAT[p.id];
  if(c&&c.k===key)return c.v;
  var v=useP(p,function(){var c=collect(),hn=0,hd=0;histGroups().forEach(function(g){g.items.forEach(function(it){hn++;if(histAnswered(it))hd++;});});
    var tot=c.counts.total+hn,done=c.counts.done+hd;return {abn:abnTotal(),dx:S.dx.length,pct:tot?Math.round(100*done/tot):0};});
  STAT[p.id]={k:key,v:v};return v;
}
function homeList(){
  var q=HQ.toLowerCase(),list=DB.patients.filter(function(p){return !q||[p.info.name,p.info.ward,p.info.mrn].join(" ").toLowerCase().indexOf(q)>-1;});
  if(HSORT==="name")list.sort(function(a,b){return String(a.info.name||"").localeCompare(String(b.info.name||""));});
  else if(HSORT==="abn")list.sort(function(a,b){return pstats(b).abn-pstats(a).abn||b.updated-a.updated;});
  else list.sort(function(a,b){return b.updated-a.updated;});
  if(!list.length)return DB.patients.length?'<p class="empty">No patient matches your search.</p>':
    '<div class="emptybox"><div class="emptyico">'+ico("exam")+'</div><h2>No patients yet</h2><p class="lead" style="margin:0 auto 16px">Tap the + button to add a patient. Each patient gets a separate space for history, examination, tests and a care plan.</p><button class="btn pri" type="button" data-act="new">Add your first patient</button></div>';
  var shown=list.slice(0,HSHOW);
  var h='<p class="hint" style="margin:0 0 8px">'+(q?list.length+' found':'Showing '+shown.length+' of '+list.length)+'</p>'+shown.map(function(p){
    var st=pstats(p),i=p.info;
    return '<a class="pcard" href="#p-'+p.id+'-history"><span class="av" style="--h:'+hue(p.id)+'">'+esc(initials(i.name))+'</span><span class="pc-main"><b>'+esc(i.name||"Unnamed patient")+'</b><span class="pc-meta">'+esc([i.age&&i.age+" yr",i.sex,i.ward].filter(Boolean).join(" · ")||"No details yet")+'</span>'+
      '<span class="pc-bar"><i style="width:'+st.pct+'%"></i></span><span class="pc-tags">'+(st.abn?'<span class="pill sm t-a">'+st.abn+' abnormal</span>':'')+(st.dx?'<span class="pill sm t-w">'+st.dx+' diagnos'+(st.dx>1?"es":"is")+'</span>':'')+'<span class="hint">'+st.pct+'% done · '+ago(p.updated)+'</span></span></span></a>';}).join("");
  if(list.length>shown.length)h+='<div class="actions" style="justify-content:center"><button class="btn" type="button" data-act="more">Show '+Math.min(40,list.length-shown.length)+' more</button></div>';
  return h;
}
function renderHome(){
  $("bar").innerHTML='<div class="bar-in"><div class="bar-t"><h1>Assessments</h1><div class="sub">'+DB.patients.length+' patient'+(DB.patients.length===1?"":"s")+' · saved on this device</div></div></div>';
  $("subtabs").hidden=true;$("bnav").hidden=true;$("fab").hidden=false;document.body.dataset.view="home";
  var h='';
  h+='<div class="savewarn card" id="savewarn" '+(saveFail?'':'hidden')+'><b>Not saving.</b> This browser is blocking or has run out of storage, so new entries may be lost. Make a backup now.</div>';
  if(DB.patients.length>2)h+='<div class="searchrow"><label class="search">'+ico("search")+'<input type="search" id="hq" placeholder="Search name, ward or card number" value="'+esc(HQ)+'"></label><select id="hsort" aria-label="Sort patients"><option value="recent"'+(HSORT==="recent"?" selected":"")+'>Recent</option><option value="name"'+(HSORT==="name"?" selected":"")+'>Name A to Z</option><option value="abn"'+(HSORT==="abn"?" selected":"")+'>Most abnormal</option></select></div>';
  h+='<div id="plist">'+homeList()+'</div>';
  h+='<div class="card tools"><h3>Your data</h3><p class="hint" style="margin:0 0 10px">Everything is saved only in this browser on this device. Make a backup before you clear browser data or change phone.</p><div class="actions" style="margin:0"><button class="btn" type="button" data-act="backup">Backup or restore</button>'+(deferredInstall?'<button class="btn pri" type="button" data-act="install">Install app</button>':'')+'</div></div>';
  $("main").innerHTML=h;
}
function renderPatient(r){
  var id=r.id,tab=r.tab;
  $("bar").innerHTML='<div class="bar-in"><a class="iconbtn" href="#home" aria-label="Back to all patients">'+ico("back")+'</a><div class="bar-t"><h1 id="bar-name"></h1><div class="sub" id="bar-sub"></div></div><span class="pill t-a" id="bar-abn" hidden></span></div>';
  $("fab").hidden=true;document.body.dataset.view="patient";
  $("bnav").hidden=false;
  $("bnav").innerHTML=TABS.map(function(t){var sub=t[0]==="exam"?"-"+LAST.exam:t[0]==="tests"?"-"+LAST.tests:"";
    return '<a href="#p-'+id+'-'+t[0]+sub+'"'+(t[0]===tab?' aria-current="page"':'')+'>'+ico(t[0])+'<span>'+t[1]+'</span>'+(t[0]==="care"?'<i class="badge" data-cnt="care" hidden></i>':'')+'</a>';}).join("");
  var st=$("subtabs");
  if(tab==="exam"){st.hidden=false;st.innerHTML=TECH.map(function(t){return '<a href="#p-'+id+'-exam-'+t+'"'+(t===r.sub?' aria-current="true"':'')+'>'+EXAM[t].title+'<span class="cnt" data-cnt="x'+t+'"></span></a>';}).join("");}
  else if(tab==="tests"){st.hidden=false;st.innerHTML=LAB.map(function(p){return '<a href="#p-'+id+'-tests-'+p.id+'"'+(p.id===r.sub?' aria-current="true"':'')+'>'+esc(p.name.split(" (")[0])+'<span class="cnt" data-cnt="t'+p.id+'"></span></a>';}).join("");}
  else st.hidden=true;
  var main=$("main");
  main.innerHTML=tab==="history"?panelHist():tab==="vitals"?panelVitals():tab==="exam"?panelExam(r.sub):tab==="tests"?panelTests(r.sub):tab==="care"?panelCare():panelSummary();
  if(tab==="care"){renderCare();renderPicker();}
  if(tab==="summary")renderSummary();
  refresh();
  var cur=st.querySelector('[aria-current]');if(cur&&cur.scrollIntoView)cur.scrollIntoView({block:"nearest",inline:"center"});
}
var lastKey="";
function render(keepScroll){
  if(!READY)return;
  var r=parseRoute(),y=window.scrollY;
  if(!r){P=S=null;renderHome();}
  else{P=DB.patients.filter(function(p){return p.id===r.id;})[0];if(!P){location.hash="home";return;}S=P.S;renderPatient(r);}
  var key=r?r.id+r.tab+r.sub:"home";
  if(keepScroll===true)window.scrollTo(0,y);else if(key!==lastKey)window.scrollTo(0,0);
  lastKey=key;
}
addEventListener("hashchange",function(){closeSheet();render();});

/* ---------- sheets ---------- */
function openSheet(html){var s=$("sheet");s.innerHTML='<div class="scrim" data-act="close"></div><div class="sheetbox" role="dialog" aria-modal="true">'+html+'</div>';s.hidden=false;var f=s.querySelector("input,textarea");if(f&&f.focus)f.focus();}
function closeSheet(){var s=$("sheet");s.hidden=true;s.innerHTML="";}
function newPatientSheet(){
  openSheet('<h2>New patient</h2><p class="lead" style="margin-bottom:12px">You can fill in the rest later in the History tab.</p><div class="grid">'+
   '<label class="f" for="np-name">Patient name<input type="text" id="np-name" autocomplete="off"></label><label class="f" for="np-age">Age<input type="text" id="np-age" inputmode="numeric"></label>'+
   '<label class="f" for="np-sex">Sex'+selHtml("np-sex","",["Male","Female"],"")+'</label><label class="f" for="np-ward">Ward, bed or room<input type="text" id="np-ward"></label>'+
   '<label class="f" for="np-mrn">Card number (MRN)<input type="text" id="np-mrn"></label><label class="f" for="np-ex">Examiner<input type="text" id="np-ex" value="'+esc(DB.settings.examiner||"")+'"></label></div>'+
   '<p class="flag" id="np-err" style="margin:8px 0 0"></p><div class="actions"><button class="btn pri" type="button" data-act="create">Create patient</button><button class="btn" type="button" data-act="close">Cancel</button></div>');
}
function createPatient(){
  var name=$("np-name").value.trim();if(!name){$("np-err").textContent="Write the patient's name to continue.";$("np-name").focus();return;}
  var info={name:name,age:$("np-age").value.trim(),sex:$("np-sex").value,ward:$("np-ward").value.trim(),mrn:$("np-mrn").value.trim(),examiner:$("np-ex").value.trim(),date:today()};
  Object.keys(info).forEach(function(k){if(!info[k])delete info[k];});
  if(info.examiner)DB.settings.examiner=info.examiner;
  var p={id:uid(),created:Date.now(),updated:Date.now(),info:info,S:blankS()};
  DB.patients.push(p);DIRTY[p.id]=1;flush();closeSheet();location.hash="p-"+p.id+"-history";
}
function backupSheet(){
  var json=JSON.stringify(DB),small=json.length<150000;
  openSheet('<h2>Backup or restore</h2><p class="lead" style="margin-bottom:10px">'+DB.patients.length+' patient'+(DB.patients.length===1?"":"s")+' on this device. Download a file you can keep, or copy the text into a note.</p>'+
   '<div class="actions" style="margin-top:0"><button class="btn pri" type="button" data-act="bkdl">Download backup file</button>'+(small?'<button class="btn" type="button" data-act="bkcopy">Copy as text</button>':'')+'<span class="hint" id="bk-msg"></span></div>'+
   (small?'<label class="f" for="bk-out" style="margin-top:10px">Your data<textarea id="bk-out" readonly style="min-height:90px">'+esc(json)+'</textarea></label>':'<p class="hint">The data is too large to copy as text. Use the download button.</p>')+
   '<label class="f" for="bk-file" style="margin-top:14px">Restore from a backup file<input type="file" id="bk-file" accept=".json,application/json"></label>'+
   '<label class="f" for="bk-in" style="margin-top:12px">Or paste backup text<textarea id="bk-in" placeholder="Paste a backup here" style="min-height:70px"></textarea></label><div class="actions"><button class="btn" type="button" data-act="bkrestore">Add patients from pasted text</button><button class="btn" type="button" data-act="close">Close</button></div>');
}
function restoreBackup(){
  var msg=$("bk-msg");
  try{
    var o=JSON.parse($("bk-in").value);if(!o||!Array.isArray(o.patients))throw 0;
    var have={};DB.patients.forEach(function(p){have[p.id]=1;});var n=0;
    o.patients.forEach(function(p){if(!p||!p.id||!p.S)return;if(have[p.id])p.id=uid();DB.patients.push(fixP(p));DIRTY[p.id]=1;n++;});
    var c=o.custom||{};(c.hist||[]).forEach(function(x){if(!DB.custom.hist.some(function(y){return y.id===x.id;}))DB.custom.hist.push(x);});
    Object.keys(c.exam||{}).forEach(function(t){DB.custom.exam[t]=DB.custom.exam[t]||[];c.exam[t].forEach(function(x){if(!DB.custom.exam[t].some(function(y){return y.id===x.id;}))DB.custom.exam[t].push(x);});});
    (c.nanda||[]).forEach(function(n2){if(DB.custom.nanda.indexOf(n2)<0){DB.custom.nanda.push(n2);addAll(n2,"My library","");}});
    flush();msg.textContent="Added "+n+" patient"+(n===1?"":"s")+".";render(true);
  }catch(e){msg.textContent="That text is not a valid backup.";}
}

/* ---------- events ---------- */
document.addEventListener("click",function(e){
  var bt=e.target.closest("button,a[data-act]"),a=bt&&bt.dataset.act;
  if(a){
    var d=bt.dataset;
    if(a==="new"){newPatientSheet();return;}
    if(a==="more"){HSHOW+=40;$("plist").innerHTML=homeList();return;}
    if(a==="bkdl"){var bl=new Blob([JSON.stringify(DB)],{type:"application/json"}),u=URL.createObjectURL(bl),an=document.createElement("a");an.href=u;an.download="nurse-assess-backup-"+today()+".json";document.body.appendChild(an);an.click();an.remove();setTimeout(function(){URL.revokeObjectURL(u);},1000);$("bk-msg").textContent="Backup file created. Check your downloads.";return;}
    if(a==="close"){closeSheet();return;}
    if(a==="create"){createPatient();return;}
    if(a==="backup"){backupSheet();return;}
    if(a==="bkcopy"){var t=$("bk-out");t.select();try{navigator.clipboard.writeText(t.value).then(function(){$("bk-msg").textContent="Copied.";},function(){$("bk-msg").textContent="Text selected. Press Ctrl+C or long-press to copy.";});}catch(err){$("bk-msg").textContent="Text selected. Press Ctrl+C or long-press to copy.";}return;}
    if(a==="bkrestore"){restoreBackup();return;}
    if(a==="install"&&deferredInstall){deferredInstall.prompt();deferredInstall=null;render(true);return;}
    if(a==="delask"){$("delbox").innerHTML='<span>Delete '+esc(P.info.name||"this patient")+' and every entry?</span><button class="btn danger" type="button" data-act="delyes">Yes, delete</button><button class="btn" type="button" data-act="delno">Cancel</button>';return;}
    if(a==="delno"){renderSummary();return;}
    if(a==="delyes"){GONE[P.id]=1;DB.patients=DB.patients.filter(function(p){return p!==P;});flush();location.hash="home";return;}
    if(a==="addhist"){var q=$("nq").value.trim();if(!q){$("nq").focus();return;}OPEN["My added questions"]=1;DB.custom.hist.push({id:"u"+uid(),q:q,t:$("nqt").value});flush();render(true);return;}
    if(a==="rmhist"){DB.custom.hist=DB.custom.hist.filter(function(x){return x.id!==d.id;});flush();render(true);return;}
    if(a==="addexam"){var inp=$("ne-"+d.t),l=inp.value.trim();if(!l){inp.focus();return;}(DB.custom.exam[d.t]=DB.custom.exam[d.t]||[]).push({id:uid(),l:l});flush();render(true);return;}
    if(a==="rmexam"){DB.custom.exam[d.t]=(DB.custom.exam[d.t]||[]).filter(function(x){return x.id!==d.id;});flush();render(true);return;}
    if(a==="addlab"){S.lo.push({});save();$("lolist").innerHTML=loList();return;}
    if(a==="rmlab"){S.lo.splice(+d.i,1);save();$("lolist").innerHTML=loList();refresh();return;}
  }
  if(e.target.id==="fab"||e.target.closest("#fab")){newPatientSheet();return;}
  if(bt){
    var ds=bt.dataset;
    if(ds.add!==undefined){addDx(CUR[+ds.add]);return;}
    if(ds.custom){addDx("");return;}
    if(ds.sample){addDx("",SAMPLES[ds.sample].d);return;}
    if(ds.imp!==undefined){
      var ix=+ds.imp,dx=S.dx[ix],have=ln(dx.obj),add=buildObjective().filter(function(x){return have.indexOf(x)<0;});
      if(!add.length){bt.textContent="No abnormal findings recorded yet";return;}
      dx.obj=have.concat(add).join("\n");save();
      var tx=$("dx"+ix+"-obj");if(tx)tx.value=dx.obj;
      bt.textContent="Added "+add.length+" line"+(add.length>1?"s":"");return;
    }
    if(ds.rm!==undefined){
      if(!bt.dataset.armed){bt.dataset.armed="1";bt.textContent="Click again to remove";return;}
      S.dx.splice(+ds.rm,1);save();renderCare();updateProgress();return;
    }
  }
  var b=e.target.closest("button.v-n,button.v-a,button.v-x,button.v-y,button.v-no,button.v-p");
  if(b&&b.dataset.path){
    var path=b.dataset.path,val=b.dataset.v,cur=getP(path),next=cur===val?"":val;setP(path,next);
    var item=b.closest(".item");item.dataset.s=next;
    b.parentNode.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.v===next);});
    updateProgress();return;
  }
  if(e.target.id==="copy"){
    var txt=$("report").textContent,msg=$("copied");
    var fb=function(){var rg=document.createRange();rg.selectNodeContents($("report"));var s=window.getSelection();s.removeAllRanges();s.addRange(rg);msg.textContent="Report selected. Press Ctrl+C or long-press to copy.";};
    try{navigator.clipboard.writeText(txt).then(function(){msg.textContent="Copied.";},fb);}catch(err){fb();}
  }
});
function onField(e){
  var el=e.target;
  if(el.id==="hq"){if(e.type==="input"&&HQ!==el.value){HQ=el.value;HSHOW=40;$("plist").innerHTML=homeList();}return;}
  if(el.id==="hsort"){if(HSORT!==el.value){HSORT=el.value;HSHOW=40;$("plist").innerHTML=homeList();}return;}
  if(el.id==="bk-file"){var f=el.files[0];if(!f)return;var fr=new FileReader();fr.onload=function(){$("bk-in").value=fr.result;restoreBackup();};fr.readAsText(f);return;}
  var path=el.dataset&&el.dataset.bind;if(!path||!P)return;
  if(el.type==="checkbox")setP(path,el.checked);else setP(path,el.value);
  if(path.indexOf("dx.")===0){
    var pp=path.split("."),ix=+pp[1],d=S.dx[ix];
    if(d){
      if(pp[2]==="name"&&e.type==="change"&&d.name){
        var k=d.name.toLowerCase().trim();
        if(ALLNAMES[k]||/^risk for/i.test(d.name)){d.type=dxType(d.name);save();var sel=$("dx"+ix+"-type");if(sel)sel.value=d.type;}
        if(!ALLNAMES[k]){addAll(d.name.trim(),"My library","");DB.custom.nanda.push(d.name.trim());flush();var dl=$("dxlib");if(dl)dl.insertAdjacentHTML("beforeend",'<option value="'+esc(d.name.trim())+'">');}
        var hn=$("dxhint"+ix);if(hn)hn.innerHTML=dxHint(d.name);
      }
      var card=document.querySelector('.dx[data-i="'+ix+'"]');if(card)card.dataset.type=d.type||"a";
      var pv=$("pv"+ix);if(pv)pv.textContent=dxStatement(d)||"The diagnosis statement appears here";
      var dn=$("dxn"+ix);if(dn)dn.textContent=d.name||"New diagnosis";
      var pl=$("pill"+ix);if(pl){pl.className="pill t-"+(d.type||"a");pl.textContent=TYPE_NAME[d.type||"a"];}
    }
  }
  if(path==="info.sex")updateLabs();
  refresh();
  var rep=$("report");if(rep)rep.textContent=buildReport();
}
document.addEventListener("input",onField);
document.addEventListener("change",onField);
document.addEventListener("toggle",function(e){var g=e.target.dataset&&e.target.dataset.g;if(g)OPEN[g]=e.target.open?1:0;},true);
function pickerEvt(e){
  if(!e.target.closest||!e.target.closest("#picker"))return;
  if(e.type==="change"){
    if(e.target.id==="dxdom"&&e.target.value!=="")$("dxcond").value="";
    if(e.target.id==="dxcond"&&e.target.value!=="")$("dxdom").value="";
  }
  renderPicker();
}
document.addEventListener("input",pickerEvt);
document.addEventListener("change",pickerEvt);
addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferredInstall=e;if(!P)render(true);});
boot();
