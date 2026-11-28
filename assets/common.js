'use strict';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e = escapeHTML;
const storage = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k,v) { try { localStorage.setItem(k,v); } catch {} }
};
let lang = storage.get('bigeye-language') === 'en' ? 'en' : 'zh';
const t = (zh,en) => lang === 'en' ? en : zh;
const dict = {
  home:['实验室首页','Home'], people:['团队成员','People'], papers:['学术论文','Publications'],
  news:['新闻动态','News'], projects:['科研项目','Projects'], albums:['影像相册','Gallery'], search:['全站搜索','Site search']
};
const groups = {
  lead:['负责人','Principal investigator'], faculty:['教师与研究人员','Faculty & researchers'],
  phd:['博士研究生','Doctoral students'], masters:['硕士研究生','Master’s students'],
  postdocAlumni:['出站博士后','Former postdoctoral researchers'],
  phdAlumni:['毕业博士生','Doctoral alumni'], mastersAlumni:['毕业硕士生','Master’s alumni'],
  intern:['访问学生','Visiting students']
};
const types={conference:['会议','Conferences'], journal:['期刊','Journals'],preprint:['预印本','Preprints'],other:['其他','Other']};
const icons={
 search:'<circle cx="10.5" cy="10.5" r="6.75"/><path d="m16 16 5 5"/>',
 back:'<path d="M21 12H3m8-8-8 8 8 8"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',down:'<path d="m6 9 6 6 6-6"/>',
 pause:'<path d="M8.5 5v14M15.5 5v14" stroke-width="3"/>',play:'<path d="m8 5 10 7-10 7z"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',filter:'<path d="M3 7h7m5 0h6M3 17h12m4 0h2"/><circle cx="12.5" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>'
};
const icon = key => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`;
const people=[...(window.PEOPLE || []),...(window.ALUMNI || []).filter(p=>Object.hasOwn(groups,p.group))];
const papers=window.PAPERS || [], projects=window.ARCHIVE?.projects || [], albums=window.ARCHIVE?.albums || [], news=window.NEWS || [];
const sectionName=k=>t(...dict[k]);
const href=(page,id)=>'#/'.concat(page,id?'/'+encodeURIComponent(id):'');
const itemTitle=(item,section)=>!item.id?sectionName(section):section==='people'?t(item.name,item.en||item.name):section==='papers'?item.title:t(item.title,item.en||item.title);
const summary=item=>t(item.summary,item.summaryEn||item.summary)||'';
const name=p=>t(p.name,p.en||p.name);
const safeURL = value => {
  const s=String(value||'').trim();
  return /^(?:https?:\/\/|mailto:|tel:|assets\/|#\/)/i.test(s) ? e(s) : '';
};
const ext=(url,label,cls='')=>safeURL(url)?`<a class="${cls}" href="${safeURL(url)}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`:'';
function referencedText(url,label,cls='') {
  if(url?.startsWith('#/')) return '<a class="'+e(cls)+'" href="'+safeURL(url)+'">'+e(label)+'</a>';
  return ext(url,label,cls)||e(label);
}
const personName=p=>p.url?ext(p.url,name(p),'name-link'):e(name(p));
const mail=value=>value?`<a href="mailto:${e(value)}">${e(value)}</a>`:'—';
function stamp(date) { return String(date||'').replaceAll('-','.'); }
function chronological(list){return [...list].sort((a,b)=>String(b.date||b.year||'').localeCompare(String(a.date||a.year||'')));}
function heading(section,description=''){
  return `<div class="page-head"><div class="wrap${section==='news'?' reveal':''}"><div class="kicker"><i></i>BIGEYE LAB &nbsp; / &nbsp; ${e(dict[section][1].toUpperCase())}</div><h1>${e(sectionName(section))}</h1>${description?'<p>'+e(description)+'</p>':''}</div></div>`;
}
function localLink(section,item,label){return `<a href="${href(section,item.id)}">${e(label||itemTitle(item,section))}</a>`;}
function sectionTitle(zh,en){return `<div class="section-name"><h2>${e(t(zh,en))}</h2>${lang==='zh'?'<small>'+e(en)+'</small>':''}</div>`;}
function directory(items,section){
  return `<aside class="directory"><div class="kicker">${t('本页目录','ON THIS PAGE')}</div><nav aria-label="${t('本页目录','Contents')}">${items.map(([id,label])=>`<a data-section-id="${e(id)}" href="${href(section,id)}">${e(label)}</a>`).join('')}</nav></aside>`;
}
function titleLink(section,entry){return href(section,entry.id);}
function mediaSrc(item){return safeURL(item.cover||item.image||'');}

