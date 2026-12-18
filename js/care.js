/* Nursing care plan: diagnosis picker, 5-step plan cards, helpers. */
function dxType(n){return /^risk for/i.test(n)?"p":/^readiness/i.test(n)?"w":"a";}
var TYPE_NAME={a:"Actual",p:"Potential (risk)",w:"Health promotion"};
var TYPE_SHORT={a:"Actual",p:"Risk",w:"Wellness"};
var RES_NAME={n:"Goal met",p:"Partly met",a:"Not met"};
function ln(t){return String(t||"").split("\n").map(function(x){return x.trim();}).filter(Boolean);}
function dxStatement(d){
  var n=(d.name||"").trim();if(!n)return "";
  if(d.type==="p"&&!/^risk for/i.test(n))n="Risk for "+n.charAt(0).toLowerCase()+n.slice(1);
  var s=n;if(d.rt&&d.rt.trim())s+=" related to "+d.rt.trim();
  if(d.type!=="p"&&d.aeb&&d.aeb.trim())s+=" as evidenced by "+d.aeb.trim();
  return s;
}
var CUR=[];
function ta(id,path,val,ph,min){return '<textarea id="'+id+'" data-bind="'+path+'" placeholder="'+esc(ph||"")+'"'+(min?' style="min-height:'+min+'px"':'')+'>'+esc(val)+'</textarea>';}
function dxCard(i){
  var d=S.dx[i],b="dx."+i+".",id="dx"+i+"-",ty=d.type||"a";
  var h='<details class="dx" open data-i="'+i+'" data-type="'+esc(ty)+'"><summary><span class="pill t-'+esc(ty)+'" id="pill'+i+'">'+TYPE_NAME[ty]+'</span><span class="dxname" id="dxn'+i+'">'+esc(d.name||"New diagnosis")+'</span></summary><div class="dxbody">';
  if(d.ex)h+='<p class="hint exnote">Sample from your course material. Edit every part to fit your own patient.</p>';
  h+='<div class="step"><h4>1. Assessment</h4><p class="hint">Subjective data is what the client reports. Objective data is what you observe, measure or read in reports. One item per line.</p>'+
   '<label class="f" for="'+id+'sub">Subjective data'+ta(id+'sub',b+'sub',d.sub,"e.g. Mother states the child has leg swelling")+'</label>'+
   '<label class="f" for="'+id+'obj">Objective data'+ta(id+'obj',b+'obj',d.obj,"e.g. Blood pressure 140/90 mmHg, dry skin")+'</label>'+
   '<div class="actions"><button class="btn" type="button" data-imp="'+i+'">Add my abnormal findings (exam, vitals and tests)</button></div></div>';
  h+='<div class="step"><h4>2. Nursing diagnosis</h4>'+
   '<p class="hint only-a">Actual: the problem the client has now. Write the problem, related to the cause, as evidenced by the signs and symptoms.</p>'+
   '<p class="hint only-p">Potential (risk): the problem the client may develop. Write Risk for the problem, related to the risk factors. There are no signs yet, so no "as evidenced by".</p>'+
   '<div class="grid" style="margin-top:10px"><label class="f" for="'+id+'name">Diagnosis<input type="text" id="'+id+'name" list="dxlib" data-bind="'+b+'name" value="'+esc(d.name)+'" placeholder="Pick from the list or type your own"></label>'+
   '<label class="f" for="'+id+'type">Type<select id="'+id+'type" data-bind="'+b+'type">'+["a","p","w"].map(function(k){return '<option value="'+k+'"'+(ty===k?" selected":"")+'>'+TYPE_NAME[k]+'</option>';}).join("")+'</select></label></div>'+
   '<label class="f" for="'+id+'rt"><span class="only-a">Related to (cause)</span><span class="only-p">Related to (risk factors)</span><input type="text" id="'+id+'rt" data-bind="'+b+'rt" value="'+esc(d.rt)+'" placeholder="e.g. increased urine output"></label>'+
   '<label class="f aeb" for="'+id+'aeb">As evidenced by (signs and symptoms)<input type="text" id="'+id+'aeb" data-bind="'+b+'aeb" value="'+esc(d.aeb)+'" placeholder="e.g. dry skin and increased thirst"></label>'+
   '<div class="hint" id="dxhint'+i+'">'+dxHint(d.name)+'</div><div class="stmt" id="pv'+i+'">'+esc(dxStatement(d)||"The diagnosis statement appears here")+'</div></div>';
  h+='<div class="step"><h4>3. Planning</h4><p class="hint">The goal is the expected result. Outcome criteria are measurable client behaviors after nursing care. One item per line.</p>'+
   '<label class="f" for="'+id+'goal">Goal'+ta(id+'goal',b+'goal',d.goal,"e.g. To maintain normal body fluid volume",52)+'</label>'+
   '<label class="f" for="'+id+'out">Outcome criteria'+ta(id+'out',b+'out',d.out,"After nursing care, the client verbalizes...")+'</label>'+
   '<label class="f" for="'+id+'int">Nursing care or interventions'+ta(id+'int',b+'int',d.int,"e.g. Monitor daily weight and intake and output")+'</label></div>';
  h+='<div class="step"><h4>4. Implementation</h4><p class="hint">Write what you actually did, with amounts, routes, times and the teaching given.</p>'+
   '<label class="f" for="'+id+'impdt">Date and time<input type="datetime-local" id="'+id+'impdt" data-bind="'+b+'impdt" value="'+esc(d.impdt)+'"></label>'+
   '<label class="f" for="'+id+'imp">Actions done'+ta(id+'imp',b+'imp',d.imp,"e.g. Gave 1000 ml normal saline over 12 hours at 21 drops per minute")+'</label></div>';
  h+='<div class="step"><h4>5. Evaluation</h4><p class="hint">Record the client\'s responses after the nursing action, then decide whether the goal was met. If not, reassess and change the plan.</p>'+
   '<label class="f" for="'+id+'resp">Client responses after nursing action'+ta(id+'resp',b+'resp',d.resp,"e.g. Client verbalizes decreased thirst")+'</label>'+
   '<div class="item" data-s="'+esc(d.res||"")+'" style="border-top:0;padding-bottom:0"><div class="row"><div class="q">Evaluation finding</div>'+segBtns(b+"res",[["n","Goal met","n"],["p","Partly met","p"],["a","Not met","a"]],d.res)+'</div></div>'+
   '<label class="f" for="'+id+'resnote">Evaluation statement<input type="text" id="'+id+'resnote" data-bind="'+b+'resnote" value="'+esc(d.resnote)+'" placeholder="e.g. Client has progressed and achieved the desired behavior"></label></div>';
  h+='<div class="actions" style="margin:0"><button class="btn danger" type="button" data-rm="'+i+'">Remove this diagnosis</button></div></div></details>';
  return h;
}
function renderCare(){
  var el=document.getElementById("dxlist");if(!el)return;
  el.innerHTML=S.dx.length?S.dx.map(function(_,i){return dxCard(i);}).join(""):'<div class="card"><p class="empty" style="margin:0">No diagnoses yet. Pick one above, start from a sample, or write your own.</p></div>';
  updateProgress();
}
function addDx(name,base){
  var d=base?JSON.parse(JSON.stringify(base)):{name:name,type:dxType(name)};
  if(!d.type)d.type=dxType(d.name||"");
  if(base)d.ex=true;
  S.dx.push(d);save();renderCare();
  var c=document.querySelector('.dx[data-i="'+(S.dx.length-1)+'"]');if(c&&c.scrollIntoView)c.scrollIntoView({block:"start"});
}
function panelCare(){
  var h='<h2>Nursing care plan</h2><p class="lead">Write the plan in the order used in your course sample: assessment, nursing diagnosis, planning, implementation and evaluation. Add one plan for each diagnosis.</p>';
  h+='<div class="explain"><div class="card"><h3>Actual diagnosis</h3><p>The client has the problem now, and you can show it with signs and symptoms.</p><p class="eg">Excess fluid volume related to retention of water and sodium as evidenced by 400 ml urine output and facial edema.</p></div>'+
     '<div class="card"><h3>Potential (risk) diagnosis</h3><p>The client does not have the problem yet but has risk factors for it. It starts with "Risk for".</p><p class="eg">Risk for ineffective renal perfusion related to glomerular inflammation.</p></div></div>';
  h+='<div class="card" id="picker"><h3>Add a nursing diagnosis</h3><div class="grid">'+
   '<label class="f" for="dxq">Search all diagnoses<input type="text" id="dxq" placeholder="e.g. fluid, pain, infection"></label>'+
   '<label class="f" for="dxdom">By domain<select id="dxdom"><option value="">All domains</option>'+DOMLIST.map(function(d,i){return '<option value="'+i+'">'+esc(d[0])+'</option>';}).join("")+'</select></label>'+
   '<label class="f" for="dxcond">By condition<select id="dxcond"><option value="">Choose a condition</option>'+CONDS.map(function(d,i){return '<option value="'+i+'">'+esc(d[0])+'</option>';}).join("")+'</select></label>'+
   '<label class="f" for="dxtype">Type<select id="dxtype"><option value="">All types</option><option value="a">Actual</option><option value="p">Potential (risk)</option><option value="w">Health promotion</option></select></label></div>'+
   '<div class="opts" id="dxres" aria-live="polite"></div>'+
   '<div class="actions"><button class="btn" type="button" data-custom="1">Write my own diagnosis</button></div>'+
   '<h3 style="margin-top:18px">Or start from a sample care plan</h3><p class="hint" style="margin:0">Samples come from your slides and the glomerulonephritis assignment. They are examples to edit, not your patient\'s data.</p>'+
   '<div class="opts">'+Object.keys(SAMPLES).map(function(k){return '<button type="button" class="opt" data-sample="'+k+'"><span class="pill sm t-'+SAMPLES[k].d.type+'">'+TYPE_SHORT[SAMPLES[k].d.type]+'</span>'+esc(SAMPLES[k].label)+'</button>';}).join("")+'</div></div>';
  h+='<datalist id="dxlib">'+ALL.map(function(x){return '<option value="'+esc(x.n)+'">';}).join("")+'</datalist><div id="dxlist"></div>';
  return h;
}
function renderPicker(){
  var res=document.getElementById("dxres");if(!res)return;
  var q=document.getElementById("dxq").value.trim().toLowerCase(),dom=document.getElementById("dxdom").value,cond=document.getElementById("dxcond").value,tf=document.getElementById("dxtype").value;
  var names=[];
  if(q){names=ALL.filter(function(x){return x.n.toLowerCase().indexOf(q)>-1;}).map(function(x){return x.n;});}
  else if(cond!==""){names=CONDS[+cond][1].split("|");}
  else if(dom!==""){names=DOMLIST[+dom][1].split("|");}
  if(tf)names=names.filter(function(n){return dxType(n)===tf;});
  if(!q&&cond===""&&dom===""){CUR=[];res.innerHTML='<span class="hint">Choose a domain or a condition, or type to search.</span>';return;}
  var more=names.length>80;if(more)names=names.slice(0,80);
  CUR=names;
  res.innerHTML=names.length?names.map(function(n,k){var t=dxType(n);return '<button type="button" class="opt" data-add="'+k+'"><span class="pill sm t-'+t+'">'+TYPE_SHORT[t]+'</span>'+esc(n)+(NEWSET[n.toLowerCase()]?' <span class="pill sm t-n">New</span>':'')+'</button>';}).join("")+(more?'<span class="hint">Showing the first 80. Type more to narrow.</span>':""):'<span class="hint">No matching diagnosis. Use "Write my own diagnosis".</span>';
}
function buildObjective(){
  var c=collect(),L=[];
  var vs=VIT.filter(function(f){return S.v[f[0]]!==undefined&&S.v[f[0]]!=="";}).map(function(f){return f[1]+" "+S.v[f[0]];});
  if(vs.length)L.push("Vital signs: "+vs.join(", "));
  ["inspection","palpation","percussion","auscultation"].forEach(function(t){
    c.abn[t].forEach(function(a){L.push(a.note?a.note+" ("+t+", "+a.g.toLowerCase()+")":"Abnormal finding on "+t+": "+a.g.toLowerCase());});
    if(c.chips[t].length)L.push(t.charAt(0).toUpperCase()+t.slice(1)+": "+c.chips[t].join(", ").toLowerCase());
  });
  collectLab().abn.forEach(function(a){L.push(a.label+" "+a.val+" ("+a.flag.toLowerCase()+", "+a.panel+")");});
  return L;
}
function dxReport(L){
  L.push("");L.push("NURSING CARE PLAN");
  if(!S.dx.length){L.push("- No diagnoses written");return;}
  S.dx.forEach(function(d,i){
    L.push((i+1)+". ["+TYPE_NAME[d.type||"a"]+"] "+(dxStatement(d)||"(no diagnosis)"));
    [["Subjective data",d.sub],["Objective data",d.obj],["Goal",d.goal],["Outcome criteria",d.out],["Nursing interventions",d.int],["Implementation",d.imp],["Client responses after nursing action",d.resp]].forEach(function(p){
      var x=ln(p[1]);if(x.length)L.push("   "+p[0]+": "+x.join("; "));});
    if(d.impdt)L.push("   Implemented on: "+d.impdt.replace("T"," "));
    if(d.res||d.resnote)L.push("   Evaluation: "+(RES_NAME[d.res]||"")+(d.res&&d.resnote?" - ":"")+(d.resnote||""));
  });
}
function dxSummaryHtml(){
  var h='<div class="card"><h3>Nursing diagnoses</h3>';
  if(!S.dx.length)return h+'<p class="empty">No diagnoses written yet. Open the Care plan tab to add one.</p></div>';
  h+='<ul class="find">'+S.dx.map(function(d){return '<li><span class="pill sm t-'+(d.type||"a")+'">'+TYPE_SHORT[d.type||"a"]+'</span> '+esc(dxStatement(d)||"(no diagnosis)")+(d.res?' <span class="hint">('+RES_NAME[d.res].toLowerCase()+')</span>':'')+'</li>';}).join("")+'</ul></div>';
  return h;
}

function dxHint(name){
  var k=String(name||"").toLowerCase().trim(),h="";if(!k)return "";
  for(var o in RENAME){if(o.toLowerCase()===k){h+="Newer NANDA-I label: <b>"+esc(RENAME[o])+"</b> (check your course book). ";break;}}
  if(RETIREDSET[k])h+="Retired in NANDA-I 2024-2026. Older courses still use it.";
  return h;
}
