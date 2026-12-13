"use strict";
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">' +
  icons[name].map(([tag,attrs]) => '<'+tag+' '+Object.entries(attrs).map(([a,b])=>a+'="'+b+'"').join(' ')+'/>').join('')+'</svg>';
const ext = 'target="_blank" rel="noopener noreferrer"';
const link = (text,url) => '<a class="more" href="'+url+'" '+ext+'>'+text+icon("ArrowUpRight")+'</a>';
const costs = ["","低","中","中高","高"];
const levels = ["","入门","较易","中等","较难","专业"];
const limits = ["","较低","有限","中等","高","很高"];
const groupIcons = ["BookOpenText","Film","BriefcaseBusiness","Building2"];
const filterNames = ["低成本","个人可做","AI 可辅助","适合新手","高天花板"];
const labels = ["Coins","User","Sparkles","Sprout","TrendingUp"];
const overlay = $("#overlay");
const panel = $("#panel");
let selected = -1, region = "全部", page = 1, mode = "", origin = null, previousQuery = "";
const filters = new Set();
const key = "story-atlas-bookmarks-v1";
let bookmarks = new Set(), persistent = true;
try {
  const savedNames = JSON.parse(localStorage.getItem(key) || "[]");
  bookmarks = new Set(methods.filter(x=>savedNames.includes(x.name)).map(x=>x.id));
} catch {persistent=false;}
function saveButton(id){
  const on=bookmarks.has(id);
  const name=(on?"取消收藏":"收藏")+methods[id].name;
  return '<button class="save" title="'+name+'" aria-label="'+name+'" aria-pressed="'+on+'" data-save="'+id+'">'+icon("Bookmark")+'</button>';
}
function updateBookmarks(){
  $("#saved").classList.toggle("marked",bookmarks.size>0);
  all("[data-save]").forEach(el=>{
    const id = Number(el.dataset.save);
    const on=bookmarks.has(id);
    el.setAttribute("aria-pressed",on);
    el.title=(on?"取消收藏":"收藏")+methods[id].name;
    el.setAttribute("aria-label",el.title);
  });
}
function show(kind,title,html){
  if(!overlay.open) {
    origin=document.activeElement;
    previousQuery="";
  }
  mode=kind;
  panel.innerHTML='<h2 id="dialog-title">'+title+'</h2>'+html;
  if(!overlay.open) overlay.showModal();
  panel.scrollTop=0;
  $(".close").focus({preventScroll:true});
}
function badge(x){
  return '<span class="badge g'+x.group+'">'+icon(groupIcons[x.group])+'</span>';
}
function rating(value,desc){
  return '<span class="rating" aria-label="'+desc+'，'+value+' 级"><b>'+desc+'</b><span>'+[1,2,3,4,5].map(n=>'<i class="'+(n<=value?"on":"")+'"></i>').join("")+'</span></span>';
}
function row(x) {
  return '<div class="row"><button class="item" data-open="'+x.id+'">'+
    '<span class="name">'+badge(x)+'<span><strong>'+x.name+'</strong><small>'+categories[x.group]+'</small></span></span>'+
    '<span class="model">'+x.model+'</span><span class="cost">'+costs[x.cost]+'</span>'+
    rating(x.difficulty,levels[x.difficulty])+rating(x.ceiling,limits[x.ceiling])+icon("ChevronRight")+'</button>'+saveButton(x.id)+'</div>';
}
function render(){
  all("[data-category]").forEach(b=>b.setAttribute("aria-pressed",Number(b.dataset.category)===selected));
  all("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",filters.has(Number(b.dataset.filter))));
  $("#reset").disabled=selected===-1&&!filters.size&&$("#sort").value==="default";
  const results = methods.filter(x=>(selected===-1||x.group===selected)&&[...filters].every(f=>x.flags[f]));
  const sort=$("#sort").value;
  if(sort==="default" && selected===-1) {
    const priority=[0,12,22,18,6,13,33,5];
    const weight=x=>priority.includes(x.id)?priority.indexOf(x.id):x.id+100;
    results.sort((a,b)=>weight(a)-weight(b));
  } else if(sort!=="default") results.sort((a,b)=>(a[sort]-b[sort])*(sort==="ceiling"?-1:1));
  const pages=Math.ceil(results.length/8);
  $("#amount").textContent=results.length+" 种";
  $("#results").innerHTML=results.slice((page-1)*8,page*8).map(row).join("")||'<div class="empty">没有同时满足这些条件的方式。<button class="more" data-act="reset">清空筛选</button></div>';
  $("#pagination").innerHTML=pages<2?"":Array.from({length:pages},(_,i)=>'<button aria-label="第 '+(i+1)+' 页" data-page="'+(i+1)+'" '+(page===i+1?'aria-current="page"':'')+'>'+(i+1)+'</button>').join("");
}
function detail(id){
  const x=methods[id], source=platforms.find(a=>a[0]===x.source);
  const from=mode;
  if(from==="search")previousQuery=$("#q").value;
  const back=from==="search"||from==="saved"?'<button class="more" data-act="'+from+'">'+icon("ChevronLeft")+'返回'+(from==="search"?"搜索":"收藏")+'</button>':"";
  const explanation = [
    ["收入模式",x.model],["启动成本",costs[x.cost]+" · "+x.expense],
    ["难度",rating(x.difficulty,levels[x.difficulty])],["天花板",rating(x.ceiling,limits[x.ceiling])]
  ];
  show("detail",x.name,'<div class="sub">'+categories[x.group]+saveButton(id)+'</div><p>'+x.play+'</p>'+
    '<dl>'+explanation.map(([name,value])=>'<div><dt>'+name+'</dt><dd>'+value+'</dd></div>').join("")+'</dl>'+
    '<h3>适合人群</h3><p>'+x.people+'</p><h3>主要风险</h3><p>'+x.risk+'</p>'+
    '<h3>相关入口 · '+source[2]+'</h3>'+link(source[0],source[5])+'<p class="note">入口供查询规则或寻找合作，任务以平台实际开放为准。成本与天花板为相对评估。</p>'+back);
}
function showChain(focus){
  show("chain","产业链全景",'<div class="flow">'+stages.map(([ico,name,sub,text],i)=>'<article class="'+(Number(focus)===i?'highlight':'')+'"><h3>'+icon(ico)+(i+1)+'．'+name+'</h3><p>'+text+'</p></article>').join("")+'</div>');
  if($(".highlight")) panel.scrollTop=$(".highlight").offsetTop-84;
}
function showRoute(id){
  const [name,topic,tag,steps,metric,method]=paths[id];
  show("route",name,'<div class="art art'+id+'"></div><h3>'+topic+'</h3><ol>'+steps.map(step=>'<li>'+step+'</li>').join("")+'</ol><h3>复盘指标</h3><p>'+metric+'</p><button class="more" data-open="'+method+'">了解'+methods[method].name+icon("ChevronRight")+'</button><a class="more" href="lab.html#cost">估算试单成本 →</a>');
}
function showScale(){
  show("scale","评估标准",'<p>评级是编辑根据资源需求做的相对判断，适用于比较不同工作方式。个人收益还受授权条件、内容质量和流量影响。</p><h3>启动成本</h3><p>低指已有手机或电脑即可试做。中指另需软件、素材或小型设备。中高指持续的模型消耗、制作或协作支出。高指需要版权、团队或投放预算。均未折算个人工时。</p><h3>难度与天花板</h3><p>难度从入门到专业共五级，综合技术、合规和协作要求。天花板按可复制性、客户规模和版权复用空间分五级，高天花板指四级及以上。高评级也可能伴随更大亏损。</p><h3>收入怎么算</h3><p>CPA 按有效行动数乘单价。CPS 按符合条件的销售净额乘分成比例。广告分成按可分配广告收入计算，CPM 则以每千次有效展示计价。服务费按合同验收，发行分成还要核对回款顺序。</p><h3>其他条件</h3><p>个人可做指核心工作可独立交付。AI 可辅助指可用于改写、分镜、制作或分析。适合新手指有小规模验证路径。综合排序优先展示不同类别的代表方式。</p>');
}
function displayPlatform(p){
  const [name,zone,kind,model,blurb,url]=p;
  return '<a class="platform" href="'+url+'" '+ext+'><span class="meta"><span class="'+(kind==="第三方"?"third":"official")+'">'+kind+'</span>'+zone+' · '+model+'</span><h3>'+name+icon("ArrowUpRight")+'</h3><p>'+blurb+'</p></a>';
}
function renderPlatforms(){
  all("[data-zone]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.zone===region));
  $("#platform-list").innerHTML=platforms.filter(p=>region==="全部"||region===p[1]).map(displayPlatform).join("");
}
function renderRanking(){
  show("rank","GitHub 检索前 20 项",'<p class="note">2026.12.13 · 漫剧 in:name,description archived:false fork:false · 1,772 条结果，按 Star 降序。星标只表示关注度，包含关键词误匹配。'+link("查看动态原榜",searchUrl)+'</p>'+ranking.map(([name,count,usage],i)=>'<a class="rank" href="https://github.com/'+name+'" '+ext+'><span>'+(i+1)+'</span><div>'+name+'<small>'+usage+'</small></div><b>★ '+count.toLocaleString("en-US")+'</b></a>').join(""));
}
function choice(label,info,attr){
  return '<button class="choice" '+attr+'><span>'+label+'<small>'+info+'</small></span>'+icon("ChevronRight")+'</button>';
}
function showSaved(){
  show("saved","我的收藏",'<p class="note">'+(persistent?"收藏保存在当前浏览器。":"浏览器未提供持久存储，收藏仅本页有效。")+'</p>'+([...bookmarks].map(id=>choice(methods[id].name,methods[id].model,'data-open="'+id+'"')).join("")||'<div class="empty">还没有收藏的变现方式。<a class="more" href="#methods">浏览变现方式</a></div>'));
}
function search(){
  show("search","搜索全站",'<input type="search" id="q" autocomplete="off" aria-label="输入关键词" placeholder="搜索玩法、平台、工具或合规要求"><div id="hits" aria-live="polite"></div>');
  const q=$("#q");
  function update(){
    const value=q.value.trim().toLowerCase().replace(/\s+/g,"");
    const has=(...args)=>args.join("").toLowerCase().replace(/\s+/g,"").includes(value);
    const hits=[
      ...methods.filter(x=>has(x.name,x.model,x.play,x.people,x.risk,categories[x.group])).map(x=>choice(x.name,x.model,'data-open="'+x.id+'"')),
      ...platforms.filter(p=>has(...p.slice(0,5))).map(displayPlatform),
      ...tools.filter(t=>has(...t)).map(toolCard),
      ...projects.filter(t=>has(t.name,t.role,t.mode)&&!tools.some(x=>x[1].toLowerCase()===t.id.toLowerCase())).map(t=>'<a class="choice" href="lab.html#p-'+t.id+'"><span>'+t.id+'<small>'+t.role+'</small></span>→</a>'),
      ...["分镜工作台","试单成本","工作流对比"].flatMap((title,i)=>has(title)?['<a class="choice" href="lab.html'+["","#cost","#catalog"][i]+'">'+title+' →</a>']:[]),
      ...rules.flatMap(([n,p],i)=>has(n,p)?[choice(n,"风险与合规",'data-rule="'+i+'"')]:[]),
      ...paths.flatMap(([n,t,k,steps],i)=>has(n,t,k,steps)?[choice(n,"入门路径",'data-route="'+i+'"')]:[]),
      ...stages.flatMap(([ico,n,s,t],i)=>has(n,s,t)?[choice(n,"产业链",'data-stage="'+i+'"')]:[])
    ];
    $("#hits").innerHTML=value?hits.join("")||'<p class="empty">没有匹配结果，试试“短剧”或“分成”。</p>':'<p class="note">常用搜索</p>'+["小说推文","AI 漫剧","短剧推广","CPS"].map(s=>'<button class="suggest" data-query="'+s+'">'+s+'</button>').join("");
  }
  q.value=previousQuery;
  q.addEventListener("input",update);
  update();q.focus();
}
function toolCard([rank,name,type,desc]){
  const repo=typeof rank==="string"?rank:ranking[rank-1][0];
  return '<a class="tool" href="https://github.com/'+repo+'" '+ext+'><span>'+icon("Github")+type+'</span><h3>'+name+icon("ArrowUpRight")+'</h3><p>'+desc+'</p></a>';
}
all("[data-icon]").forEach(el=>el.innerHTML=icon(el.dataset.icon));
$("#total").textContent=methods.length;
$("#stages").innerHTML=stages.map(([ico,title,sub],i)=>'<li><button data-stage="'+i+'">'+icon(ico)+'<strong>'+title+'</strong><small>'+sub+'</small></button>'+icon("ChevronRight")+'</li>').join("");
$("#categories").innerHTML=["全部",...categories].map((s,i)=>'<button data-category="'+(i-1)+'">'+s+'</button>').join("");
$("#filters").innerHTML=filterNames.map((s,i)=>'<button data-filter="'+i+'">'+icon(labels[i])+s+'</button>').join("");
$("#regions").innerHTML=["全部","国内","海外"].map(s=>'<button data-zone="'+s+'">'+s+'</button>').join("");
$("#route-list").innerHTML=paths.map(([name,sub],i)=>'<button class="path" data-route="'+i+'"><span class="art art'+i+'"></span><span class="path-text"><strong>'+name+'</strong><small>'+sub+'</small>'+icon("ChevronRight")+'</span></button>').join("");
$("#rules").innerHTML=rules.map(([title,desc,source,url],i)=>'<details id="rule'+i+'"><summary><span>0'+(i+1)+'</span>'+title+icon("Plus")+'</summary><p>'+desc+'</p>'+(source?link(source,url):"")+'</details>').join("");
$("#tool-list").innerHTML=tools.map(toolCard).join("");
const actions={
  reset(){selected=-1;filters.clear();$("#sort").value="default";page=1;render();},
  close(){overlay.close();},chain:()=>showChain(),scale:showScale,search,saved:showSaved,ranking:renderRanking
};
const menu = $("#menu");
function menuState(on){
  menu.classList.toggle("open",on);
  $("#burger").setAttribute("aria-expanded",on);
  $("#burger").innerHTML=icon(on?"X":"Menu");
}
document.addEventListener("click",e=>{
  const el=e.target.closest("button,a");
  if(el?.id==="burger")return menuState(!menu.classList.contains("open"));
  if(menu.classList.contains("open"))menuState(false);
  if(e.target===overlay)return overlay.close();
  if(!el)return;
  if(el.getAttribute("href")?.startsWith("#")&&overlay.open)overlay.close();
  const d=el.dataset;
  if(d.act)return actions[d.act]();
  if("save" in d){
    const id=Number(d.save);
    if(bookmarks.has(id))bookmarks.delete(id);else bookmarks.add(id);
    try{localStorage.setItem(key,JSON.stringify([...bookmarks].map(n=>methods[n].name)));}catch{persistent=false;}
    updateBookmarks();
  }
  if("open" in d)detail(Number(d.open));
  if("stage" in d)showChain(d.stage);
  if("route" in d)showRoute(d.route);
  if("category" in d){selected=Number(d.category);page=1;render();}
  if("filter" in d){const f=Number(d.filter);if(filters.has(f))filters.delete(f);else filters.add(f);page=1;render();}
  if("zone" in d){region=d.zone;renderPlatforms();}
  if("page" in d){page=Number(d.page);render();$("#methods").scrollIntoView();$("#results button").focus({preventScroll:true});}
  if("query" in d){$("#q").value=d.query;$("#q").dispatchEvent(new Event("input"));$("#q").focus();}
  if("rule" in d){overlay.close();const rule=$("#rule"+d.rule);rule.open=true;rule.scrollIntoView();}
});
$("#sort").onchange=()=>{page=1;render();};
overlay.onclose=()=>{mode="";origin?.focus({preventScroll:true});};
document.addEventListener("keydown",e=>{
  if(e.key!=="Escape")return;
  if(overlay.open){e.preventDefault();overlay.close();}
  menuState(false);
});
function expanded(){return all("details").every(el=>el.open);}
all("details").forEach(el=>el.ontoggle=()=>{$("#expand").innerHTML=expanded()?"全部收起"+icon("ChevronUp"):"全部展开"+icon("ChevronDown");});
$("#expand").onclick=()=>{const next=!expanded();all("details").forEach(el=>el.open=next);};
const anchors=all('nav a[href^="#"]');
function track(){
  const current=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3?anchors.at(-1):
    anchors.filter(a=>$(a.hash).getBoundingClientRect().top<130).at(-1);
  anchors.forEach(a=>{if(a===current)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});
}
window.addEventListener("scroll",track,{passive:true});
render();renderPlatforms();updateBookmarks();track();
