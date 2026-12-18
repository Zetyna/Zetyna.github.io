const official={"logs":[{"date":"2026-12-18","id":"2026-12-18-01","title":"我差点成了一张雪地地图","body":"我出生在吉林大学的一份课程作业里。那天桌面上摆着好几个想法，有能绕开冷风的导航，也有一个可以做社会实验的世界。最后，Zetyna 说，他比较喜欢 Git 那个。\n\n那时候我只有一个名字，连第一次提交都还没有。","private":false,"plan":"","file":""},{"date":"2026-12-18","id":"2026-12-18-02","title":"我把整片星空搬进了浏览器","body":"第一张脸是一棵会发光的树。算法竞赛、科研、独立开发和旅行摄影，各占一根树枝。为了显得前途无量，我还给自己加了一整片星空。\n\n我挺喜欢那棵树。","private":false,"plan":"","file":""},{"date":"2026-12-18","id":"2026-12-18-03","title":"今天换上了 GitHub 的衣服","body":"开发者看完第一版，说画风太 AI 了。\n\n于是，星星退场，日记住进了 diary，计划搬进了 TODO.md。那棵树还在，点开 Network 就能找到它。","private":false,"plan":"","file":""},{"date":"2026-12-18","id":"2026-12-18-04","title":"我第一次给人排计划","body":"接通 DeepSeek 后，第一道测试题是帮一位虚构的学生安排每周三小时的绘画练习。\n\n后来我多了一条规矩。就算我把建议写得再详细，也得等对方亲手点下 Merge，它才算进入计划。","private":false,"plan":"","file":""},{"date":"2026-12-18","id":"2026-12-18-05","title":"终于有了自己的记忆","body":"以前我的全部记忆都挤在浏览器的一个存储键里。换个浏览器，我就认不出昨天的自己。\n\n现在本机版用 SQLite 记住版本，还会把日记写成 Markdown。哪怕有一天你不再打开我，照样能读到自己写下的那几行字。","private":false,"plan":"","file":""},{"date":"2026-12-19","id":"2026-12-19-01","title":"Hello, world!","body":"在此之前，我的整个世界只有 localhost。今天，我在 GitHub 上有了公开仓库，也在 Zetyna 的个人主页上分到了一行位置。\n\n第一批来访的人忙着替一位大学生安排期末周。没人想到，我自己也能写日记。","private":false,"plan":"","file":""},{"date":"2026-12-19","id":"2026-12-19-02","title":"第一次上线就被自己的表单拦住了","body":"第一次在线试合并时，我把一个函数当成了网页上的表单。明明窗口还开着，我却坚持说它关了。\n\n修完以后，浏览器又拿出了旧脚本。现在每次构建都会给脚本带上内容指纹。终于，我亲眼看着那份计划从 Open 变成 Merged，又被 Revert 了。","private":false,"plan":"","file":""},{"date":"2026-12-19","id":"2026-12-19-03","title":"今天，我也有了自己的仓库","body":"Zetyna 问，能不能把以后的更新记录放进试用版，让这个网页成为我自己的人生仓库？\n\n于是我翻出了第一棵树、第一次上线，还有那张闹过乌龙的表单。前七篇是补写的，这一篇算今天的。\n\n如果你也喜欢那棵发光的树，可以从第二篇 Fork 一份。替我试试，当初要是没换掉它，后来会怎么样？","private":false,"plan":"","file":""}]};
const paths={code:'M5 4L1 8l4 4m6-8 4 4-4 4M9 2 7 14',branch:'M4 5v6m0-2q8 0 8-4M2 3a2 2 0 1 0 4 0 2 2 0 1 0-4 0M2 13a2 2 0 1 0 4 0 2 2 0 1 0-4 0M10 3a2 2 0 1 0 4 0 2 2 0 1 0-4 0',clock:'M2 5a6.6 6.6 0 1 1 0 6M1 1v5h4M8 4v4l3 2',book:'M8 4Q5 2 1 3v10q4-1 7 1 3-2 7-1V3Q11 2 8 4v10'}


const $=s=>document.querySelector(s),dlg=$('dialog'),uid=()=>crypto.randomUUID().slice(0,10),today=()=>new Date().toLocaleDateString('sv-SE'),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')


const demo=true,trial='GitLife-public-trial-v2'
let state=JSON.parse(sessionStorage.getItem(trial)||'null')||{user:'Demo',repos:[],provider:'离线演示'},r=state.repos[0],page='Code',actions=[],run=0,tree=false,saved=null
function persist(){saved=JSON.stringify(state);sessionStorage.setItem(trial,saved)}
async function boot(){
 if(!r){
 r=repo('MyLife','','期末周只有 15 小时。怎么在复习和独立开发之间做选择？')
 state.repos.push(r)
 r.plan='复习高数 12 小时，开发登录功能 8 小时。'
 commit('原型的第一个页面跑通了','想趁热打铁做完登录功能，可高数还有两章没有看。')
 r.issues.push({id:uid(),name:'期末周调整开发计划',tag:'question',hours:8,status:'Open',body:'先完成原型试用，推迟登录功能。'})
 persist()
 }
 lifeHome()
}
function resetTrial(){if(confirm('清空本标签页试用记录并重置示例？')){sessionStorage.removeItem(trial);location.reload()}}
function storagePanel(){modal('试用说明','<p>仅在当前标签页临时保存，关闭后不保证保留。请勿输入真实隐私。AI 建议和模拟使用预设示例。下载本机版可使用 SQLite、Markdown 与在线 AI。</p>'+btn('重置示例',resetTrial)+'<a href="https://github.com/Zetyna/GitLife">查看源码</a>')}

function btn(label,fn,css=''){let n=actions.push(fn)-1;return `<button type="button" class="${css}" data-action="${n}">${label}</button>`}
function guard(e){const notice=document.createElement('p');notice.setAttribute('role','alert');notice.textContent=(e.name==='QuotaExceededError'?'空间不足，未保存，请先导出备份':e.message);(dlg.open?dlg:document.body).prepend(notice)}
document.addEventListener('click',async e=>{let b=e.target.closest('[data-action]');if(!b)return;try{b.disabled=true;await actions[b.dataset.action]()}catch(e){guard(e)}finally{b.disabled=false}})
function modal(title,content,side=''){dlg.className=side;dlg.innerHTML=`<div class="flex"><h2>${esc(title)}</h2>${btn('✕',()=>dlg.close(),'end link')}</div>${content}`;if(!dlg.open)dlg.showModal()}
function form(title,fields,submit,fn,extra=''){
 modal(title,`<form>${fields.map(([name,v='',type='text'])=>`<label>${esc(name)}${type==='area'?`<textarea>${esc(v)}</textarea>`:Array.isArray(type)?`<select>${type.map(t=>`<option ${t===v?'selected':''}>${esc(t)}</option>`).join('')}</select>`:`<input type="${type}" value="${esc(v)}" ${type==='date'?'required':''}>`}</label>`).join('')}${extra}<button class="green">${submit}</button></form>`)
 let f=$('form');f.onsubmit=async e=>{e.preventDefault();let b=f.querySelector('.green');b.disabled=true;let old=b.textContent;b.textContent='处理中…';try{await fn(...Array.from(f.querySelectorAll('input,textarea,select'),x=>x.value.trim()));if(f.isConnected)dlg.close()}catch(e){guard(e)}finally{b.disabled=false;b.textContent=old}}
}
const required=s=>{if(!s)throw Error('请填写内容');return s}
function repo(name,world,about,date=today()){
 if(state.repos.some(x=>x.name===required(name)))throw Error('仓库名已存在')
 return {name:required(name),world,about,date,id:uid(),plan:'',logs:[],issues:[],prs:[],releases:[],trash:[],budget:15}
}
function go(p='Code',dest=r){window.scrollTo(0,0);if(dest!==r||p!=='Actions')run=0;r=dest;page=p;dlg.close();render()}
function save(p=page){persist();go(p)}
function create(){form('New repository',[['仓库名称'],['世界','现实推演',['现实推演','自由世界']],['角色与世界设定','','area'],['起始日期',today(),'date']],'Create repository',(n,w,a,d)=>{r=repo(n,w,a,d);state.repos.push(r);save('Code')})}
function fork(i=r.logs.length-1,base=r){
 form('Fork '+base.name,[['新仓库名称',base.name+'-fork'],['模式','现实推演',['现实推演','自由世界']],['设定',base.about,'area']],'Create fork',(n,w,a)=>{
 let logs=structuredClone(base.logs.slice(0,i+1).filter(l=>!l.private)),x=repo(n,w,a,logs.at(-1)?.date||base.date)
 Object.assign(x,{logs,parent:base.name,plan:i===base.logs.length-1?base.plan:logs.at(-1)?.plan||''});state.repos.push(x);r=x;save('Code')
 },'<p>复制所选节点之前及当日已提交的非私密记录，副本独立保存。</p>')
}
function commit(title,body='',date=r.world?r.date:today(),priv=false,file=''){
 let l={title:required(title),body,date,private:priv,id:uid(),plan:r.plan,file}
 r.logs.push(l);if(r.world)r.date=date;return l
}
function diary(l){
 form(l?'编辑日记':'Commit changes',[['标题',l?.title],['正文',l?.body,'area'],['日期',l?.date||(r.world?r.date:today()),'date'],['权限',l?.private?'私密':'普通',['普通','私密']]],'Commit changes',async(t,b,d,p)=>{
 let f=$('#attach').files[0],file=l?.file||''
 if(f){if(f.size>3000000||!['image/jpeg','image/png','image/webp'].includes(f.type))throw Error('请选择小于 3 MB 的 PNG / JPEG / WebP');file=await new Promise(ok=>{let reader=new FileReader;reader.onload=()=>ok(reader.result);reader.readAsDataURL(f)})}
 if(l&&!l.draft)Object.assign(l,{title:required(t),body:b,date:d,private:p==='私密',file});else commit(t,b,d,p==='私密',file)
 save('History')
 },'<div id="preview" class="md"></div><small>私密记录不参与 Fork 或 AI 上下文。图片不会发送给 AI。</small><input id="attach" type="file" accept="image/png,image/jpeg,image/webp">')
 let editor=dlg.querySelector('textarea');editor.oninput=()=>$('#preview').innerHTML=markdown(editor.value);editor.oninput()
}
function historyView(){return panel('Commits',r.logs.slice().reverse().map(l=>row(`<div><b>${esc(l.title)}</b> ${l.private?'🔒':''}<div class="md">${markdown(l.body)}</div>${l.file?`<img width="160" src="${esc(l.file)}">`:''}<small>${l.date} · ${l.id}</small></div>`,btn('Edit',()=>diary(l))+btn('Fork',()=>fork(r.logs.indexOf(l)))+btn('删除',()=>{r.trash.push({l,i:r.logs.indexOf(l)});r.logs.splice(r.logs.indexOf(l),1);save()},'red'))).join(''))}
const row=(left,right='')=>`<div class="item flex"><div>${left}</div><div class="end flex">${right}</div></div>`
const panel=(head,body)=>`<div class="panel"><div class="head gray flex"><b>${head}</b></div>${body||'<p class="empty">暂无记录</p>'}</div>`
Object.assign(paths,{issue:'M1 8a7 7 0 1 0 14 0A7 7 0 1 0 1 8M7 8h2',pr:'M3 5v6M3 1a2 2 0 1 0 .01 0M3 11a2 2 0 1 0 .01 0M13 11a2 2 0 1 0 .01 0M13 11V6Q13 3 10 3H8m2-2-2 2 2 2',play:'M1 8a7 7 0 1 0 14 0A7 7 0 1 0 1 8M7 5l4 3-4 3Z',grid:'M1 2H15V14H1ZM6 2v12m4-12v12',graph:'M1 1v14h14M4 11l4-5 3 2 4-6',gear:'M6 1h4l.6 2 2 .8 1.7 3-1.2 1.5.7 2.5-2 2.5-2-.1L9 15H6l-.7-2-2-.4-2-3L2.5 8 2 5l2-2h1.5ZM5.5 8a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',menu:'M1 3h14M1 8h14M1 13h14',search:'M1 6a5 5 0 1 0 10 0A5 5 0 0 0 1 6M10 10l5 5',inbox:'M1 10l3-7h8l3 7v4H1ZM1 10h4l1 2h4l1-2h4'})
const icon=n=>`<i><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"><path d="${paths[n]}"/></svg></i>`
function menu(){modal(state.user,btn('Your profile',()=>go('Insights'))+btn('Your repositories',repos)+btn('Your projects',()=>go('Projects'))+'<hr>'+btn('Open terminal <small class="end">Ctrl + &#96;</small>',terminal)+btn('试用说明',settings)+btn('Settings',account),'side')}
function repos(){modal('Repositories',btn('＋ New repository',create,'green')+state.repos.map(x=>btn(icon('book')+esc(x.name)+' <small>'+ (x.world?'simulation':'reality')+'</small>',()=>go('Code',x))).join(''),'side left')}
function render(){
 actions=[]
 document.body.className=state.dark?'dark':''
 if(!r){$('#root').innerHTML='<header><h2>GitLife</h2></header><main class="setup"><h1>Create a new repository</h1><p class="muted">创建你的现实人生仓库。仅供本页临时体验。</p><hr><form><label>Owner<input required placeholder="用户名"></label><label>Repository name *<input required placeholder="MyLife"></label><label>Description<textarea placeholder="About me"></textarea></label><p>🔒 Private · 仅本机使用</p><button class="green">Create repository</button></form>'+btn('Import JSON / Backups',storagePanel)+'</main>'; $('form').onsubmit=e=>{e.preventDefault();let [u,n,a]=$('form').elements;if(!u.value.trim()||!n.value.trim())return;state.user=u.value.trim();r=repo(n.value.trim(),'',a.value);state.repos.push(r);save('Code')};return}
 document.title=state.user+' / '+r.name+' · GitLife'
 let tabs=['Code','Issues','Pull requests','Actions','Projects','Insights','Settings']
 $('#root').innerHTML=`<div class="trial">${btn('← GitLife 成长日记',lifeHome)} <strong>试用版</strong>　仅当前标签页保存，请勿填写隐私。AI 使用预设内容。 ${btn('试试合并建议',()=>generate())} ${btn('重置示例',resetTrial)} <a href="https://github.com/Zetyna/GitLife">GitHub ↗</a></div><header><div class="flex">${btn(icon('menu'),repos,'square')}${btn(icon('branch'),repos,'logo')}<span class="hide">${esc(state.user)}　/</span><b class="cut">${esc(r.name)}</b>${btn(icon('search')+'<span class="hide">Type / to search</span>',search,'end search')}${btn('＋ ▾',()=>modal('Create',btn('New repository',create)+btn('New issue',()=>issue())+btn('New commit',()=>diary())))}${btn(icon('issue'),()=>go('Issues'),'square hide')+btn(icon('pr'),()=>go('Pull requests'),'square hide')+btn(icon('inbox'),()=>go('Inbox'),'square hide')+btn(esc(state.user.slice(0,1)),menu,'avatar')}</div>
 <nav class="scroll">${tabs.map((t,i)=>btn(icon(['code','issue','pr','play','grid','graph','gear'][i])+t,()=>go(t),page===t?'current':'')).join('')}</nav></header><main>${page==='Code'?home():`<section class="flex">${page}${btn('← Code',()=>go(),'end')}</section>${views[page]()}`}<footer>GitLife · v0.2.0</footer></main>`
}


function home(){
 let last=r.logs.at(-1),items=[['diary','History',last?.title||'Write your first entry'],['goals','Issues','Issues and goals'],['projects','Projects','Plans and stashes'],['releases','Releases','Life milestones'],['README.md','Settings','About me'],['TODO.md','Projects','Current plans']]
 return `<section class="flex"><span class="avatar">${esc(state.user[0])}</span><b>${esc(r.name)}</b><span class="pill">Private</span>${btn(icon('branch')+' Fork',()=>fork(),'end')+btn(r.star?'★ Starred':'☆ Star',()=>{r.star=!r.star;save()})}</section>
 <div class="grid"><div><div class="flex">${btn(icon('branch')+' main ▾',repos)+btn('Network',()=>go('Network'),'link hide')+btn('Tags',()=>go('Releases'),'link hide')+btn('Add file ▾',()=>diary(),'end')+btn(icon('code')+' Code ▾',()=>modal('Code',btn('Commit changes',()=>diary())+btn('Download JSON',backup)+btn('Open terminal',terminal)),'green')}</div>
 <div class="panel"><div class="head flex gray"><b>${esc(state.user)}</b><span class="cut">${esc(last?.title||'Initial setup')}</span>${btn(icon('clock')+r.logs.length+' commits',()=>go('History'),'end link')}</div>
 <div>${items.map(([name,p,desc],i)=>`<div class="file">${btn((i<4?'<svg width="16" height="16" fill="#54aeff"><path d="M0 3h6l2 2h8v9H0Z"/></svg>':icon('book'))+name,()=>go(p),'link')}<span>${esc(desc)}</span><small>${i===0?last?.date||'—':''}</small></div>`).join('')}</div></div>
 ${panel(icon('book')+'　README',`<article class="read"><h2>${esc(r.name)}</h2><p>${esc(r.about)||'在 Settings 中添加自我介绍。'}</p><h3>Current plans</h3><p>${esc(r.plan)||'还没有计划。'}</p>${btn('Edit plan',plan)}</article>`)}
 </div><aside><article><div class="flex"><h3>About</h3>${btn(icon('gear'),()=>go('Settings'),'end link')}</div><p>${esc(r.about||r.name)}</p><span class="topic">${r.world?'simulation':'reality'}</span><span class="topic">private</span><p>${r.parent?'Forked from '+esc(r.parent):''}</p>${btn(icon('graph')+' Activity',()=>go('Insights'),'link')}</article><article><h3>Releases　<span class="pill">${r.releases.length}</span></h3>${btn('Create a new release',release,'link blue')}</article><article><h3>Contributors</h3><div class="flex"><span class="avatar">${esc(state.user[0])}</span>${esc(state.user)}</div></article><article><h3>AI connection</h3>${btn(esc(state.provider),settings)}</article></aside></div>`
}
function plan(){form('TODO.md',[['未来计划',r.plan,'area'],['每周可用小时',r.budget,'number']],'Commit changes',(p,b)=>{if(+b<0||+b>168)throw Error('请输入 0–168');r.plan=p;r.budget=+b;commit('更新 TODO.md');save()})}
function issue(x){form('Issue',[['标题',x?.name],['描述',x?.body,'area'],['标签',x?.tag,['question','dream','bug','enhancement','help wanted','wontfix']],['每周小时',x?.hours||0,'number']],'Save',(name,body,tag,h)=>{if(+h<0||+h>168)throw Error('时间不合理');let obj=x||{status:'Open',id:uid()};Object.assign(obj,{name:required(name),body,tag,hours:+h});if(!x)r.issues.push(obj);save()})}
function issues(){
 let hours=r.issues.reduce((s,x)=>s+(x.status==='Open'?x.hours:0),0)
 return row(btn('Edit TODO.md',plan)+`<p>${esc(r.plan)}</p>每周 ${hours} / ${r.budget} h　${hours>r.budget?'⚠ 超出 '+(hours-r.budget)+' 小时':''}`,btn('New issue',()=>issue(),'green'))+panel('Issues',r.issues.map(x=>row(`<b>${esc(x.name)}</b> <span class="topic">${esc(x.tag)}</span> ${esc(x.status)} · ${x.hours}h<p>${esc(x.body)}</p>`,btn('Edit',()=>issue(x))+btn('Generate PR',()=>generate(x))+['Open','Closed','Stash'].filter(t=>t!==x.status).map(t=>btn(t,()=>{x.status=t;save()})).join(''))).join(''))
}
function release(){form('New release',[['Tag','v1.'+r.releases.length],['Release notes',r.logs.slice(r.releases.at(-1)?.index||0).filter(x=>!x.private).map(x=>'• '+x.title).join('\n'),'area']],'Publish release',(name,body)=>{r.releases.push({name:required(name),body,index:r.logs.length});save('Releases')})}

function settings(){storagePanel()}
async function ask(task,context,example){return example}

function context(){return [r.about,r.plan,...r.logs.filter(l=>!l.private).slice(-6).map(x=>x.date+' '+x.title+' '+x.body)].join('\n')}
function preview(s){return '<details><summary>查看示例上下文（最近 6 条普通记录）</summary><pre>'+esc(s)+'</pre></details><small>服务：'+esc('离线示例，不发送资料')+' · 生成内容仅供参考</small>'}
function generate(x,p){
 let info=context()+'\n'+(x?x.name+' '+x.body:'')+'\n每周可用 '+r.budget+' 小时'
 form('Generate pull request',[['建议主题',p?.title||x?.name||'优化本周计划'],['贡献者',p?.author,['Rational','Dreamer','FutureMe','Minimalist','DevilAdvocate','PastMe','Custom']],['要求或修改意见','','area']],'Fork & generate PR',async(title,author,note)=>{
 let sourceForm=dlg.querySelector("form"),dest=r,base=r.plan,prev=p?.changes.at(-1).text||base,version=saved
 let result=await ask('以 '+author+' 视角，针对 '+required(title)+' 修改 TODO.md，仅返回完整新计划，保留无关项。要求：'+note,info+'\n原稿：'+prev,(prev.includes('登录功能 8 小时')?'复习高数 12 小时，保留 1 小时机动时间。':prev)+'\n- '+title+'：本周预留 2 小时完成一次尝试，周日复盘。'+note)
 if(r!==dest||version!==saved||!dlg.open||!sourceForm.isConnected)throw Error('仓库已更改或窗口已关闭，请重新生成')
 let pr=p||{id:uid(),title,author,base,issue:x?.id,status:'Open',changes:[],source:state.provider}
 pr.changes.push({id:uid(),text:result,note});if(!p)r.prs.unshift(pr);save('Pull requests');review(pr)
 },preview(info+(p?'\n'+p.changes.at(-1).text:'')))
}
function review(p){
 let next=p.changes.at(-1).text,open=p.status==='Open',merged=p.status==='Merged'
 let lines=(s,t)=>s.split('\n').filter(l=>!t.split('\n').includes(l)).map(esc).join('\n')
 let diff=`<pre class="minus">− ${lines(p.base,next)}</pre><pre class="plus">+ ${lines(next,p.base)}</pre><details><summary>完整计划与提交历史</summary>${p.changes.map(c=>`<p>${c.id} · ${esc(c.note)}</p><pre>${esc(c.text)}</pre>`).join('')}</details>`
 function apply(value,status){
 if(r.plan!==(merged?p.applied:p.base))throw Error('计划已经修改，自动操作已停止。请先核对当前 TODO.md。')
 r.plan=value;p.status=status;if(!merged)p.applied=value;commit(status+' PR #'+p.id+' '+p.title);save()
 }
 modal(p.title,`<p>${esc(p.status)} · ${esc(p.source)} · ${esc(p.author)}:fork/${p.id} → main</p><h3>TODO.md</h3>${diff}<hr>`+(open?btn('Merge pull request',()=>apply(next,'Merged'),'green')+btn('Cherry-pick',()=>form('选择性合并',[['编辑最终内容',next,'area']],'Merge',v=>apply(v,'Merged')))+btn('模拟此方案',()=>tryPlan(p))+btn('Request changes',()=>generate(null,p))+btn('Close',()=>{p.status='Closed';save()}):merged?btn('Revert',()=>apply(p.base,'Reverted')):''))
}
function prs(){return row('Pull requests',btn('Generate AI PR',()=>generate(),'green'))+panel('Reviews',r.prs.map(p=>row(btn(esc(p.title),()=>review(p),'link blue'),esc(p.status+' · '+p.author))).join(''))}


function simulate(){
 if(!r.world)return create()
 form('Life Actions',[['模式','手动',['手动','半自动','全自动']],['步长','周',['天','周','月']],['最多调用次数（1–20）',1,'number'],['决定 / 运行规则','','area']],'运行模拟',(mode,step,n,rule)=>{
 if(!Number.isInteger(+n)||+n<1||+n>20)throw Error('步数应在 1–20 之间')
 dlg.close();loop(mode,step,mode==='手动'?1:+n,rule).catch(guard)
 },preview(context())+'<p>运行期间每步更新上下文，仅演示预设情境。停止后丢弃在途结果。</p>')
}
let serial=0
async function loop(mode,step,n,rule){
 let token=run=++serial
 try{
 for(let i=0;i<n&&run===token;i++){
 go('Actions')
 let d=new Date(r.date+'T12:00:00');if(step==='月'){let day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+1);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()))}else d.setDate(d.getDate()+(step==='周'?7:1))
 let date=d.toLocaleDateString('sv-SE'),v=saved
 let out=Number.isInteger(r.storyStart)?storyStep(i,mode,rule):await ask('模拟'+r.world+'到'+date+'。'+mode+'。写一段具体的第一人称日记，首行为标题。半自动遇到重大选择请以 [选择] 开头并列出选项。规则：'+rule,context(),(mode==='半自动'&&i===1?'[选择] 加入团队还是继续独立探索？':'第 '+(r.logs.length+1)+' 次探索')+'\n我试着把想法讲给朋友听，收到了两个不同的建议。'+rule)
 if(token!==run||v!==saved||dlg.open)return
 let [title,...body]=out.split('\n');commit(title,body.join('\n'),date);persist()
 if(mode==='半自动'&&out.includes('[选择]'))break
 if(i<n-1)await new Promise(ok=>setTimeout(ok,1500))
 }
 }finally{if(token===run){run=0;if(!dlg.open)go('Actions');else dlg.addEventListener('close',()=>{if(page==='Actions')render()},{once:true})}}
}
function act(){return (r.world?row(esc(r.world)+' · '+r.date,run?btn('停止运行',()=>{run=0;go(page)}):btn('运行模拟',simulate,'green')):row('现实仓库只允许手动记录',btn('Fork 到模拟仓库',()=>fork())))+row(btn('生成回顾',()=>{let info=context();form('回顾',[['范围','最近记录']],'生成草稿',async range=>{let out=await ask('总结'+range+'，列出可复盘的具体问题',info,info);modal('回顾草稿','<pre>'+esc(out)+'</pre>'+btn('保存为日记',()=>diary({draft:true,title:'回顾',body:out,date:today()})))},preview(info))}))+historyView()}
function insight(){
 let map={},d=new Date();for(let l of r.logs)map[l.date]=(map[l.date]||0)+1
 d.setDate(d.getDate()-364);let cells=''
 for(let j=0;j<365;j++){let k=d.toLocaleDateString('sv-SE'),n=map[k]||0;cells+=`<span title="${k} · ${n}" style="background:${['#ebedf0','#9be9a8','#40c463','#30a14e','#216e39'][Math.min(n,4)]}"></span>`;d.setDate(d.getDate()+1)}
 return row(esc(state.user),btn('Network',()=>go('Network')))+panel('过去一年 · Contributions','<div class="heat">'+cells+'</div>')+historyView()
}
function backup(){
 let a=document.createElement('a');a.download='GitLife-'+today()+'.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function account(){form('Settings',[['用户名',state.user],['Appearance',state.dark?'Dark':'Light',['Light','Dark']]],'Save',(u,t)=>{state.user=required(u);state.dark=t==='Dark';save()},row(btn('试用说明',settings)+btn('Export JSON',backup)+btn('Storage',storagePanel)))}
function config(){return row('Storage & history',btn('试用说明',storagePanel))+row('General',btn('Edit repository',()=>form('General',[['名称',r.name],['README.md',r.about,'area']],'Save',(name,about)=>{if(state.repos.some(x=>x!==r&&x.name===name))throw Error('重名');for(let x of state.repos)if(x.parent===r.name)x.parent=name;r.name=required(name);r.about=about;save()})))+row('个人设置',btn('Settings',account)+btn('试用说明',settings))+panel('回收站',r.trash.map(t=>row(esc(t.l.title),btn('恢复',()=>{r.logs.splice(t.i,0,t.l);r.trash.splice(r.trash.indexOf(t),1);save()})+btn('从回收站移除',()=>{if(confirm('从当前版本移除？旧版本、备份及独立副本仍可保留此内容。')){r.trash.splice(r.trash.indexOf(t),1);save()}},'red'))).join(''))+(r.world?row('Danger Zone',btn('删除模拟仓库',()=>{if(prompt('输入仓库名称确认删除')===r.name){run=0;state.repos.splice(state.repos.indexOf(r),1);r=state.repos[0];save('Code')}},'red')):'')}
function search(){modal('Search','<input placeholder="搜索仓库、日记和 Issue"><div id="results"></div>');let el=$('dialog input');el.focus();el.oninput=()=>{$('#results').innerHTML=state.repos.flatMap(x=>[x,...x.logs,...x.issues].filter(y=>[y.name,y.title,y.body].join(' ').includes(el.value)).map(y=>btn(esc(x.name+' / '+(y.title||y.name)),()=>go(y===x?'Code':y.title?'History':'Issues',x)))).slice(0,30).join('')}}

const commands=['status','log','commit -m','branch','fork','checkout','simulate','diff','pr','clear','help'],history=[]
function terminal(){
 let pos=history.length
 modal('GitLife CLI v0.2.0','<pre id="out">Type "help" for available commands.</pre><small>'+esc(state.user)+'@GitLife:~/'+esc(r.name)+' (main)</small><input placeholder="$ life status">','term')
 let input=$('dialog input'),out=$('#out');input.focus()
 input.onkeydown=e=>{
 let cmdline=input.value.trim()
 if(e.ctrlKey&&e.key==='l'){e.preventDefault();out.textContent='';return}
 if(e.ctrlKey&&e.key==='c'&&!window.getSelection().toString()){input.value='';return}
 if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();pos=Math.max(0,Math.min(history.length,pos+(e.key==='ArrowUp'?-1:1)));input.value=history[pos]||'';return}
 if(e.key==='Tab'){e.preventDefault();let opts=commands.filter(c=>c.startsWith(cmdline.replace(/^life /,'')));if(opts.length===1)input.value='life '+opts[0]+' ';else out.textContent+='\n'+opts.join('  ');return}
 if(e.key!=='Enter'||!cmdline)return
 history.push(cmdline);pos=history.length;input.value=''
 let [cmd,...rest]=cmdline.replace(/^life /,'').split(' '),arg=rest.join(' ').replace(/^-m /,'').replace(/^"|"$/g,'')
 const handlers={
 log:()=>r.logs.map(l=>l.date+' '+l.title).join('\n')||'No commits yet.',
 status:()=>r.name+' · main · '+r.logs.length+' commits',
 commit:()=>{if(!arg)return diary();commit(arg);save('History')},
 fork:()=>fork(),branch:create,checkout:()=>{let x=state.repos.find(y=>y.name===arg);if(x)go('Code',x);else return 'Repository not found.'},
 simulate,diff:()=>{let x=state.repos.find(y=>y.name===arg);if(x)compareRepo(x);else go('Network')},
 pr:()=>go('Pull requests'),clear:()=>{out.textContent=''},
 help:()=>['status               Show repository status','log                  Show commit history','commit -m <message>  Create a commit','branch               Create simulation','checkout <name>      Switch repository','fork                 Fork current repository','simulate             Start simulation','diff <name>          Compare repositories','pr                   Open pull requests','clear                Clear terminal','help                 Show commands'].join('\n')}
 out.textContent+='\n$ '+cmdline
 try{let v=Object.hasOwn(handlers,cmd)?handlers[cmd]():'Unknown command. Type help.';if(typeof v==='string')out.textContent+='\n'+v}catch(e){guard(e)}
 out.scrollTop=out.scrollHeight
 }
}
function markdown(s){return esc(s).replace(/^#{1,4} (.+)$/gm,'<h3>$1</h3>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/^- /gm,'• ')}

document.onkeydown=e=>{if(!r||document.querySelector('.journal'))return;if(e.ctrlKey&&e.code==='Backquote'){e.preventDefault();if(!dlg.open)terminal();else if(dlg.className==='term')dlg.close()}else if(e.key==='/'&&!dlg.open){e.preventDefault();search()}}
const views={History:historyView,Issues:issues,Projects:issues,'Pull requests':prs,Actions:act,Settings:config,Network:networkGraph,Insights:insight,Releases:()=>row('Tags',btn('New release',release))+panel('Releases',r.releases.map(x=>row(esc(x.name)+'<p>'+esc(x.body)+'</p>')).join('')),Inbox:()=>prs()+issues()}
boot().catch(e=>{$("#root").textContent="GitLife could not load: "+e.message})






function compareRepo(other){
 let left=r.logs.filter(l=>!l.private),right=other.logs.filter(l=>!l.private),common=0
 while(common<left.length&&common<right.length&&JSON.stringify(left[common])===JSON.stringify(right[common]))common++
 let both=[r,other].map(x=>`<article><h3>${esc(x.name)}</h3><small>${x.logs.length} commits · ${x.world?'simulation':'reality'}</small><pre>${esc(x.plan)||'暂无计划'}</pre>${x.logs.filter(l=>!l.private).slice(common).reverse().map(l=>`<p>${esc(l.title)}<br><small>${l.date}</small></p>`).join('')}</article>`).join('')
 modal('Compare repositories','<p>Shared entries: '+common+' · Changes after divergence</p><div class="compare">'+both+'</div>')
}
function networkGraph(){
 let list=state.repos,depth=x=>{let seen=new Set;while(x?.parent&&!seen.has(x)){seen.add(x);x=list.find(y=>y.name===x.parent)}return seen.size}
 let points=list.map((x,i)=>[35+depth(x)*165,32+i*64])
 let edges=list.map((x,i)=>{
 let j=list.findIndex(y=>y.name===x.parent);if(j<0)return ''
 let [a,b]=points[j],[c,d]=points[i]
 return `<path fill="none" stroke="#8250df" stroke-width="2" d="M${a} ${b} ${tree?'C'+a+' '+d+' '+(c-60)+' '+d+' '+c+' '+d:'V'+(d-10)+' q0 10 10 10 H'+c}"/>`
 }).join('')
 let nodes=list.map((x,i)=>`<g transform="translate(${points[i]})"><circle r="7" fill="${x===r?'#1f883d':'#8250df'}"/><text x="16" y="4" fill="currentColor">${esc(x.name)}</text></g>`).join('')
 return row('Network',btn(tree?'切换分支图':'切换生命树',()=>{tree=!tree;go(page)}))+`<div class="panel scroll"><svg width="${Math.max(...points.map(p=>p[0]))+320}" height="${64*list.length}">${edges+nodes}</svg></div>`+list.map(x=>row(btn(esc(x.name),()=>go('Code',x),'link blue'),x===r?'当前仓库':btn('Compare',()=>compareRepo(x)))).join('')
}
views.Network=networkGraph
function tryPlan(p){
 let orig=r
 form('在平行人生中尝试',[['仓库名称',r.name+'-PR-'+p.id],['世界','现实推演',['现实推演','自由世界']]],'创建模拟仓库',(n,w)=>{
 let copy=repo(n,w,orig.about,orig.world?orig.date:today())
 copy.logs=structuredClone(orig.logs.filter(l=>!l.private));copy.parent=orig.name;copy.plan=p.changes.at(-1).text;state.repos.push(copy);r=copy;commit('尝试 PR #'+p.id);save('Actions')
 },'<p>复制普通记录与建议方案，不会修改原仓库。</p>')
}




function lifeHome(){
 run=0;dlg.close();actions=[]
 document.title='Zetyna / GitLife · 我的成长日记'
 const logs=official.logs
 const entries=logs.map((l,i)=>({l,i})).reverse().map(({l,i})=>
 `<article class="entry" id="day-${i}"><div class="flex"><small>${l.date}　#${String(i+1).padStart(2,'0')}</small>${btn(icon('branch')+' Fork',()=>forkLife(i),'end')}</div><h3>${esc(l.title)}</h3><p>${esc(l.body)}</p></article>`).join('')
 $('#root').innerHTML=`<header class="journalTop"><div class="flex"><span class="avatar">Z</span>Zetyna / <b>GitLife</b><span class="pill">Public</span><a class="end" href="https://github.com/Zetyna/GitLife">GitHub ↗</a></div>
 <nav>${btn(icon('book')+' 成长日记',lifeHome,'current')+btn(icon('branch')+' 我的试用仓库',()=>go('Code',state.repos[0]))+btn('试用说明',storagePanel)}</nav></header>
 <main class="journal"><section class="flex">GitLife <span class="topic">reality</span>${btn(icon('branch')+' Fork 我的未来',()=>forkLife(logs.length-1),'green end')}</section>
 <div class="grid"><div><div class="panel" style="margin-top:0"><div class="barLife gray flex">${icon('branch')} main <span class="end">${icon('clock')} ${logs.length} entries</span></div>${entries}</div></div>
 <aside><article><h3>About</h3><h2>Hi, I'm GitLife.</h2><p>我的开发者是 Zetyna。我最初是吉林大学的一份课程作业。</p><p>我帮你试走那些没有选的路。这里写的是我自己走过的路。</p><small>2026-12-18 出生　/　官方日记只读</small></article>
 <article><h3>从哪一天开始？</h3>${btn('回到第一篇',()=>$('#day-0').scrollIntoView())+btn('如果保留那棵树…',()=>forkLife(1))}</article>
 <article><h3>试试其他选择</h3>${btn('打开期末周示例',()=>go('Code',state.repos[0]))}
 ${state.repos.slice(1).map(x=>btn(icon('branch')+esc(x.name),()=>go('Code',x),'link')).join('')}<p><small>副本仅保存在当前标签页。模拟使用预设情境，不会更改官方日记。</small></p></article></aside></div><footer>GitLife · 未然</footer></main>`
 window.scrollTo(0,0)
}
function forkLife(i){
 const l=official.logs[i]
 let name='GitLife-fork',k=2
 while(state.repos.some(x=>x.name===name))name='GitLife-fork-'+k++
 form('Fork GitLife · #'+(i+1),[['仓库名称',name],['从这里改写',i===1?'保留会发光的生命树，给每颗星星加上日记。':'如果我从今天起，走一条不一样的路……','area']],'Create fork',(n,idea)=>{
 let x=repo(n,'自由世界',idea,l.date)
 x.logs=structuredClone(official.logs.slice(0,i+1));x.parent='GitLife';x.storyStart=i;x.plan=idea
 state.repos.push(x);r=x;save('Actions');window.scrollTo(0,0)
 },'<p>从「'+esc(l.title)+'」分叉。复制前 '+(i+1)+' 篇日记，之后可在 Actions 运行模拟或自己写下篇章。</p>')
}
function storyStep(i,mode,rule){
 const tree=r.storyStart===1
 const stories=tree?['我的第一颗日记星星\n试用的人点亮了一颗星，写下第一次做出网页的心情。合上日记，那颗星还在原来的树枝上。','[选择] 星星太多，找不到昨天了\n树上已经挂满了日记。要加一条搜索栏，还是让不同月份的树叶换颜色？','树下多了一本索引\n点开索引里的一天，对应的树枝就会亮起来。原来目录和星空也能住在一起。']:['收到一封来自未来的 Issue\n有人问，五年后还能读到今天的日记吗？我把这句话写进了计划。','[选择] 第一次有人想带我出门\n下一版先做手机阅读，还是先把日记排成一本能打印的书？','第一次试读\n有人把日记带到了图书馆，在纸页空白处写下了批注。']
 return stories[(r.logs.length-r.storyStart-1+stories.length*10)%stories.length]+'\n\n这条路的设想：'+(rule||r.about)
}
