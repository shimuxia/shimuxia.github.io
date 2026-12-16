const $=s=>document.querySelector(s)
const {projects,socials,competitions}=window.PORTFOLIO_CONFIG
// 前五项以本人回忆的制作顺序为准。以后各项标明所依据的时间节点。
const order=[
 ['wandeng','4–5 月'],['music','4–5 月'],['love-letter','4–5 月'],['growth','4–5 月'],['handover','4–5 月'],
 ['yanying','6 月起'],['xincheng','7–9 月实习'],['wps','7 月'],['memory-ledger','8 月'],['yy-workstation','9 月起'],
 ['xinqing','10 月'],['galgame','10 月开发记录'],['pixel-geography','10 月首发'],['furnace','11 月使用记录'],['jiading','11 月']
]
const items=projects.filter(p=>p.published!==false&&p.key!=='pixel-geography').map(p=>({...p}))
const rank=k=>{const i=order.findIndex(([key])=>key===k);return i<0?order.length:i}
items.sort((a,b)=>rank(b.key)-rank(a.key))
const covers={xinqing:'ice.png',galgame:'game-night.png',jiading:'jiading-live.png',yanying:'lab-r3.jpg','yy-workstation':'signal.png',growth:'tree.png','love-letter':'letter.png',music:'music-live.png',handover:'handover-mobile.png'}
for(const p of items){
 if(p.key==='furnace')p.cover=p.thumb=null
 if(covers[p.key])p.thumb=p.cover=covers[p.key]
 if(['handover','memory-ledger'].includes(p.key))p.thumb=p.cover
}
const layers=['模型路由与预算','运行环境与设备','Agent 任务与飞书协作','输入与原料池','学习与能力成长','系统治理与维护','工具与 Skills','最终产出与交付']
const geoName='Quinn的像素地理'
const geoLinks=['XHS','BILI','DY'].map(code=>socials.find(s=>s.code===code)).filter(s=>s?.url).map(s=>[s.platform,s.url])
const writingLinks=[['知乎','https://www.zhihu.com/people/97-42-88-20'],['X','https://x.com/ByQuinnHe']]
const brand='<img src="pixel-profile.png" alt=""><strong>'+geoName+'</strong>'
function furnace(){
 const branches=layers.map((name,i)=>{
  const left=i<4, y=48+87*(i%4), side=left?-1:1, x=320+side*108
  const end=320+side*46
  return `<g><path d="M${x} ${y} C${end} ${y} ${320+side*82} 180 320 180" stroke="#8a9286" fill="none" stroke-width="1.6"/>
   <circle cx="${x}" cy="${y}" r="4" fill="#bf5429"/>
   <text x="${left?192:448}" y="${y-7}" text-anchor="${left?'end':'start'}" fill="#ae4922" font-family="monospace" font-size="17" font-weight="600">L${i+1}</text>
   <text x="${i===2?215:left?192:448}" y="${y+20}" text-anchor="${left?'end':'start'}" font-size="${i===2?19:21}" font-weight="550" fill="#20312e">${name}</text></g>`
 }).join('')
 return `<svg class="forge-map" viewBox="0 0 640 360" role="img" aria-label="熔炉八层分工图"><rect width="640" height="360" fill="#f2eee2"/>${branches}
 <circle cx="320" cy="180" r="62" fill="#f2eee2" stroke="#bc8865" stroke-dasharray="1 5" stroke-width="4"/>
 <circle cx="320" cy="180" r="52" fill="#243e38"/>
 <text x="320" y="185" fill="#fff9ea" text-anchor="middle" font-size="29" font-weight="600" font-family="serif">熔炉</text>
 <text x="320" y="205" fill="#e9b784" text-anchor="middle" font-size="12" letter-spacing="2">FURNACE</text></svg>`
}
const notes={
 handover:['交接盒','社团换届交接 App · 移动端原型','我主导了这款移动端应用的交互原型。交接人整理事项、资料和风险，接手人逐项核对，双方可以看到哪些任务还需要补充。'],
 'memory-ledger':['记忆账本','预算与支出管理 · 微信小程序','把本月还能花多少钱放在首屏，从这里可以记录支出、查看各类消费和设置预算。'],
 wandeng:['晚灯拾笺','点开照片中的物件，读一段回忆','我设计了从照片进入回忆的交互方式，借助 AI 做成微信小程序。'],
 'love-letter':['520 信件','把一段共同回忆做成可以打开的信','为不同的人选择语气、写下回忆，生成一封网页信。这里保留了当时的交互演示。'],
 growth:['向内扎根，向外生长','用一棵树记录个人成长','我把学习和作品放在一条时间线上。沿着树的生长，可以回看一个阶段里做过的事。'],
 'yy-workstation':['脑膜转移科研上位机','从信号采集到分析回放','我负责多角色工作台的前端和演示流程。研究者可以在同一套界面里连接设备、采集信号、查找记录，并回放选中的时段。图中为模拟采集的波形和评分趋势。'],

 'pixel-geography':['像素地理','用贪吃蛇讲河流如何形成牛轭湖','我把河水侵蚀凹岸的过程改成贪吃蛇沿岸吃土。河湾两侧逐渐靠近，河水抄了近路，原来的弯道被隔开，留下牛轭湖。我负责选题、玩法改编和画面节奏，借助 AI 制作。'],
 xincheng:['新城汽车出口独立站','从浏览车型到提交询盘','在善诚实习期间，我参与了面向海外买家的前端设计与优化，梳理车型浏览、质检整备和运输服务的展示，也借助 AI 设计了公司标志。'],
 music:['天命音符','把性格测试做成一段音乐互动','我设计了答题流程和结果页，借助 AI 实现网页。快速模式有 10 道题，答完后可以看到用七个音符表达的性格倾向。','https://music-personality-h5.vercel.app/','开始测试'],
 furnace:['熔炉','从模型调度到项目交付的八层协作系统','我把任务目标、验收条件和交接记录放进同一套工作流，让不同 AI 工具接手时能找到上一步的产出，再由另一方独立复核。','https://github.com/shimuxia/shimuxia/tree/main/furnace','查看示例'],
 galgame:['合作视觉小说','角色演出、剧情选择与绘马存档','与一位万粉创作者合作开发。我负责界面架构、视觉风格和角色演出，借助 AI 用 Unity 引擎制作演示版。合作者负责剧情、立绘和背景。'],
 jiading:['佳鼎工业包装网站','产品展示与服务咨询','我设计并实现了企业网站，按产品类型和服务流程组织内容，适配手机和桌面浏览。'],
 yanying:['课题组网页','从单站到两站整合','我负责网页前端，参与两个实验室网站的整合，重新设计首页、导航和研究方向页面。上图是 12 月 12 日的 R3 交付预览，公网仍显示另一版首页。'],
 xinqing:['心擎新骨','上肢康复训练软件 · 桌面冰壶','我负责上肢康复外骨骼训练软件的前端。桌面冰壶把一组训练拆成多个回合，画面同时显示动作提示、剩余时间和训练进度。这是挑战杯团队项目的模拟演示。']
}
const url=s=>s?.startsWith('./')?'./'+s.slice(2):s
const modal=$('dialog')
const info={
 wandeng:['微信小程序 · 体验状态未核验',['查看小程序码','./assets/qrcodes/wandeng-miniapp-qrcode.jpg'],['查看界面','./assets/covers/wandeng-interactive-entry.png']],
 music:['音乐人格互动网页',['结果示例','note-result.png'],['开始测试','./demos/music-personality/index.html'],['查看计分示例','https://github.com/shimuxia/shimuxia/tree/main/music']],
 'love-letter':['网页演示',['体验网页信','./demos/520信件.html']],
 growth:['网页演示',['浏览成长页','./demos/个人成长网页.html']],
 handover:['App 交互原型',['身份选择','box-role.png'],['任务板','box-tasks.png'],['打开原型','./demos/交接盒.html']],
 yanying:['R3 交付预览 · 尚未同步至公网',['打开当前官网','https://www.yanyinglab.cn/'],['对照公网首页','lab-live.png']],
 xincheng:['独立站 · 团队项目',['打开英文站','https://www.xinchengcar.com/en/']],
 wps:['桌面演示 · 无公开下载',['查看监控界面','./assets/projects/wps/cover.webp']],
 'memory-ledger':['小程序 · 暂无公开体验入口',['查看记账首页','./assets/projects/memory-ledger/phone-home.webp']],
 'yy-workstation':['模拟采集 · 科研演示',['查看频谱','spectrum.png'],['看信号回放','./assets/projects/yy-workstation/replay-interface.webp']],
 xinqing:['康复训练上位机 · 模拟数据',['软件首页','xqlightoverview.png'],['脑电监测','xqlighteeg.png'],['康复数据','xqlightdashboard.png']],
 galgame:['Unity 演出样板 · 角色和场景为测试素材，非正式剧情',['绘马存档','game-save.png'],['查看环境设定','game-settings.png']],
 furnace:['个人协作系统 · 八层分工',['查看交接示例','https://github.com/shimuxia/shimuxia/tree/main/furnace']],
 jiading:['官网已上线',['打开佳鼎官网','https://kunshanjiading.com/']]
}
function link([label,href]){
 const a=document.createElement('a')
 a.textContent=label+' ↗';a.href=href;a.target='_blank';a.rel='noopener noreferrer'
 return a
}
function visual(p,full){
 if(p.key==='furnace')return furnace()
 if(p.key==='handover'&&!full)return '<div class="phones">'+['box-role','handover-mobile','box-tasks'].map(n=>'<img loading="lazy" alt="" src="'+n+'.png">').join('')+'</div>'
 const src=url(full?p.cover:p.thumb)
 return src?'<img alt="'+p.title+'" loading="'+(full?'eager':'lazy')+'" src="'+src+'">':''
}
let list=[],current=0
function show(i){
 current=i
 const p=list[i], [title=p.title,,body=p.description]=notes[p.key]||[]
 const [status,...destinations]=info[p.key]||['作品记录']
 if(p.cover&&!destinations.some(d=>d[1]===url(p.cover)))destinations.push(['查看原图',url(p.cover)])
 const d=$('#detail'); d.dataset.project=p.key
 d.innerHTML='<h2>'+title+'</h2><div class="availability">'+status+'</div><div class="actions"></div><div class="preview">'+visual(p,true)+'</div><p>'+body+'</p>'
 for(const dest of destinations)d.querySelector('.actions').append(link(dest))
 if(p.cover){
  const a=link([title,url(p.cover)]),img=d.querySelector('img')
  a.replaceChildren(img);d.querySelector('.preview').append(a)
  const tabs={music:'开始页',handover:'首页',xinqing:'冰壶训练',galgame:'夜景对白','yy-workstation':'采集趋势','memory-ledger':'项目预览',yanying:'新版首页'}
  if(tabs[p.key]){
   const controls=document.createElement('div')
   controls.className='shots'
   const open=d.querySelector('.actions a:last-child')
   const choices=[[tabs[p.key],url(p.cover)]]
   for(const el of [...d.querySelectorAll('.actions a')]){
    if(el!==open&&/\.(png|webp|jpg)$/i.test(el.href)){
     choices.push([el.textContent.replace(' ↗',''),el.href]);el.remove()
    }
   }
   for(const [label,src] of choices){
    const btn=document.createElement('button')
    btn.textContent=label;btn.setAttribute('aria-pressed',src===url(p.cover))
    btn.onclick=()=>{
      for(const t of controls.children)t.setAttribute('aria-pressed',t===btn)
      img.alt=label;img.src=src;a.href=src;open.href=src
    }
    controls.append(btn)
   }
   d.querySelector('.preview').before(controls)
  }
 }
 $('#prev').disabled=i===0;$('#next').disabled=i===list.length-1
 $('#position').textContent=(i+1)+' / '+list.length
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
$('#prev').onclick=()=>show(current-1)
$('#next').onclick=()=>show(current+1)
modal.onkeydown=e=>{
 if(e.key==='ArrowLeft'&&current>0)show(current-1)
 if(e.key==='ArrowRight'&&current+1<list.length)show(current+1)
}
modal.onclick=e=>{if(e.target===modal)modal.close()}
function render(f){
 list=items.filter(p=>f==='all'||p.category===f)
 $('#total').textContent='2026 · '+list.length+' 件'
 $('#works').replaceChildren()
 list.forEach((p,i)=>{
 const [title=p.title,sub=p.summary]=notes[p.key]||[]
 const n=rank(p.key),date=order[n]?.[1]||p.period
 const el=document.createElement('button')
 el.dataset.key=p.key
 el.innerHTML='<figure>'+visual(p,false)+'</figure><div class="when">'+date+'</div><b><small>'+String(n+1).padStart(2,'0')+'</small>'+title+'</b><em>'+sub+'</em>'
 el.onclick=()=>show(i)
 $('#works').append(el)
 })
 document.dispatchEvent(new Event('portfolio:layout'))
}
document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('[data-f]').forEach(k=>{k.classList.toggle('active',k===b);k.setAttribute('aria-pressed',k===b)})
 render(b.dataset.f)})
$('.active').click()
function copyName(platform,name){
 const b=document.createElement('button')
 b.textContent=platform+' · 复制名称'
 b.onclick=async()=>{
  try{await navigator.clipboard.writeText(name);b.textContent='已复制，去微信搜索';setTimeout(()=>b.textContent=platform+' · 复制名称',2200)}
  catch{prompt('微信搜索'+platform,name)}
 }
 return b
}
for(const [label,head,links,platform,name] of [
 ['像素地理',brand,geoLinks,'视频号',geoName],
 ['个人写作','<img src="writing-profile.jpg" alt=""><strong>Quinn He</strong>',writingLinks,'公众号','Quinn He']
]){
 const el=document.createElement('div')
 el.innerHTML='<div class="identity">'+head+'<small>'+label+'</small></div><div class="channels"></div>'
 const channels=el.querySelector('.channels')
 for(const entry of links)channels.append(link(entry))
 channels.append(copyName(platform,name))
 const intro=document.createElement('p')
 intro.textContent=label==='像素地理'?'用游戏讲地理。比如让贪吃蛇沿河岸吃土，演示牛轭湖的形成。':'写高考经验，也写注意力、学习和表达。'
 channels.before(intro)
 $('#social').append(el)
}
for(const c of competitions.filter(c=>c.award).sort((a,b)=>b.date.localeCompare(a.date))){
 const row=document.createElement('div')
 row.innerHTML='<small>'+c.date+'</small><strong>'+c.title+'</strong><span>'+c.result+'</span><p>'+c.work+'</p>'
 $('#prizes').append(row)
}
for(const b of document.querySelectorAll('[data-copy]')){
 const label=b.textContent
 b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='已复制';setTimeout(()=>b.textContent=label,1600)}catch{prompt(label,b.dataset.copy)}}
}
$('#entries').innerHTML=['pixel-geography','music','xinqing','furnace'].map(k=>'<h3>'+notes[k][0]+'</h3><p>'+notes[k][2]+'</p>').join('')
$('#cv').onclick=()=>window.print()
const themeButton=$('.valley')
function syncTheme(){
 const dark=document.documentElement.classList.contains('dusk')
 themeButton.setAttribute('aria-pressed',dark)
 themeButton.title=dark?'切换至浅色模式':'切换至深色模式'
 themeButton.setAttribute('aria-label',themeButton.title)
 themeButton.querySelector('span').textContent=dark?'☀':'☾'
}
syncTheme()
themeButton.onclick=()=>{
 const dark=document.documentElement.classList.toggle('dusk')
 syncTheme()
 try{localStorage.setItem('qh-folio-theme',dark?'dark':'light')}catch{}
}
$('#feature').onclick=()=>{
 if(!list.some(p=>p.key==='growth'))$('[data-f=all]').click()
 show(list.findIndex(p=>p.key==='growth'))
}

// Bring each row into view once. Keep native scrolling and keyboard navigation.
const observeCards=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){
  const col=Math.round((target.getBoundingClientRect().left-$('#works').getBoundingClientRect().left)/target.offsetWidth)
  target.style.setProperty('--wait',Math.max(0,col)*70+'ms')
  target.classList.add(target.matches('#works button')?'entering':'story-in')
  observeCards.unobserve(target)
 }
},{rootMargin:'0px 0px -3%'})
function watchWorks(){
 observeCards.disconnect()
 document.querySelectorAll('#works button,#social>div,#prizes>div').forEach(x=>observeCards.observe(x))
}
document.addEventListener('portfolio:layout',watchWorks)
watchWorks()

// A breeze across the ink drawing. The leaves respond to movement and taps.
function animateTree(){
 const hero=$('.hero'),canvas=$('#wind'),ctx=canvas.getContext('2d')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let w,h,task,visible=false,time=0,last=0,pointer=null
 const leaves=Array.from({length:19},(_,i)=>({seed:i*2.399,u:(i*.618)%1,x:0,y:0}))
 function resize(){
  const ratio=Math.min(2,devicePixelRatio)
  w=canvas.clientWidth;h=canvas.clientHeight
  canvas.width=w*ratio;canvas.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)
 }
 new ResizeObserver(resize).observe(canvas)
 function breeze(e){
  if(reduce.matches)return
  const r=canvas.getBoundingClientRect()
  pointer={x:e.clientX-r.left,y:e.clientY-r.top,t:time}
  hero.style.setProperty('--drift',Math.max(-5,Math.min(5,(pointer.x/r.width-.5)*10))+'px')
 }
 hero.addEventListener('pointermove',breeze,{passive:true})
 hero.addEventListener('pointerdown',breeze,{passive:true})
 hero.addEventListener('pointerleave',()=>hero.style.removeProperty('--drift'))
 function paint(now){
  const dt=Math.min((now-last)/1000,.05);last=now;time+=dt
  ctx.clearRect(0,0,w,h)
  const isDark=document.documentElement.classList.contains('dusk')
  for(const l of leaves){
   const k=l.seed
   const u=(l.u+time*(.044+.014*Math.cos(k)))%1
   const x=w*(.26+.65*u+.045*Math.sin(k+u*8)),y=h*(.32+.13*Math.sin(k*3)+.43*u+.08*Math.sin(k+u*11))
   if(pointer&&time-pointer.t<.65){
    const dx=x-pointer.x,dy=y-pointer.y,d=Math.hypot(dx,dy)
    if(d<135){const f=(135-d)*dt*2/(d+1);l.x+=dx*f;l.y+=dy*f}
   }
   l.x*=Math.exp(-dt*2);l.y*=Math.exp(-dt*2)
   ctx.save();ctx.translate(x+l.x,y+l.y);ctx.rotate(k+u*9+Math.sin(time+k))
   const s=Math.min(1.3,w/620)*(.8+.28*Math.cos(k))
   ctx.scale(s,s*(.68+.3*Math.sin(time*2+k)))
   ctx.globalAlpha=Math.min(1,u*8,(1-u)*6)*.65
   ctx.fillStyle=isDark?'#ffe1a3':k%3<1?'#965327':'#43382b'
   ctx.beginPath();ctx.moveTo(-6,0);ctx.quadraticCurveTo(0,-5,6,0);ctx.quadraticCurveTo(0,4,-6,0);ctx.fill();ctx.restore()
  }
  task=requestAnimationFrame(paint)
 }
 function update(){
  cancelAnimationFrame(task);ctx.clearRect(0,0,w,h)
  if(visible&&!document.hidden&&!reduce.matches)task=requestAnimationFrame(paint)
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(canvas)
 document.addEventListener('visibilitychange',update);reduce.addEventListener('change',update)
}
animateTree()
