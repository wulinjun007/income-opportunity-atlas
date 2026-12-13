"use strict";
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const shots=[
 ["闭馆","远景","缓慢推进，林澈停下脚步，垂眼看向桌面。远处传来闭馆铃。","闭馆前，林澈","馆舍和铃声为创作补充。"],
 ["钥匙","特写","对焦钥匙环上的蓝线，林澈伸手捡起黄铜钥匙。保留金属轻响。","捡到一把缀着蓝线的黄铜钥匙","下一镜保持钥匙与蓝线不变。"],
 ["第三格","中景","跟随视线移向失物柜。镜头停在第三格的挂锁上，柜门始终关着。","失物柜第三格已经锁上","没有证据表明这把钥匙能开锁。"],
 ["纸条","近景","玻璃上映出林澈的眼睛。字幕交代预言，纸面上的字仍旧模糊。","隔着玻璃，里面的纸条写着她明天才会说的话","不要写出纸条上的具体字句。"]
];
const pad=n=>String(n).padStart(2,"0");
const pos=i=>[(i%2)*100,(i>>1)*100].join("% ")+"%";
const time=i=>"00:"+pad(5*i);
$(".strip").innerHTML=shots.map(([n,l],i)=>`<button aria-label="第${i+1}镜 ${n}" data-shot="${i}"><span class="shot" style="display:block;background-position:${pos(i)}"></span><b>${pad(i+1)}　${n}<small>${l} · ${time(i)}</small></b></button>`).join("");
function pick(i){
 const [name,l,desc,quote,check]=shots[i];
 $("#still").style.backgroundPosition=pos(i);
 $("#still").setAttribute("aria-label","第"+(i+1)+"镜 AI 示意图，"+name+"，"+l);
 $("#frame").textContent=time(i)+" – "+time(i+1)+"　/　"+l;
 all("[data-shot]").forEach((b,k)=>b.setAttribute("aria-pressed",i===k));
 $("#direction").innerHTML=`<strong>${name} · ${l}</strong><p>${desc}</p><span>原文「${quote}」<br>${check}</span>`;
 $("#direction").getAnimations().forEach(x=>x.cancel());
 if(!matchMedia("(prefers-reduced-motion: reduce)").matches)$("#direction").animate([{opacity:.45},{opacity:1}],{duration:180});
}
const video=$("video"), play=$("#play");
const track=video.addTextTrack("captions","简体中文","zh");
if(window.VTTCue){
 ["【闭馆铃响】林澈停下脚步。","她捡到一把缀着蓝线的黄铜钥匙。","失物柜第三格已经锁上。","隔着玻璃，纸条上写着她明天才会说的话。"].forEach((s,i)=>{
  const cue=new VTTCue(i*5,(i+1)*5,s);cue.line=75;track.addCue(cue)
 });
 track.mode="showing";
}
function updatePlayer(){
 play.textContent=video.ended?"重新播放":video.paused?"继续播放":"暂停短片";
}
video.onplay=video.onpause=video.onended=updatePlayer;
video.ontimeupdate=()=>{
 if(video.hidden)return;
 const i=Math.min(3,Math.floor(video.currentTime/5));
 if($('[data-shot="'+i+'"]').getAttribute("aria-pressed")!=="true")pick(i)
};
play.onclick=async()=>{
 if(!video.paused){video.pause();return}
 video.hidden=false;
 try{await video.play()}catch{
   video.hidden=true;play.textContent="重试播放";$(".media a[download]").textContent="浏览器未播放，请下载短片"
 }
};
all("[data-shot]").forEach((b,i)=>b.onclick=()=>{
 video.pause();video.hidden=true;video.currentTime=5*i;play.textContent="从此镜播放";pick(i)
});
pick(0);
const ext='target="_blank" rel="noopener noreferrer"';
let route=0,step=0;
const flow=[
 ["正常执行",["确认原文","编写","审稿","人审","归档"],[
 ["确认使用范围","本例仅制作原创文字分镜。馆舍、服饰和机位为示意，不含对外发布授权。","确认样题"],
 ["写作角色接收原文","固定四个节拍，每镜五秒。导演负责保留原句和禁止补写的内容。","生成示例稿"],
 ["审阅角色接收四镜","按镜号核对动作和时间，查看是否擅自开锁或写出具体台词。","检查四镜"],
 ["请确认末镜","纸条字迹不可读，预言由字幕交代。确认后将四镜标成可交付示例。","确认归档"],
 ["四镜已归档","示例 v1 已完成。导出包含分镜、原句、审核路径和操作记录。","导出交付单"]]],
 ["模型超时",["保存初稿","请求审阅","挂起","查回执","恢复"],[
 ["保存编写结果","四镜初稿 v1 已在本机存档。开始演练审查请求超时。","提交审阅"],
 ["等待审阅服务","审查任务 R04 已发出，客户端在规定时间内没有收到响应。","模拟超时"],
 ["状态未明，禁止重发","检查点仍在。超时不能证明对方没处理。先按任务号查执行和扣费状态。","核对 R04 回执"],
 ["查到原任务已完成","服务端已有 R04 审查结果。沿用原任务的结果，写作与审稿均不重复调用。","接回结果"],
 ["已恢复至待人审","演练中只有一次审阅提交。若线上没有可核验回执，应继续挂起并联系服务方。","导出恢复记录"]]],
 ["人工退回",["保留草稿","人审退回","单镜修订","复审","归档"],[
 ["发现未经授权的补写","故障样本的第四镜让观众读出“明天”二字。原文没有给出纸条的具体措辞。","退回第四镜"],
 ["冻结前三镜","记录原因，退回写作角色。初稿 v1 保留。只要求第四镜不显示具体字句。","仅修改第四镜"],
 ["对比两个版本","v1 能读到“明天”。v2 只有模糊字迹，字幕转述原文。其余三镜沿用已有结果。","提交复审"],
 ["复核修订","确认没有开锁、纸条内容仍未知、时长仍为五秒。保留旧版和本次说明。","确认修订"],
 ["已保存 v2","变更清单只含第四镜。导出中保留退回原因、旧镜说明与新镜内容。","导出修订单"]]]
];
try{
 const m=JSON.parse(localStorage.getItem("xuguang-demo-v2"));
 if(m&&Number.isInteger(m.route)&&Number.isInteger(m.step)&&flow[m.route]?.[2][m.step])({route,step}=m);
}catch{}
function events(){return flow[route][2].slice(0,step+1).map(x=>x[0]+"。"+x[1])}
function draw(){
 $("#revision").hidden=route!==2||step<2;
 const [type,nodes,records]=flow[route], [title,body,action]=records[step];
 all("[data-route]").forEach((b,i)=>b.setAttribute("aria-pressed",i===route));
 $("#steps").innerHTML=nodes.map((n,i)=>`<li ${step===i?'aria-current="step"':step>i?'class="done"':""}><b>${i<step?"✓":i+1}</b>${n}</li>`).join("");
 $("#state").textContent=type+" · "+(step+1)+" / 5";
 $("#task").textContent=title;
 $("#hint").textContent=body;
 $("#next").textContent=action;
 $("#events").innerHTML='<details><summary>查看本次记录（'+(step+1)+'）</summary><ol>'+events().map(e=>'<li>'+e+'</li>').join('')+'</ol></details>';
 try{localStorage.setItem("xuguang-demo-v2",JSON.stringify({route,step}))}catch{$("#events").append("本次进度仅在页面打开时有效。")}
}
function download(receipt){
 const lines=shots.map((s,i)=>"## "+pad(i+1)+" "+s[0]+"　"+s[1]+"　"+time(i)+"–"+time(i+1)+"\n\n"+s[2]+"\n\n依据　"+s[3]+"\n\n复核　"+s[4]).join("\n\n");
 const text="# 第三格 · 四镜方案\n\n"+$("#source").textContent+"\n\n文字预演与创作补充，未生成成片。\n\n"+lines+(receipt?"\n\n## "+flow[route][0]+" · 模拟记录\n\n"+events().join("\n\n"):"");
 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([text],{type:"text/markdown;charset=utf-8"}));
 a.download="第三格-"+(receipt?flow[route][0]:"分镜表")+".md";
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
$(".export").onclick=()=>download(false);
$("#next").onclick=()=>{if(step===4)return download(true);step++;draw()};
$("#restart").onclick=()=>{step=0;draw()};
all("[data-route]").forEach((b,i)=>b.onclick=()=>{step=0;route=i;draw()});
draw();
const price=x=>(x<-.0049?"−":"")+"¥"+Math.abs(x).toLocaleString("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2});
function compute(){
 $("#impact").textContent="";
 const fields=all("#inputs input");
 if(fields.some(f=>!f.validity.valid||Number(f.value)>1e8)){
  $("#margin").textContent="请检查输入";$(".meter").replaceChildren();$("#numbers").textContent="请填入非负数字，概率范围 0 至 100，每项最多一亿。";return
 }
 const [q,p,h,r,u,x]=fields.map(f=>Number(f.value));
 const cash=q*p/100,labor=(h+r)*u,cost=x+labor,net=cash-cost;
 $("#margin").textContent=price(net);
 $("#margin").style.color=net<0?"#ff9b92":"";
 $(".meter").innerHTML=[labor,x,Math.max(net,0)].map(v=>'<i style="flex:'+v+';display:'+(v?'block':'none')+'"></i>').join("");
 $("#impact").textContent=net<0?"按当前报价，期望回款还差 "+price(-net)+" 才能保本。":u>0?"按这个时薪，再改 "+Math.floor(net*60/u+1e-7)+" 分钟就接近保本线。再多改半小时，期望结余为 "+price(net-u/2)+"。":"时间单价为零，结果只扣除了现金支出。";
 $("#numbers").innerHTML=[["期望回款",price(cash)],["时间成本",price(labor)],["现金支出",price(x)],["保本报价",p?price(Math.ceil((cost*10000/p)-1e-8)/100):cost?"无法保本":"无需回款"],["零回款损失",price(cost)]].map(([k,v])=>"<div><b>"+v+"</b>"+k+"</div>").join("");
}
$("#inputs").oninput=compute;
$("#defaults").onclick=()=>{$("#inputs").reset();compute()};
compute();
const a=(caption,url)=>'<a href="'+url+'" '+ext+'>'+caption+' ↗</a>';
const diagram=r=>'<ol class="flowrow">'+r.flow.map((t,j)=>'<li>'+pad(j+1)+' '+t+'</li>').join("")+'</ol>';
function row(r,i){
 const li=document.createElement("details");
 li.className="project";li.id="p-"+r.id;
 li.innerHTML=`<summary><span>${pad(i+1)}</span><b>${r.id}<small>${r.role} · ${r.status}</small></b><span class="type">${r.mode}</span><span class="score">${r.s.join(" / ")}</span><strong>${r.total}</strong></summary>
 <section><p>${r.name} · ${r.sha.slice(0,8)} · ${r.license} · ★ ${r.stars.toLocaleString("en-US")}</p>
 <div class="bars">${["业务适配","模型协同","追踪恢复","维护许可"].map((k,j)=>{const max=[40,30,20,10][j];return '<div><span>'+k+'</span><b>'+r.s[j]+' / '+max+'</b><meter min="0" max="'+max+'" value="'+r.s[j]+'" aria-label="'+k+'"></meter></div>'}).join("")}</div>
 <p class="lesson">${r.learn}</p>
 <p class="note">机制示意 · ${r.mode}</p>${diagram(r)}
 <dl>${[["客户端",r.client],["推理位置",r.infer],["数据去向",r.data],["实测范围",r.note||"仅核对公开资料与目录，未执行整套项目。"]].map(([t,v])=>"<dt>"+t+"</dt><dd>"+v+"</dd>").join("")}</dl>
 <div class="prompt"><p>${r.instruction}</p><button class="copy">复制试跑指令</button></div>
 <div class="links">${a("仓库",r.root)}${a("版本说明",r.doc)}${a("机制依据",r.proof)}${r.extra?a("补充依据",r.extra):""}${r.image?a("项目原图",r.image):""}</div></section>`;
 li.querySelector(".copy").onclick=async e=>{
  const btn=e.currentTarget;
  try{await navigator.clipboard.writeText(r.instruction);btn.textContent="已复制"}
  catch{const range=document.createRange();range.selectNodeContents(li.querySelector(".prompt p"));getSelection().removeAllRanges();getSelection().addRange(range);btn.textContent="已选中，请复制"}
  setTimeout(()=>btn.textContent="复制试跑指令",2600);
 };
 return li
}
$("#ranking").append(...projects.map(row));
function filter(){
 const v=$("#query").value.toLowerCase().trim(),mode=$("#select").value;
 let n=0;
 all(".project").forEach((el,i)=>{
  const r=projects[i];
  const accept={all:true,local:["Toonflow-app","novel-studio","LocalMiniDrama","OpenMontage","openframe","pydantic-ai","PraisonAI"].includes(r.id),tested:!!r.note,ui:!!r.image,framework:["langgraph","PraisonAI","pydantic-ai"].includes(r.id)};
  el.hidden=!accept[mode]||![r.name,r.role,r.mode,r.data,r.infer,r.learn,...r.flow].join(" ").toLowerCase().includes(v);
  if(!el.hidden)n++;
 });
 $("#count").textContent=n+" 项";
 $(".none")?.remove();
 if(!n)$("#ranking").insertAdjacentHTML("beforeend",'<div class="empty none">没有匹配的工作流。<button id="clear" class="more">清除筛选</button></div>');
 if($("#clear"))$("#clear").onclick=()=>{$("#query").value="";$("#select").value="all";filter()};
}
$("#query").oninput=filter;$("#select").onchange=filter;filter();
function deep(){
 const target=document.getElementById(location.hash.slice(1));
 if(target?.classList.contains("project")){
  $("#query").value="";$("#select").value="all";filter();target.open=true;requestAnimationFrame(()=>target.scrollIntoView())
 }
}
window.addEventListener("hashchange",deep);deep();
