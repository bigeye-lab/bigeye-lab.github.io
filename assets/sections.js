'use strict';
function graduationYear(person) {
 const recorded=String(person.graduation||'').match(/\b\d{4}\b/);
 if(recorded)return recorded[0];
 const studyYears=String(person.period||'').match(/\b\d{4}\b/g)||[];
 if(studyYears.length>=2)return studyYears.at(-1);
 return person.defenseYear||'—';
}
function peopleSection(){
 const links=Object.keys(groups).map(k=>[k,t(...groups[k])]);
 return `<div class="wrap chapter">${directory(links,'people')}<div class="chapter-body">${links.map(([key,label])=>{
 const entries=people.filter(p=>p.group===key);
 const faculty=['lead','faculty'].includes(key);
 let inside;
 if(faculty)inside=entries.map(p=>`<article class="person-profile" id="item-${e(p.id)}"><img src="${safeURL(p.photo)}" alt="${e(name(p))}"><div><div class="kicker">${e(lang==='zh'?p.en:p.name)}</div><h3>${personName(p)}</h3><p class="role">${e(t(p.title,p.titleEn))}</p><div class="campus-note">${e(t(p.affiliation,p.affiliationEn))}</div><p>${e(t(p.focus,p.focusEn))}</p><div class="email-line">${mail(p.email)}</div></div></article>`).join('');
 else {
  const alumni=key.endsWith('Alumni'),intern=key==='intern';
  const degreeAlumni=key==='phdAlumni'||key==='mastersAlumni';
  const timeHeading=degreeAlumni?t('毕业时间','Graduation year'):alumni?t('在站时间','Postdoctoral period'):t('入学年份','Year admitted');
  const yearNote=t('优先采用毕业记录或就读结束年份；仅有学位论文记录时采用答辩年份。','Based on graduation or study end dates. The defense year is used when only a thesis record is available.');
  const showInterests=entries.some(p=>p.interests);
  let heads=intern?[t('姓名','Name'),t('访问起始','Start date'),t('访问时年级','Year of study'),t('院校 / 学院','Institution / School'),t('主页','Website')]:[t('姓名','Name'),timeHeading,...(showInterests?[t('研究兴趣','Research interests')]:[]),...(alumni?[t('经历','Experience')]:[])];
  function row(p){
   const period=degreeAlumni?graduationYear(p):p.period||'—';
   const defenseRecord=p.degreeHistory?.find(d=>d.defenseDate===p.defenseDate);
   const when=alumni&&defenseRecord?.source?ext(defenseRecord.source,period,'degree-record'):e(period);
   const person=personName(p);
   const school=[t(p.school,p.schoolEn||p.school),t(p.college,p.collegeEn||p.college)].filter(Boolean).join(' / ');
   const highlight=referencedText(p.destinationSource,t(p.destination,p.destinationEn||p.destination)||'—','degree-record');
   const interests=e(t(p.interests,p.interestsEn||p.interests)||'—');
   const data=intern?[person,e(period),e(t(p.grade,p.gradeEn||p.grade)||'—'),e(school||'—'),ext(p.url,t('主页','Website'))||'—']:[person,when,...(showInterests?[interests]:[]),...(alumni?[highlight]:[])];
   return `<tr id="item-${e(p.id)}">${data.map(d=>'<td>'+d+'</td>').join('')}</tr>`;
  }
  inside=`<div class="table-scroll"><table${alumni?' class="alumni-table"':''}><thead><tr>${heads.map(h=>'<th scope="col"'+(degreeAlumni&&h===timeHeading?' title="'+e(yearNote)+'"':'')+'>'+h+'</th>').join('')}</tr></thead><tbody>${entries.map(row).join('')}</tbody></table></div>${entries.length?'':'<p class="empty">'+t('成员资料整理中。','Member details are being compiled.')+'</p>'}`;
 }
 return `<section id="item-${key}" data-directory-id="${key}" class="group"><h2>${e(label)}</h2>${inside}</section>`;
 }).join('')}</div></div>`;
}
const venueMap = new Map();
for (const p of papers) {
  const kind = p.type || 'other';
  if (!venueMap.has(kind)) venueMap.set(kind,new Set());
  venueMap.get(kind).add(p.venue);
}
const checkedVenues = new Map([...venueMap].map(([kind,venues]) => [kind,new Set(['conference','journal'].includes(kind) ? venues : [])]));
const paperView = {page:1,size:50,kind:null};
const pageSizes = [25,50,100];

const yearDirectory = {pinned:storage.get('bigeye-all-years')==='1', collapsedAt:null, active:null};
function syncYearDirectory(active) {
  const nav=$('#year-nav'),button=$('#year-toggle');
  if(!button)return;
  const links=$$('[data-section-id]',nav);
  const older=links.findIndex(a=>a.dataset.sectionId===active)>=10;
  if(yearDirectory.active!==active)yearDirectory.collapsedAt=null;
  yearDirectory.active=active;
  const expanded=yearDirectory.pinned || (older && yearDirectory.collapsedAt!==active);
  links.forEach((link,index)=>link.hidden=index>=10&&!expanded);
  button.setAttribute('aria-expanded',String(expanded));
  button.textContent=expanded?t('收起','Collapse'):t('展开全部','Show all years');
}


function paperRow(p) {
  const links = (p.paper ? ext(p.paper,'Paper','paper-link') : ext(p.source,t('原始书目','Record'),'paper-link')) + ext(p.page,'Page','paper-link');
  return `<article class="paper" id="item-${e(p.id)}">
    <div class="paper-meta"><div><span>${e(p.venue)}</span> ${e(p.year)}</div><div class="paper-resources">${links}</div></div>
    <h3>${e(p.title)}</h3><p>${e(Array.isArray(p.authors) ? p.authors.join(', ') : p.authors)}</p>
  </article>`;
}
function venueFilter() {
  const kinds = Object.keys(types).filter(k=>venueMap.has(k));
  return `<details open class="filters"><summary>${icon('filter')}${t('筛选期刊与会议','Filter by venue')} ${icon('down')}</summary>
    <div class="filter-controls"><div class="kind-buttons">${kinds.map(k=>`<div class="kind-button">
      <input type="checkbox" data-type="${k}" aria-label="${e(t('选择全部','Select all ') + t(...types[k]))}">
      <button data-expand="${k}" aria-controls="venue-panel">${t(...types[k])} ${icon('down')}</button></div>`).join('')}</div>
      <div class="filter-actions"><button data-all="1">${t('全选','Select all')}</button><button data-all="0">${t('全不选','Clear all')}</button></div>
    </div><div id="venue-panel" hidden></div></details>`;
}
function renderVenuePanel() {
  const kind=paperView.kind;
  const panel=$('#venue-panel');
  for (const button of $$('[data-expand]')) button.setAttribute('aria-expanded',String(button.dataset.expand===kind));
  panel.hidden=!kind;
  if (!kind) {panel.innerHTML='';return;}
  const venues=[...venueMap.get(kind)].sort((a,b)=>a.localeCompare(b));
  panel.innerHTML=`<div class="venue-options" aria-label="${t(...types[kind])}">${venues.map(v=>`<label><input type="checkbox" data-venue="${e(v)}">${e(v)}</label>`).join('')}</div>`;
}
function syncFilter() {
  for (const input of $$('[data-type]')) {
    const kind=input.dataset.type, count=checkedVenues.get(kind).size, total=venueMap.get(kind).size;
    input.checked=count===total;
    input.indeterminate=count>0 && count<total;
  }
  for (const input of $$('[data-venue]')) input.checked=checkedVenues.get(paperView.kind).has(input.dataset.venue);
}
const paperPageURL=(page,size)=>href('papers','page-'+page+'-'+size);
function pager(total,view=paperView,pageURL=paperPageURL) {
  if (!total) return '';
  const {page,size}=view;
  const pages=Math.ceil(total/size);
  const link=(n,text,attrs='')=>`<a href="${e(pageURL(n,size))}" ${attrs}>${e(text)}</a>`;
  const numbers=[1,...Array.from({length:5},(_,i)=>page-2+i),pages].filter(n=>n>=1&&n<=pages);
  const unique=[...new Set(numbers)].sort((a,b)=>a-b);
  const sequence=unique.map((n,i)=>(i&&n>unique[i-1]+1?'<span class="ellipsis">…</span>':'')+link(n,n,n===page?'aria-current="page"':'')).join('');
  return `<nav class="pagination" aria-label="${t('分页导航','Pagination')}"><div class="page-numbers">
    ${page>1?link(page-1,t('上一页','Previous')):''}${sequence}${page<pages?link(page+1,t('下一页','Next')):''}</div>
    <div class="page-settings"><label>${t('每页','Per page')} <select id="page-size">${pageSizes.map(n=>`<option value="${n}" ${n===size?'selected':''}>${n}</option>`).join('')}</select></label>
    <form id="page-go"><label>${t('跳至','Page')} <input aria-label="${t('页码','Page number')}" type="number" min="1" max="${pages}" required value="${page}"> / ${pages}</label><button>${t('跳转','Go')}</button></form></div></nav>`;
}
function bindPager(view,pageURL,listSelector) {
  const selector=$('#page-size');
  if(!selector)return;
  selector.onchange=()=>{
    const first=(view.page-1)*view.size;
    const size=Number(selector.value);
    location.hash=pageURL(Math.floor(first/size)+1,size);
  };
  $('#page-go').onsubmit=event=>{
    event.preventDefault();
    const url=pageURL(Number($('#page-go input').value),view.size);
    if(location.hash===url)$(listSelector).scrollIntoView();else location.hash=url;
  };
}
function filteredPapers() {
  return chronological(papers.filter(p=>checkedVenues.get(p.type||'other')?.has(p.venue)));
}
function drawPapers(target='') {
  const selected=filteredPapers();
  const pageRoute=/^page-(\d+)-(25|50|100)$/.exec(target);
  if(pageRoute) {paperView.page=Number(pageRoute[1]);paperView.size=Number(pageRoute[2]);}
  else if(target) {
    const index=selected.findIndex(p=>p.id===target || String(p.year)===target);
    if(index>=0) paperView.page=Math.floor(index/paperView.size)+1;
  }
  const pages=Math.max(1,Math.ceil(selected.length/paperView.size));
  paperView.page=Math.max(1,Math.min(pages,paperView.page));
  const start=(paperView.page-1)*paperView.size;
  const slice=selected.slice(start,start+paperView.size);
  const years=[...new Set(selected.map(p=>p.year))];
  const yearNav=$('#year-nav'),oldScroll=$('.directory',yearNav)?.scrollTop||0;
  yearNav.innerHTML=directory(years.map(y=>[String(y),y]),'papers');
  const sidebar=$('.directory',yearNav);
  if(years.length>10) {
    sidebar.insertAdjacentHTML('beforeend','<button id="year-toggle" type="button"></button>');
    $('#year-toggle').onclick=()=>{
      const wasExpanded=$('#year-toggle').getAttribute('aria-expanded')==='true';
      yearDirectory.pinned=!wasExpanded;
      storage.set('bigeye-all-years',yearDirectory.pinned?'1':'0');
      yearDirectory.collapsedAt=wasExpanded?yearDirectory.active:null;
      syncYearDirectory(yearDirectory.active);
    };
  }
  sidebar.scrollTop=oldScroll;
  $('#paper-total').textContent=t('共 '+selected.length+' 篇',selected.length+' publications');
  for(const el of $$('#paper-list .reveal-ready'))revealObserver?.unobserve(el);
  $('#paper-list').innerHTML=[...new Set(slice.map(p=>p.year))].map(y=>`<section id="item-${y}" data-directory-id="${y}" class="group paper-year"><h2>${e(y)}</h2>${slice.filter(p=>p.year===y).map(paperRow).join('')}</section>`).join('') || `<p class="empty">${t('没有符合所选条件的论文。','No publications match your selection.')}</p>`;
  $('#paper-pager').innerHTML=pager(selected.length);
  bindPager(paperView,paperPageURL,'#paper-list');
  observeReveals($('#paper-list'));
  syncFilter();
  updateDirectory();
}
function resetPaperPage() {
  paperView.page=1;
  // A previous year or paper deep link no longer represents the new selection.
  if(location.hash!=='#/papers') history.replaceState(null,'','#/papers');
  drawPapers();
}
function bindPapers(target) {
  renderVenuePanel();drawPapers(target);
  const filters=$('.filters');
  filters.onclick=event=>{
    const button=event.target.closest('button');
    if(!button)return;
    if(button.hasAttribute('data-expand')) {
      paperView.kind=paperView.kind===button.dataset.expand ? null : button.dataset.expand;
      renderVenuePanel();syncFilter();
    } else if(button.hasAttribute('data-all')) {
      for(const [kind,venues] of venueMap)checkedVenues.set(kind,new Set(button.dataset.all==='1'?venues:[]));
      resetPaperPage();
    }
  };
  filters.onchange=event=>{
    const input=event.target;
    if(input.hasAttribute('data-type')) {
      const kind=input.dataset.type;
      checkedVenues.set(kind,new Set(input.checked?venueMap.get(kind):[]));
    } else if(input.hasAttribute('data-venue')) {
      const set=checkedVenues.get(paperView.kind);
      if(input.checked)set.add(input.dataset.venue);else set.delete(input.dataset.venue);
    }
    resetPaperPage();
  };
}
function papersSection() {
  return `<div class="wrap chapter"><div id="year-nav"></div><div class="chapter-body">
    <div class="paper-toolbar">${venueFilter()}<span id="paper-total" role="status"></span></div>
    <div id="paper-list"></div><div id="paper-pager"></div></div></div>`;
}
function projectsSection(){return `<div class="wrap archive-content"><div class="split-head"><h2>${t('项目档案','Project archive')}</h2>${ext('https://bigeye.au.tsinghua.edu.cn/Projects.html',t('旧站项目目录','Original catalogue'),'more')}</div><div class="projects-grid">${projects.map(p=>`<article id="item-${e(p.id)}" class="project"><div class="project-glyph" aria-hidden="true"></div><h3>${e(itemTitle(p,'projects'))}</h3>${summary(p)?'<p>'+e(summary(p))+'</p>':''}${p.date?'<small>'+e(stamp(p.date))+'</small>':''}${(p.links||[]).map(l=>ext(l.url,l.title,'source-link')).join('')}${p.url&&!p.url.includes('/Projects.html')?ext(p.url,t('项目主页','Project website'),'source-link'):''}</article>`).join('')}</div></div>`;}
function albumTile(a,photoIndex=0){
 const photo=a.photos?.[photoIndex], tag=photo?'a':'article';
 const interactive=photo?`href="${href('albums',a.id)}" data-album="${e(a.id)}" data-photo="${photoIndex}"`:'';
 const content=photo?`<img loading="lazy" src="${safeURL(photo.src)}" alt="${e(t(photo.caption,photo.en)||itemTitle(a,'albums'))}">`:`<div class="no-photo">${t('仅存文字记录','Archive record only')}</div>`;
 return `<${tag} class="album-tile" id="item-${e(a.id)}${photoIndex ? '-'+photoIndex : ''}" ${interactive}>${content}<div><small>${e(stamp(a.date)||t('实验室影像','Lab archive'))}</small><h3>${e(itemTitle(a,'albums'))}</h3></div></${tag}>`;
}
function albumsSection(){return `<div class="wrap archive-content"><div class="split-head"><h2>${t('实验室记忆','From the archive')}</h2>${ext('https://bigeye.au.tsinghua.edu.cn/photos.html',t('旧站相册','Original gallery'),'more')}</div><div class="albums-grid">${albums.flatMap(a=>a.photos.length?a.photos.map((_,i)=>albumTile(a,i)):[albumTile(a)]).join('')}</div></div>`;}
function showAlbum(album,index=0) {
  const photo=album?.photos?.[index];
  if(!photo)return;
  const dialog=$('#viewer');
  const caption=t(photo.caption,photo.en)||itemTitle(album,'albums');
  dialog.setAttribute('aria-label',caption);
  dialog.innerHTML=`<img src="${safeURL(photo.src)}" alt="${e(caption)}"><button id="close-view" autofocus aria-label="${t('关闭大图','Close photograph')}">${icon('close')}</button>`;
  if(!dialog.open)dialog.showModal();
  $('#close-view').onclick=()=>dialog.close();
  dialog.onclick=event=>{if(event.target===dialog)dialog.close();};
}
function newsDate(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return stamp(date);
  return new Intl.DateTimeFormat(t('zh-CN','en'), {
    dateStyle: 'long', timeZone: 'UTC'
  }).format(new Date(date+'T00:00:00Z'));
}

function newsParagraph(value) {
  // Only the inline links are markup. Escape all prose and validate each URL.
  let html='', last=0;
  for(const match of value.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    const [,label,url]=match;
    html+=e(value.slice(last,match.index));
    html+=referencedText(url,label);
    last=match.index+match[0].length;
  }
  return '<p class="reveal">'+html+e(value.slice(last))+'</p>';
}

function newsSection(id) {
  const ordered=chronological(news);
  const index=ordered.findIndex(n=>n.id===id);
  if(index<0) {
    return `<div class="wrap archive-content news-list">
      ${ordered.map(n=>`<article class="news-row reveal">
        <a class="news-hit" href="${href('news',n.id)}">
          <span class="project-glyph" aria-hidden="true"></span>
          <time datetime="${e(n.date)}">${e(newsDate(n.date))}</time>
          <h2>${e(itemTitle(n,'news'))}</h2>
        </a>
      </article>`).join('')}
    </div>`;
  }
  const story=ordered[index];
  const nearby=(label,n)=>`<p><span>${label}</span> ${n?localLink('news',n):t('暂无','None')}</p>`;
  return `<div class="news-page"><div class="wrap news-layout">
    <nav class="story-nav reveal" aria-label="${t('文章导航','Article navigation')}">
      <a class="news-back" href="#/news">${icon('back')}<span>${t('返回新闻动态','Back to news')}</span></a>
      ${nearby(t('上一篇','Previous'),ordered[index+1])}
      ${nearby(t('下一篇','Next'),ordered[index-1])}
    </nav>
    <article class="news-story">
      <header class="story-head reveal"><h1>${e(itemTitle(story,'news'))}</h1>
        <time datetime="${e(story.date)}">${e(newsDate(story.date))}</time>
      </header>
      <div class="story-text">${(story.paragraphs||[[story.summary,story.summaryEn||story.summary]]).map(p=>newsParagraph(t(...p)||'')).join('')}</div>
      ${story.url?ext(story.url,t('原文','Original article'),'source-link'):''}
      <footer class="story-signature reveal">
        ${story.author?'<p>'+t('撰稿','Written by')+'　'+e(t(...story.author))+'</p>':''}
        ${story.reviewersPending?'<p>'+t('拟请审核','Review pending')+'　'+e(t(...story.reviewersPending))+'</p>':''}
      </footer>
    </article>
  </div></div>`;
}
