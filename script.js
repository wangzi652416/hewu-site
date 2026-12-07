gsap.registerPlugin(ScrollTrigger);
const camera=document.querySelector('#camera');
const mm=gsap.matchMedia();
function portrait(){
 if(innerWidth>=650)return;
 document.querySelector('.composition').setAttribute('viewBox','0 0 1920 3000');
 const places=[[100,100],[1090,110],[100,540],[1490,400],[100,1080],[100,800],[100,2250],[100,2700],[1600,1650],[800,2490],[1280,2770],[1300,820],[100,2060],[120,2460],[850,500],[1000,700],[900,2250],[1400,2310]];
 document.querySelectorAll('#questions>g').forEach((g,i)=>{const b=g.getBBox();g.setAttribute('transform',`translate(${places[i][0]-b.x} ${places[i][1]-b.y})`)});
 Object.entries({x:250,y:1050,width:1420,height:1150}).forEach(([k,v])=>camera.setAttribute(k,v));
 const texts=document.querySelectorAll('.answer text');
 [['100','650'],['1200','2520']].forEach((v,i)=>{texts[i]?.setAttribute('x',v[0]);texts[i]?.setAttribute('y',v[1])});
}
document.fonts.ready.then(()=>{portrait();ScrollTrigger.refresh();});
mm.add('(prefers-reduced-motion: no-preference)',()=>{
 const mobile=innerWidth<650;
 gsap.from('header,.prompt',{opacity:0,y:8,duration:.8,ease:'power2.out'});
 gsap.set(camera,{opacity:0});
 const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'.journey',start:'top top',end:'bottom bottom',scrub:.65,onUpdate:s=>{document.querySelector('#header-note').textContent=s.progress<.72?'看形，还是看年代？':'古人的几何，今人的想象';document.querySelector('#step').textContent=s.progress<.32?'先猜，再看。':s.progress<.72?'把目光放远一点。':'古人的几何，今人的想象。';}}});
 tl.to('#questions>g',{opacity:0,y:-18,duration:.12,stagger:.018},.08).to('#clue-image',{opacity:0,duration:.08},.43).to(camera,{opacity:1,duration:.12},.55)
 .to(camera,{attr:{x:mobile?90:510,y:mobile?900:210,width:mobile?1740:900,height:mobile?1226:620,viewBox:'0 0 900 634'},duration:.65,ease:'power2.inOut'},.2)
 .to('.answer',{opacity:1,duration:.2,stagger:.06},.75)
 .to('.gallery',{opacity:.65,scale:1.04,duration:.55},.28)
 .to(camera,{css:{filter:'drop-shadow(0 0px 0px rgba(22,30,33,0))'},duration:.25},.5)
 .to('.progress i',{scaleX:1,duration:1.2},0);
});
mm.add('(prefers-reduced-motion: reduce)',()=>{gsap.set('#questions',{opacity:0});gsap.set('#clue-image',{opacity:0});gsap.set(camera,{attr:{x:250,y:120,width:1420,height:850,viewBox:'0 0 900 634'}});gsap.set('.answer',{opacity:1});});
document.querySelector('#replay').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
document.fonts.ready.then(()=>ScrollTrigger.refresh());

mm.add('(prefers-reduced-motion: no-preference)',()=>{
 const join=gsap.timeline({scrollTrigger:{trigger:'.joining',start:'top top',end:'bottom bottom',scrub:.7},defaults:{ease:'power2.inOut'}});
 join.from('.strip-a',{xPercent:-10,yPercent:8,duration:1},0).from('.strip-c',{xPercent:10,yPercent:-8,duration:1},0).from('.strip-b',{yPercent:-6,duration:1},0);
});


// Primary evidence is kept separate from our design interpretations.
const evidence={
 joining:{title:'水田衣 · 拼接',tag:'实物 / The Met · 30.76.8',images:['assets/robe.jpg'],body:'<p>清代十八世纪，缎地彩绣；馆方将其归为扮演女道士角色的戏曲服饰。猜谜图与封面纹样为基于馆藏照片的 AI 视觉重绘，不是原图高清修复；揭晓使用馆藏原照。</p><h3>我们从中提取什么</h3><p>这件戏曲服饰把不同颜色与材质组织在同一衣身中；我们观察色块边界与整体秩序，而不把它概括为所有清代日常服饰。页面中的三个窗口是显示方式，不是历史裁片图。</p><h3>下一步</h3><p>研究不同材料与模块之间的边界，结合真实使用场景验证连接工艺。</p><p><a href="https://www.metmuseum.org/art/collection/search/68991" target="_blank" rel="noopener">查看大都会艺术博物馆记录 ↗</a></p>'},
 rearrange:{title:'七巧桌 · 重组',tag:'实物 / 颐和园展览 · 图谱与清宫玩具旁证',images:['assets/qiqiao-original.jpg'],body:'<p>展示前景经过 AI 抠图处理，细部可能有变化；下方保留原始照片用于研究。颐和园展出的清代红木七巧桌由七件不同形状、大小的高几组成。故宫博物院的藏品说明将《七巧图》与燕几、蝶几图谱相联系。</p><p><a href="https://gygl.beijing.gov.cn/xxgk/xxgk_gyxx/202405/t20240520_3689545.html" target="_blank" rel="noopener">颐和园展览与七巧桌图像来源 ↗</a></p><h3>时代与生活</h3><p>展览将此桌定为清代，七件大小形状不同的高几可以组合。馆方也介绍了明清园林家具与空间、实用和陈设观赏的关系；这些是时代语境，不等于此桌使用者身份已经确定。</p><h3>历史图谱</h3><div class="evidence-images"><img src="assets/banquet.jpg" alt="燕几图谱"><img src="assets/butterfly.jpg" alt="蝶几图谱"></div><h3>对象边界</h3><p>《燕几图》旧题宋代黄伯思撰，《四库全书总目》对署名提出过疑问；《蝶几谱》为明代相关图谱。它们是研究组合方法的历史线索，不能据此认定这套清代七巧桌的制作年代或作者。本段研究对象是组合家具的方法。下图为故宫藏清宫玩具《七巧图》和《益智图》，用于文献旁证，不作为七巧桌家具实物展示。</p><img src="assets/puzzle-record.jpg" alt="故宫博物院藏七巧图与益智图，两套清代玩具"><h3>我们的转译方向</h3><p>模块化桌面、收纳与可重排的使用区域；产品方案尚未确定。</p><p><a href="https://www.dpm.org.cn/collection/utensil/233316.html" target="_blank" rel="noopener">故宫博物院藏品说明 ↗</a> · <a href="https://chinesepuzzles.org/puzzle/tangram-puzzle/" target="_blank" rel="noopener">图谱图像来源 ↗</a> · <a href="https://zh.wikisource.org/wiki/四庫全書總目提要/卷116" target="_blank" rel="noopener">《四库全书总目》相关记述 ↗</a></p>'},
 divide:{title:'冰裂纹窗格 · 分割',tag:'建筑构件 / 留园实景与故宫建筑研究',images:['assets/ice-window-web.webp'],body:'<p>照片为苏州留园的冰裂纹窗格，摄影 Yi Qian，来源为西交利物浦大学研究报道。展示使用同一张原始照片的图像分层。</p><h3>时代与空间</h3><p>留园实景所在的江南园林与明清时期的园林营造有关；窗棂既分隔空间，也参与框景和装饰。此照片所示窗格的具体制作年代未核实，不能直接定为明代或清代。</p><h3>算法图谱</h3><p>研究图呈现由简单分割逐步生成网络的方法，不代表此窗格的实物制作过程。图像来自西交利物浦大学的冰裂纹研究报道。</p><h3>从图案到结构</h3><p>王文涛对紫禁城建筑装饰的研究记录了冰裂纹在窗、罩、家具等处的应用，以及由中心几何单元向外延展的拼接工艺。</p><h3>我们的转译方向</h3><p>研究不规则分区、镂空与骨架。开孔尺度、边界强度和制造方式需要试验，不能仅凭纹样推定承载能力。</p><p><a href="https://www.xjtlu.edu.cn/en/news/2024/03/ice-ray-patterns-a-rediscovery-of-past-design-for-the-future" target="_blank" rel="noopener">西交利物浦大学原始报道 ↗</a> · <a href="assets/ice-research.pdf" target="_blank" rel="noopener">王文涛，《故宫学刊》2017 原文 ↗</a> · <a href="https://ylj.suzhou.gov.cn/szsylj/ylys/202404/613a96d3071d489d82e3b0f303e41754.shtml" target="_blank" rel="noopener">苏州园林木窗介绍 ↗</a></p>'},
 combine:{title:'月牙桌 · 分合',tag:'实物 / 国立历史博物馆 · 76-00216',images:['assets/moon.jpg'],body:'<p>檀木螺钿月牙桌，当前所查馆藏记录未确认具体制作年代，暂记年代未详。馆藏说明介绍半圆桌面、展腿与螺钿装饰，并说明月牙桌可成对组合为圆桌的一般构成关系。</p><h3>观察边界</h3><p>当前取得的是一张半桌照片。展示前景经 AI 抠图，局部和水印可能与原照有差异；本资料保留馆藏原照供核对。不镜像复制为所谓配套实物，也不凭照片补造桌腿接合细节。</p><h3>我们的转译方向</h3><p>分体式产品、共享边界与组合使用。重点比较独立时和组合后的空间、稳定性与用途。</p><p>图片授权：CC BY 3.0 TW及后续版本。</p><p><a href="https://tcmb.culture.tw/zh-tw/detail?id=14000074902&amp;indexCode=MOCCOLLECTIONS" target="_blank" rel="noopener">国家文化记忆库藏品记录 ↗</a></p>'},
 fold:{title:'折叠镜架 · 折叠',tag:'实物 / 中国国家博物馆 · 明末清初',images:['assets/mirror-web.webp'],body:'<p>明末清初黄花梨折叠镜架，长35、宽29、高30厘米。明代中期以后，黄花梨等硬木逐渐广泛用于高档家具；这件镜架以疏朗框架与活动支撑兼顾陈设和使用。馆藏说明记载主体为三层九格，中部可折叠支架用于承托不同大小铜镜。</p><h3>观察位置</h3><p>本页放大照片的中部支撑，帮助观察活动结构。没有足够的收拢状态图，因此不模拟文物实际折叠过程。</p><h3>我们的转译方向</h3><p>候选为分体式电脑支架。要继续验证承载、侧向稳定、防滑、倾覆与角度锁定，材料选择尚未定稿。</p><p><a href="https://www.chnmuseum.cn/zp/zpml/csp/202208/t20220812_256950.shtml" target="_blank" rel="noopener">中国国家博物馆原始记录 ↗</a> · <a href="https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32264.shtml" target="_blank" rel="noopener">明清家具展介绍 ↗</a></p>'},
 fit:{title:'圆盒多宝格 · 围合',tag:'实物 / 台北故宫博物院 · 故杂001284 · 清代十八世纪',images:['assets/curio-round.webp','assets/curio-open.webp','assets/curio-square.webp'],body:'<p>竹丝缠枝番莲圆盒多宝格，高24.5厘米、径18.5厘米，木胎，外壁拼围细竹丝并贴饰竹黄片。它是清宫收藏、收纳和赏玩小型珍玩的器具。</p><h3>四扇相连，三种整体</h3><p>四个扇形部分通过机轴相连：合拢为圆筒，展开为一字形案屏，继续反向翻转可围成方柱。各扇内部设有格层、抽屉和可旋转的格子。这里的“合”是同一组构件改变相互关系，让收纳与展示随之变化。</p><h3>图像与事实边界</h3><p>本章展示三种已记录的实物状态；滚动切换的是照片，不是连续拍摄的开合过程。照片来自嵇若昕《清内廷陈设档册中的乾隆朝竹丝缠枝番莲多宝格圆盒》，《故宫文物月刊》第367期，图四至图六及篇首图。网页前景经 AI 抠图，边缘及细部可能有变化；本弹窗保留原照供核对，不将抠图当作文物精确测绘。</p><h3>我们的转译方向</h3><p>探索可围合的桌面收纳：展开便于取用和展示，合拢减少占地。还需验证铰接位置、开合间隙、重心、夹手风险及收纳尺寸；尚无完成的产品原型。</p><p><a href="https://catalog.digitalarchives.tw/item/00/0c/c6/93.html" target="_blank" rel="noopener">典藏记录 ↗</a> · <a href="assets/curio-research.pdf" target="_blank" rel="noopener">故宫出版物原文 ↗</a></p>'}
};
const dialog=document.querySelector('#research-dialog');let evidenceTrigger;
document.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{
 const e=evidence[button.dataset.open];if(!e)return;evidenceTrigger=button;
 document.querySelector('#dialog-body').innerHTML=`<p class="evidence-tag">${e.tag}</p><h2 id="dialog-title">${e.title}</h2><div class="evidence-images">${e.images.map(src=>`<img src="${src}" alt="${e.title}研究图像">`).join('')}</div>${e.body}`;
 dialog.showModal();
}));
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>evidenceTrigger?.focus());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
mm.add('(prefers-reduced-motion: no-preference)',()=>{
 gsap.timeline({scrollTrigger:{trigger:'#rearrange',start:'top top',end:'bottom bottom',scrub:.7}}).fromTo('.qp1',{scale:.94,opacity:.8},{scale:1,opacity:1,ease:'power2.inOut',duration:.7},0).fromTo('.qiqiao-index',{y:30,opacity:.25},{y:0,opacity:1,duration:.45},.4);
 gsap.timeline({scrollTrigger:{trigger:'#divide',start:'top top',end:'bottom bottom',scrub:.7}}).fromTo('.window-photo',{scale:1.15},{scale:1,ease:'none',duration:1},0).fromTo('.window-detail',{scale:1.18,opacity:.9},{scale:.85,opacity:0,ease:'none',duration:.72},0);
 gsap.timeline({scrollTrigger:{trigger:'#combine',start:'top top',end:'bottom bottom',scrub:.6}}).fromTo('.moon-object',{xPercent:10,scale:1.08},{xPercent:-5,scale:1,ease:'none'},0).fromTo('.moon-echo',{xPercent:25,opacity:.03},{xPercent:-8,opacity:.13,ease:'none'},0);
 gsap.timeline({scrollTrigger:{trigger:'#fold',start:'top top',end:'bottom bottom',scrub:.7}}).fromTo('.mirror-view img',{scale:1.17,yPercent:4},{scale:1,yPercent:-3,ease:'none'},0).fromTo('.mirror-shadow',{yPercent:12,opacity:.04},{yPercent:-10,opacity:.12,ease:'none'},0);
});
const chapters=[...document.querySelectorAll('main>section')];
const chapterLinks=[...document.querySelectorAll('.chapter-nav a')];
const researchNav=document.querySelector('.chapter-nav');
let updateQueued=false;
function updateChapter(){
 updateQueued=false;document.body.classList.toggle('scrolled',scrollY>80);let active=chapters[0];
 for(const section of chapters){if(section.getBoundingClientRect().top<=95)active=section;else break;}
 document.body.classList.toggle('dark-chapter',active?.dataset.tone==='dark');
 const inResearch=active?.id==='joining'||['rearrange','divide','combine','fold','fit'].includes(active?.id);
 researchNav.classList.toggle('visible',inResearch);
 chapterLinks.forEach(a=>{if(a.hash==='#'+active?.id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
}
addEventListener('scroll',()=>{if(!updateQueued){updateQueued=true;requestAnimationFrame(updateChapter);}},{passive:true});
addEventListener('resize',updateChapter);updateChapter();
addEventListener('load',()=>ScrollTrigger.refresh());
mm.add('(prefers-reduced-motion: no-preference)',()=>{
 const trans=gsap.timeline({scrollTrigger:{trigger:'.object-transition',start:'top top',end:'bottom bottom',scrub:.7}});
 trans.fromTo('.float-robe',{yPercent:12,rotation:-5},{yPercent:-18,rotation:4,ease:'none'},0).fromTo('.float-mirror',{yPercent:70,rotation:5},{yPercent:-80,rotation:-5,ease:'none'},0).fromTo('.float-curio',{yPercent:65,rotation:6},{yPercent:-90,rotation:-5,ease:'none'},0);
 gsap.fromTo('.gallery-mosaic .mosaic',{y:90},{y:-90,stagger:.025,ease:'none',scrollTrigger:{trigger:'.research-gallery',start:'top bottom',end:'bottom top',scrub:.7}});
});

mm.add('(prefers-reduced-motion: no-preference)',()=>{
 gsap.fromTo('.moon-demo i:first-child',{y:-20},{y:0,ease:'none',scrollTrigger:{trigger:'#combine',start:'top top',end:'bottom bottom',scrub:true}});
 gsap.fromTo('.moon-demo i:nth-child(2)',{y:20},{y:0,ease:'none',scrollTrigger:{trigger:'#combine',start:'top top',end:'bottom bottom',scrub:true}});

});

mm.add('(prefers-reduced-motion: no-preference)',()=>{
 gsap.fromTo('.float-table',{yPercent:32,rotation:3},{yPercent:-38,rotation:-3,ease:'none',scrollTrigger:{trigger:'.object-transition',start:'top top',end:'bottom bottom',scrub:.8}});
 gsap.fromTo('.float-window',{yPercent:-20,rotation:-4},{yPercent:30,rotation:3,ease:'none',scrollTrigger:{trigger:'.object-transition',start:'top top',end:'bottom bottom',scrub:.8}});
 gsap.fromTo('.float-moon',{yPercent:8,rotation:2},{yPercent:-8,rotation:-2,ease:'none',scrollTrigger:{trigger:'.object-transition',start:'top top',end:'bottom bottom',scrub:.8}});
});

mm.add('(prefers-reduced-motion: no-preference)',()=>{
 gsap.fromTo('.recombine-concept',{x:55,opacity:0},{x:0,opacity:1,scrollTrigger:{trigger:'#rearrange',start:'top top',end:'bottom bottom',scrub:true}});
 gsap.fromTo('.fold-concept',{opacity:0,y:30},{opacity:1,y:0,scrollTrigger:{trigger:'#fold',start:'top top',end:'bottom bottom',scrub:true}});
});

mm.add('(prefers-reduced-motion: no-preference)',()=>{document.querySelectorAll('.chapter-stage:has(.scenery-layer)').forEach(stage=>{gsap.fromTo(stage.querySelector('.scenery-far'),{yPercent:-3},{yPercent:3,ease:'none',scrollTrigger:{trigger:stage.parentElement,start:'top top',end:'bottom bottom',scrub:.8}});gsap.fromTo(stage.querySelector('.scenery-near'),{yPercent:5},{yPercent:-5,ease:'none',scrollTrigger:{trigger:stage.parentElement,start:'top top',end:'bottom bottom',scrub:.8}})})});
// v54: 每个章节起点吸附——停下后若距章节边界足够近，就轻轻归位；
// 轻滑会被回弹（离开一页需要多滑一点），连续滚动不受打断。
let snapTimer=null,snapCool=0,snapBusy=false;
function snapStarts(){
  const list=chapters.map(s=>Math.round(s.getBoundingClientRect().top+scrollY));
  // 开场里的“揭晓”是一整页，但没有自己的 section：取开场最后一帧完整停住的位置
  const j=document.querySelector('.journey');
  if(j){const t=j.getBoundingClientRect().top+scrollY;list.push(Math.round(t+j.offsetHeight-innerHeight));}
  return list;
}
function scheduleSnap(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  clearTimeout(snapTimer);
  snapTimer=setTimeout(()=>{
    if(dialog.open||document.hidden||snapBusy||performance.now()<snapCool)return;
    const y=scrollY,radius=innerHeight*0.18;
    let best=null,bestD=Infinity;
    for(const start of snapStarts()){const d=Math.abs(start-y);if(d<bestD){bestD=d;best=start;}}
    if(best!==null&&bestD>2&&bestD<=radius){
      snapBusy=true;snapCool=performance.now()+800;
      scrollTo({top:best,behavior:'smooth'});
      setTimeout(()=>{snapBusy=false;},650);
    }
  },380);
}
addEventListener('scroll',scheduleSnap,{passive:true});
addEventListener('wheel',scheduleSnap,{passive:true});
mm.add('(prefers-reduced-motion: no-preference)',()=>{gsap.fromTo('.divide-sequence img',{clipPath:'inset(0 85% 0 0)'},{clipPath:'inset(0 0% 0 0)',ease:'none',scrollTrigger:{trigger:'#divide',start:'top top',end:'bottom bottom',scrub:true}})});

mm.add('(prefers-reduced-motion: no-preference)',()=>{gsap.to('.diagram-two',{opacity:1,ease:'none',scrollTrigger:{trigger:'#rearrange',start:'top top',end:'bottom bottom',scrub:true}})});

mm.add('(prefers-reduced-motion: no-preference)',()=>{const spotlight=gsap.timeline({scrollTrigger:{trigger:'.object-transition',start:'top top',end:'bottom bottom',scrub:.8}});spotlight.fromTo(['.float-robe','.float-table','.float-window','.float-moon','.float-mirror','.float-curio'],{opacity:.35},{opacity:.95,stagger:.13,duration:.12,ease:'none'},0).fromTo('.transition-labels span',{opacity:.3},{opacity:1,stagger:.13,duration:.12,ease:'none'},0)});

mm.add('(prefers-reduced-motion: no-preference)',()=>{const stage=document.querySelector('.transition-stage');gsap.fromTo(stage.querySelector('.scenery-far'),{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:'.object-transition',start:'top top',end:'bottom bottom',scrub:.8}});gsap.fromTo(stage.querySelector('.scenery-near'),{yPercent:7},{yPercent:-7,ease:'none',scrollTrigger:{trigger:'.object-transition',start:'top top',end:'bottom bottom',scrub:.8}})});
mm.add('(prefers-reduced-motion: no-preference)',()=>{gsap.fromTo('.comparison-layout figure',{y:45},{y:-25,stagger:.1,ease:'none',scrollTrigger:{trigger:'.comparison',start:'top bottom',end:'bottom top',scrub:.7}});gsap.fromTo('.chain-layout figure',{y:35},{y:-20,stagger:.1,ease:'none',scrollTrigger:{trigger:'.design-chain',start:'top bottom',end:'bottom top',scrub:.7}})});

// Three documented photographs, not a simulated disassembly of the artefact.
const curioStates=[...document.querySelectorAll('.curio-state')];
const curioButtons=[...document.querySelectorAll('[data-curio-state]')];
function showCurioState(index){
 curioStates.forEach((figure,i)=>{figure.classList.toggle('is-active',i===index);figure.setAttribute('aria-hidden',String(i!==index));});
 curioButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
}
curioButtons.forEach(button=>button.addEventListener('click',()=>showCurioState(Number(button.dataset.curioState))));
mm.add('(prefers-reduced-motion: no-preference)',()=>{
 ScrollTrigger.create({trigger:'#fit',start:'top top',end:'bottom bottom',onUpdate:self=>showCurioState(self.progress<.33?0:self.progress<.7?1:2)});
});
