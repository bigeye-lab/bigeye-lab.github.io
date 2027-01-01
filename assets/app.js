'use strict';
let visitCount=null,visitFailed=false;
let previousScrollTop=window.scrollY, scrollingUp=false;
const revealObserver='IntersectionObserver' in window ? new IntersectionObserver(updateReveals) : null;

const chapterBanner=document.createElement('header');
chapterBanner.className='page-head';
chapterBanner.innerHTML='<div class="wrap"><div class="kicker"><i></i><span>BIGEYE LAB &nbsp; / &nbsp; <span class="chapter-label"></span></span></div><h1></h1></div>';
let sectionEntrances=[];
function mast(section){
 const nav=Object.keys(dict).filter(k=>k!=='search').map(k=>`<a href="${href(k)}" ${section===k?'aria-current="page"':''}>${sectionName(k)}</a>`).join('');
 return `<div class="wrap mast-inner"><a class="brand" href="#/home" aria-label="${t('大眼睛实验室首页','BIGEYE home')}"><img class="thu-logo" src="assets/brand/thu.png" alt="${t('清华大学','Tsinghua University')}"><i class="brand-divider" aria-hidden="true"></i><img class="bigeye-logo" src="assets/brand/bigeye-emblem.png" alt="BIGEYE"><span class="brand-caption"><b>${t('大眼睛实验室','BIGEYE Laboratory')}</b></span></a><nav id="nav" aria-label="${t('主导航','Main navigation')}">${searchForm('nav-search',section==='search'?(searchParams().get('q')||''):'',true)}${nav}</nav><div class="header-tools"><a class="mobile-search" href="#/search" aria-label="${t('全站搜索','Site search')}">${icon('search')}</a><button id="language" lang="${t('en','zh')}" aria-label="${t('Switch to English','切换为中文')}">${icon('globe')}${t('EN','中')}</button><button id="menu" aria-controls="nav" aria-expanded="false" aria-label="${t('展开导航','Open menu')}">${icon('menu')}</button></div></div>`;
}
function footer(){
 const contact=people.filter(p=>['lead','faculty'].includes(p.group)).map(p=>`<div class="contact"><b>${e(name(p))}</b><span>${mail(p.email)}</span>${p.phone?`<a href="tel:${e(p.phone.replace(/[^+\d]/g,''))}">${e(p.phone)}</a>`:''}</div>`).join('');
 return `<div class="foot-landscape" aria-hidden="true">
   <picture><source media="(max-width:760px)" srcset="assets/campus/auditorium-level-mobile.webp">
   <img src="assets/campus/auditorium-level.webp" width="2846" height="603" alt=""></picture>
 </div><div class="wrap"><div class="foot-grid"><div class="foot-brand"><img src="assets/brand/bigeye-emblem-white.png" alt="BIGEYE"><h2>${t('大眼睛实验室','BIGEYE Laboratory')}</h2><small>${t('北京：北京市清华大学 FIT 大楼 3-120','Beijing: Room 3-120, FIT Building, Tsinghua University')}</small><br><small>${t('深圳：深圳市清华大学深圳国际研究生院信息大楼 1808','Shenzhen: Room 1808, Information Building, Tsinghua Shenzhen International Graduate School')}</small></div><div><h3>${t('联系我们','Contact')}</h3>${contact}<small>${t('有意见反馈可以联系我们。','Contact us with your feedback.')}</small></div><div class="foot-links"><h3>${t('相关链接','Resources')}</h3>${ext('https://www.tsinghua.edu.cn/',t('清华大学','Tsinghua University'))}${SITE.repository?ext(SITE.repository,'GitHub'):'<span>GitHub · '+t('仓库待公开','Repository pending')+'</span>'}<small id="visitor"></small></div></div><div class="copyright">© BIGEYE Laboratory <span>TSINGHUA UNIVERSITY</span></div></div>`;
}
function showVisitor(){
 const el=$('#visitor');
 if(!el)return;
 if(location.origin!==SITE.visitorOrigin){el.hidden=true;return;}
 el.title=t('按日去重的访客数累计值','Sum of daily unique visitors');
 const value=visitCount!==null?visitCount.toLocaleString():visitFailed?t('暂不可用','Unavailable'):t('读取中','Loading');
 el.textContent=t('累计访客','Total visitors')+'　'+value;
}
async function countVisitor(){
 if(location.origin!==SITE.visitorOrigin)return;
 try{
  const response=await fetch('https://cdn.busuanzi.cc/api.php',{
   method:'POST',credentials:'omit',referrerPolicy:'origin',signal:AbortSignal.timeout(8000),
   body:JSON.stringify({url:SITE.visitorOrigin+'/',referrer:''})
  });
  if(!response.ok)throw new Error('Counter unavailable');
  const data=await response.json();
  const count=data.busuanzi_site_uv;
  if(!/^\d+$/.test(String(count))||!Number.isSafeInteger(Number(count)))throw new Error('Invalid count');
  visitCount=Number(count);
 }catch{visitFailed=true;}
 showVisitor();
}
function bindChrome(section,id){
 $('#language').onclick=()=>{
   const scroll=window.scrollY;lang=t('en','zh');storage.set('bigeye-language',lang);
   render(false);window.scrollTo(0,scroll);$('#language').focus({preventScroll:true});
 };
 $('#menu').onclick=()=>{let open=$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',String(open));$('#menu').setAttribute('aria-label',open?t('收起导航','Close menu'):t('展开导航','Open menu'));$('#menu').innerHTML=icon(open?'close':'menu');};
 if(section==='home'){startSlides();startGallery();}
 else if(section==='papers')bindPapers(id);
 bindSearchForms();
 $$('[data-album]').forEach(tile=>tile.onclick=ev=>{ev.preventDefault();showAlbum(albums.find(a=>a.id===tile.dataset.album),Number(tile.dataset.photo||0));});
 showVisitor();
}
let directoryFrame=0;
function updateDirectory() {
  const topButton=$('#back-top');
  topButton.hidden=!(['people','papers'].includes(document.body.dataset.section) || $('.news-story'))||window.scrollY<280;
  const nav=$('.directory');
  if(!nav)return;
  const sections=$$('[data-directory-id]');
  const mobile=window.matchMedia('(max-width:760px)').matches;
  const stickyBottom=$('#mast').getBoundingClientRect().bottom+(mobile?nav.getBoundingClientRect().height:0);
  const readingLine=Math.max(stickyBottom,parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0)+24;
  let active=sections[0]?.dataset.directoryId;
  for(const section of sections) {
    if(section.getBoundingClientRect().top>readingLine)break;
    active=section.dataset.directoryId;
  }
  if(nav.closest('#year-nav'))syncYearDirectory(active);
  for(const a of $$('[data-section-id]',nav)) {
    if(a.dataset.sectionId!==active){a.removeAttribute('aria-current');continue;}
    if(a.hasAttribute('aria-current'))continue;
    a.setAttribute('aria-current','location');
    const row=a.getBoundingClientRect(),box=nav.getBoundingClientRect();
    if(mobile){
      const list=$('nav',nav);
      if(row.right>box.right)list.scrollLeft+=row.right-box.right;
      else if(row.left<box.left)list.scrollLeft-=box.left-row.left;
    }else if(row.bottom>box.bottom)nav.scrollTop+=row.bottom-box.bottom+10;
    else if(row.top<box.top)nav.scrollTop-=box.top-row.top+10;
  }
}
function scheduleDirectory() {
  if(directoryFrame)return;
  directoryFrame=requestAnimationFrame(()=>{directoryFrame=0;updateDirectory();});
}
window.addEventListener('scroll',()=>{
  const top=Math.max(0,window.scrollY);
  if(top!==previousScrollTop)scrollingUp=top<previousScrollTop;
  previousScrollTop=top;
  scheduleDirectory();
},{passive:true});
window.addEventListener('resize',scheduleDirectory);

function jump(section,id){
 const target=section==='papers'&&id.startsWith('page-')?$('#paper-list'):document.getElementById('item-'+(section==='people'&&id==='alumni'?'postdocAlumni':id));
 if(target){target.scrollIntoView({block:'start'});target.classList.remove('located');requestAnimationFrame(()=>target.classList.add('located'));}
 else window.scrollTo(0,0);
}
function updateReveals(entries) {
  for(const {target,isIntersecting,boundingClientRect,rootBounds} of entries){
    if(!isIntersecting){
      // Rearm only after the component has left through the bottom of the viewport.
      target.classList.remove('entering');
      target.classList.toggle('revealed',boundingClientRect.top < (rootBounds?.bottom ?? innerHeight));
    }else if(!target.classList.contains('revealed')){
      target.classList.add('revealed');
      target.classList.toggle('entering',!scrollingUp);
    }
  }
}
const scrollComponents=[
  '.reveal', '.history-window', '.partners .section-name', '.partner-marks li',
  '.home-gallery .split-head', '.gallery-carousel',
  '.group > h2', '.person-profile', '.group .table-scroll tr', '.group .empty',
  '.paper', '.paper-toolbar', '.archive-content > .split-head', '.albums-grid .album-tile', '.project',
  '.search-page .full-search', '.result-count', '#full-results .result', '.pagination',
  '.foot-grid > div', '.copyright'
].join(',');
function observeReveals(root=document) {
  if(!revealObserver)return;
  for(const el of $$(scrollComponents,root)) {
    el.classList.add('reveal-ready');
    revealObserver.observe(el);
  }
}
function render(navigate=true){
 stopSlides?.();
 stopSlides=null;
 clearInterval(galleryTimer);galleryResize?.disconnect();revealObserver?.disconnect();if($('#viewer').open)$('#viewer').close();
 let [,section,id]=location.hash.split('?')[0].split('/');if(!Object.hasOwn(dict,section))section='home';
 try{id=id?decodeURIComponent(id):'';}catch{id='';}
 if(section==='papers'&&!id&&navigate)paperView.page=1;
 if(section==='papers'&&id){const p=papers.find(p=>p.id===id);if(p)checkedVenues.get(p.type||'other')?.add(p.venue);}
 const changedSection = document.body.dataset.section !== section;
 const hadBanner=chapterBanner.isConnected;
 for(const animation of sectionEntrances)animation.cancel();
 sectionEntrances=[];
 document.body.dataset.section=section;
 document.documentElement.lang=t('zh-CN','en');document.title=sectionName(section)+' · '+t('大眼睛实验室','BIGEYE Laboratory');
 $('#mast').innerHTML=mast(section);$('#foot').innerHTML=footer();
 const content=$('#page-content');
 content.innerHTML=({home,people:peopleSection,papers:papersSection,projects:projectsSection,albums:albumsSection,news:newsSection,search:searchSection})[section](id);
 const storyTitle=section==='news' ? $('.news-story h1',content) : null;
 const showBanner=section!=='home' && section!=='search' && !storyTitle;
 if(showBanner){
   $('.chapter-label',chapterBanner).textContent=dict[section][1].toUpperCase();
   $('h1',chapterBanner).textContent=sectionName(section);
   if(!hadBanner)content.before(chapterBanner);
 }else chapterBanner.remove();
 const backTop=$('#back-top'),backLabel=t('回到顶部','Back to top');
 backTop.innerHTML='<span aria-hidden="true">↑</span><span class="back-label">'+backLabel+'</span>';
 backTop.setAttribute('aria-label',backLabel);backTop.title=backLabel;
 backTop.onclick=()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});$('#main').focus({preventScroll:true});};
 if(navigate && (changedSection || storyTitle || (showBanner && !hadBanner)) && !matchMedia('(prefers-reduced-motion: reduce)').matches){
   const targets=hadBanner && showBanner ? [chapterBanner.firstElementChild,content] : [$('#main')];
   sectionEntrances=targets.map(target=>target.animate(
     [{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],
     {duration:490,easing:'cubic-bezier(.2,.65,.25,1)'}
   ));
 }
 if(storyTitle) document.title=storyTitle.textContent+' · '+sectionName('news');
 bindChrome(section,id);
 scheduleDirectory();
 observeReveals();
 if(navigate){$('#main').focus({preventScroll:true});if(id)requestAnimationFrame(()=>jump(section,id));else window.scrollTo(0,0);}
}
$('.skip').onclick=ev=>{ev.preventDefault();$('#main').focus();$('#main').scrollIntoView();};
window.addEventListener('hashchange',()=>render());
document.addEventListener('click',ev=>{
 const a=ev.target.closest('a');if(a?.getAttribute('href')===location.hash&&!a.hasAttribute('data-album')){const [,sec,id]=location.hash.split('/');if(id)jump(sec,decodeURIComponent(id));else window.scrollTo(0,0);$('#nav')?.classList.remove('open');}
});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&$('#nav')?.classList.contains('open')){$('#menu').click();$('#menu').focus();}});
render();countVisitor();

