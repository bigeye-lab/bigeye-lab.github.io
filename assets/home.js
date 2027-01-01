'use strict';
// Auto-advance regardless of the system motion preference; the pause control remains available.
let stopSlides, slideIndex=0, userPaused=false;
const acceptedPaper = paper => ['conference','journal'].includes(paper.type) && !/^(arxiv|biorxiv|medrxiv)$/i.test(paper.venue || '');
const acceptedPapers = chronological(papers.filter(acceptedPaper));
const featuredNews = chronological(news.filter(item => item.featured)).map(item => ({
  ...item, kind: 'news', zh: item.title, shortEn: item.en
}));
const features = [...featuredNews, ...acceptedPapers.slice(0, SITE.featuredCount || 5)];
const featureTitle = paper => t(paper.zh || paper.title, paper.shortEn || paper.title);

function slidePanel(paper, index) {
  const authors = paper.kind === 'news' ? t('实验室研究动态','Lab research highlights') : (Array.isArray(paper.authors) ? paper.authors.join(', ') : paper.authors);
  const artwork = safeURL(paper.figure);
  const active = index === slideIndex;
  return `<div class="research-slide${artwork ? '' : ' no-art'}" data-slide="${index}"${active ? '' : ' inert'}>
    ${artwork ? `<figure class="research-figure"><img src="${artwork}" alt="${e(t(paper.figureAlt || paper.coverAlt, paper.figureAltEn || paper.coverAltEn) || paper.title)}" draggable="false"${active ? ' fetchpriority="high"' : ''}></figure>` : ''}
    <div class="research-copy">
      <div class="research-meta">${e(paper.kind === 'news' ? t('新闻','News') : paper.venue)} <span>/</span> ${e(stamp(paper.date || paper.year))}</div>
      <div class="research-authors">${e(authors)}</div>
      <h1>${e(featureTitle(paper))}</h1>
      <p>${e(summary(paper))}</p>
      <a class="research-link" href="${href(paper.kind === 'news' ? 'news' : 'papers',paper.id)}">${paper.kind === 'news' ? t('阅读新闻','Read news') : t('阅读论文','Explore paper')} ${icon('next')}</a>
    </div>
  </div>`;
}
function slideControl(direction, edge = false) {
  const label = direction === 'prev' ? t('上一条','Previous slide') : t('下一条','Next slide');
  return `<button class="${edge ? 'edge-control' : 'dot-control'} ${direction}" data-step="${direction === 'prev' ? -1 : 1}" aria-label="${label}">${edge ? icon(direction) : '<span aria-hidden="true">'+(direction==='prev'?'◀':'▶')+'</span>'}</button>`;
}
function slider() {
  const panels = features.map(slidePanel);
  const dots = features.map((paper,i) => `<button class="slide-dot" data-index="${i}" aria-label="${e((i+1)+' / '+features.length+' · '+featureTitle(paper))}" aria-pressed="${i === slideIndex}"><span></span></button>`).join('');
  return `<section class="hero" aria-label="${t('最新研究进展','Recent research highlights')}">
    <canvas class="hero-ribbons" aria-hidden="true"></canvas>
    <div id="slidepanel">${panels.join('') || `<h1>${t('大眼睛实验室','BIGEYE Laboratory')}</h1>`}</div>
    ${features.length > 1 ? slideControl('prev',true)+slideControl('next',true)+
      `<div class="dots-wrap"><div class="dot-bar">${slideControl('prev')}${dots}${slideControl('next')}</div><button class="pause-slide" id="pause"></button></div>` : ''}
  </section>`;
}
function startSlides() {
  const hero = $('.hero'), track = $('#slidepanel');
  const ribbons = mountHeroRibbons(hero);
  let timer;
  stopSlides = () => {
    clearInterval(timer);
    ribbons?.dispose();
  };
  if (features.length < 2) return;
  const pause = $('#pause'), dots = $$('.slide-dot',hero);
  function show(index) {
    const next = (index + features.length) % features.length;
    if (next === slideIndex) return;
    track.children[slideIndex].inert = true;
    dots[slideIndex].setAttribute('aria-pressed','false');
    slideIndex = next;
    track.children[next].inert = false;
    dots[next].setAttribute('aria-pressed','true');
  }
  function schedule() {
    clearInterval(timer);
    if (!userPaused) timer = setInterval(() => {
      if (!document.hidden && hero.getBoundingClientRect().bottom>0 && !document.activeElement?.closest('.research-copy')) show(slideIndex+1);
    },5000);
  }
  function updatePause() {
    pause.innerHTML = icon(userPaused ? 'play' : 'pause');
    pause.setAttribute('aria-label',userPaused ? t('播放轮播','Play slideshow') : t('暂停轮播','Pause slideshow'));
    schedule();
  }
  let touchStart, swiped = false;
  track.addEventListener('pointerdown',event => {
    swiped = false;
    if (event.pointerType === 'touch' && event.isPrimary) {
      touchStart = {x:event.clientX,y:event.clientY};
    } else {
      touchStart = null;
    }
  });
  track.addEventListener('pointercancel',() => { touchStart = null; });
  track.addEventListener('pointerup',event => {
    if (!touchStart) return;
    const dx = event.clientX-touchStart.x, dy = event.clientY-touchStart.y;
    touchStart = null;
    if (Math.abs(dx)>50 && Math.abs(dx)>1.4*Math.abs(dy)) {
      swiped = true;
      show(slideIndex + (dx<0 ? 1 : -1));
      schedule();
    }
  });
  track.addEventListener('click',event => {
    if (swiped && event.detail>0) event.preventDefault();
  });
  hero.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button === pause) {userPaused = !userPaused;updatePause();return;}
    show(button.hasAttribute('data-index') ? Number(button.dataset.index) : slideIndex+Number(button.dataset.step));
    schedule();
  };
  updatePause();
}
function miniCard(section,rows,emptyMessage='') {
 const label=sectionName(section);
 const content=rows.length?'<ul>'+rows.join('')+'</ul>':emptyMessage?'<p class="empty-mini">'+e(emptyMessage)+'</p>':'';
 return `<section class="mini reveal" data-mini="${section}">
   <div class="mini-top"><h3>${label}</h3><a class="more" href="${href(section)}" aria-label="${e(label+' · '+t('更多','More'))}">${t('更多','More')}</a></div>
   ${content}
 </section>`;
}

let galleryTimer, galleryResize;
function galleryCarousel() {
  const photos=albums.flatMap(a=>a.photos.map((_,i)=>albumTile(a,i)));
  if(!photos.length)return '';
  // Matching copies on either side allow native touch scrolling through the loop boundary.
  const copies=photos.map(tile=>tile.replace(/ id="[^"]+"/,' tabindex="-1" aria-hidden="true"')).join('');
  const control=(step,label)=>`<button class="gallery-arrow" data-gallery-step="${step}" aria-label="${e(label)}"><span aria-hidden="true">${step<0?'◀':'▶'}</span></button>`;
  return `<div class="gallery-carousel"><div class="gallery-track" data-count="${photos.length}">${copies}${photos.join('')}${copies}</div>${control(-1,t('上一张照片','Previous photo'))}${control(1,t('下一张照片','Next photo'))}</div>`;
}
function startGallery() {
  const frame=$('.gallery-carousel'),track=$('.gallery-track');
  if(!track)return;
  const count=Number(track.dataset.count);
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let slideWidth=0, galleryIndex=0;
  function measure() {
    slideWidth=track.children[1].offsetLeft-track.children[0].offsetLeft;
    track.scrollLeft=(count+galleryIndex)*slideWidth;
  }
  function normalize() {
    if(!slideWidth)return;
    const index=Math.round(track.scrollLeft/slideWidth);
    galleryIndex=((index%count)+count)%count;
    if(index<count||index>=count*2) track.scrollLeft=(count+galleryIndex)*slideWidth;
  }
  function advance(step) {
    normalize();
    const start=Math.round(track.scrollLeft/slideWidth);
    track.scrollTo({left:(start+step)*slideWidth,behavior:motion.matches?'instant':'smooth'});
  }
  measure();
  galleryResize=new ResizeObserver(measure);
  galleryResize.observe(track);
  track.addEventListener('scrollend',normalize);
  $$('[data-gallery-step]',frame).forEach(button=>button.onclick=()=>advance(Number(button.dataset.galleryStep)));
  galleryTimer=setInterval(()=>{
    const box=frame.getBoundingClientRect();
    if(!motion.matches&&!document.hidden&&!$('#viewer').open&&!frame.matches(':hover,:focus-within')&&box.top<innerHeight&&box.bottom>0)advance(1);
  },5200);
}

function partnerSection() {
  const marks=window.PARTNERS.map((p,index)=>`<li style="--step:${index}">
    <a href="${safeURL(p.url)}" target="_blank" rel="noopener noreferrer">
      <img src="assets/partners/${e(p.mark)}" alt="${e(t(...p.name))}" loading="lazy">
    </a>
  </li>`).join('');
  return `<section class="wrap partners" id="item-partners">
    ${sectionTitle('合作单位','Collaborating institutions')}
    <ul class="partner-marks">${marks}</ul>
  </section>`;
}

function home(){
 const staff=people.filter(p=>['lead','faculty'].includes(p.group));
 const roster=people.filter(p=>p.group==='phd'||p.group==='masters');
 const memberRows=roster.map(p=>`<li>${localLink('people',p)}<small>${e(t(...groups[p.group]))}</small></li>`);
 const entry=(item,section,meta)=>`<li><small>${e(meta)}</small>${localLink(section,item)}</li>`;
 const paperRows=acceptedPapers.slice(0,3).map(p=>entry(p,'papers',p.venue+' · '+p.year));
 const projectRows=chronological(projects).slice(0,4).map(p=>entry(p,'projects',p.date||p.reference||t('项目档案','Project archive')));
 const newsRows=chronological(news).slice(0,10).map(n=>entry(n,'news',stamp(n.date)));
 return slider()+`<div class="wrap home-overview">
 <div id="item-overview" class="overview-intro reveal">${sectionTitle('实验室概览','Lab overview')}<p>${t('清华大学大眼睛实验室由自动化系张长水教授领衔，在北京、深圳两地开展研究，深圳实验室由崔森负责。','Led by Professor Changshui Zhang of the Department of Automation, BIGEYE operates in Beijing and Shenzhen. Sen Cui leads the Shenzhen laboratory.')}</p></div>
 ${historyTimeline()}
 <div class="overview-grid" id="item-overview-cards">
 <aside class="faculty-rail reveal"><div class="kicker">FACULTY</div><h3>${t('导师','Faculty')}</h3>${staff.map(p=>`<article><a href="${href('people',p.id)}"><img loading="lazy" src="${safeURL(p.photo)}" alt="${e(name(p))}"></a><div><h4>${personName(p)}</h4><small>${e(t(p.title,p.titleEn))}</small></div><div class="campus-note">${e(t(p.affiliation,p.affiliationEn))}${p.office?'<br>'+e(t(p.office,p.officeEn)):''}</div><p>${e(t(p.focus,p.focusEn))}</p></article>`).join('')}</aside>
 <div class="minis">
   ${miniCard('people',memberRows)}
   ${miniCard('papers',paperRows)}
   ${miniCard('news',newsRows,t('暂无新闻动态','No news published yet.'))}
   ${miniCard('projects',projectRows)}
 </div></div></div>
 ${partnerSection()}
 <section class="home-gallery"><div class="wrap"><div class="split-head">${sectionTitle('影像相册','Lab gallery')}<a class="more" href="#/albums">${t('浏览相册','View gallery')} ${icon('plus')}</a></div>${galleryCarousel()}</div></section>`;
}


function historyTimeline() {
  const milestones = window.MILESTONES;
  if (!milestones.length) return '';
  const columnWidth = 920 / milestones.length; // The year columns fill 92% of the artboard.
  const markerX = index => (index + .5) * columnWidth;
  const lastX = markerX(milestones.length - 1);
  const peakX = 927;
  const rise = 86;
  const heightAt = x => rise * (1 - (x / lastX) ** 2);
  // Both strokes and the year markers follow the same quadratic. The join has a continuous tangent.
  function arc(from, to) {
    const controlX = (from + to) / 2;
    const controlY = rise * (1 - from * to / lastX ** 2);
    return `M${from} ${heightAt(from)} Q${controlX} ${controlY} ${to} ${heightAt(to)}`;
  }
  return `<div class="lab-history">
    <section class="history-window" aria-label="${t('实验室历史时间线','Lab timeline')}" tabindex="0">
      <div class="history-artboard">
        <svg class="history-path" viewBox="0 -36 1000 132" preserveAspectRatio="none" aria-hidden="true">
          <path class="history-line" d="${arc(12, lastX)}"/>
          <path class="history-ascent" d="${arc(lastX, peakX)}"/>
        </svg>
        <ol style="--columns:${milestones.length}">${milestones.map(({year, title, detail, image, imageAlt, imageAltEn, url},i) => `<li style="--step:${i}; --offset:${heightAt(markerX(i))}px"${image?' class="has-art"':''}>
          <span class="milestone-year">${e(year)}</span>
          ${image?`<figure class="milestone-art"><img src="${safeURL(image)}" alt="${e(t(imageAlt,imageAltEn))}" loading="lazy" decoding="async"></figure>`:''}
          <h3>${referencedText(url,t(...title))}</h3>
          <p>${e(t(...detail))}</p>
        </li>`).join('')}</ol>
      </div>
    </section>
  </div>`;
}
