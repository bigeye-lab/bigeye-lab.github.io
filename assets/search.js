'use strict';
const allContent={people,papers,news,projects,albums};
function searchable(value){return String(value||'').normalize('NFKC').toLowerCase().replace(/[\p{P}\p{S}]+/gu,' ').replace(/\s+/g,' ').trim();}
function editOne(a,b){
 if(Math.abs(a.length-b.length)>1)return false;
 let i=0,j=0,edits=0;
 while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue;}if(++edits>1)return false;if(a.length>=b.length)i++;if(a.length<=b.length)j++;}
 return edits+a.length-i+b.length-j<=1;
}
const sectionEntries=Object.entries(dict).filter(([key])=>key!=='search').map(([section,[title,en]])=>{
 const label=searchable(title+' '+en);
 const about=section==='home'?'大眼睛实验室 清华大学自动化系 模式识别 机器学习 计算机视觉 清华大学深圳国际研究生院 北京市清华大学FIT大楼3-120 联系我们 bigeye laboratory tsinghua university department of automation pattern recognition machine learning computer vision contact':section==='people'?Object.values(groups).flat().join(' '):'';
 const body=searchable(label+' '+about);
 return {section,item:{id:'',name:title,title,en},label,body,words:body.match(/[a-z0-9]+/g)||[]};
});
const searchIndex=sectionEntries.concat(Object.entries(allContent).flatMap(([section,items])=>items.map(item=>{
 const labels=[item.title,item.zh,item.shortEn,item.en,item.name].filter(Boolean).join(' ');
 const extra=[item.summary,item.summaryEn,...(item.paragraphs||[]).flat(),item.focus,item.focusEn,item.authors,item.venue,item.date,item.year,item.reference,item.titleEn,item.email,item.period,item.destination,item.destinationEn,item.school,item.college,item.grade,
   item.phone,item.graduation,item.defenseYear,...(item.degreeHistory||[]).flatMap(d=>[d.degree,d.thesis,d.advisor]),item.affiliation,item.affiliationEn,...(groups[item.group]||[]),...(types[item.type]||[]),...(item.photos||[]).flatMap(p=>[p.caption,p.en]),...dict[section]].filter(Boolean).join(' ');
 const body=searchable(labels+' '+extra);
 return {section,item,label:searchable(labels),body,words:body.match(/[a-z0-9]+/g)||[]};
})));
function searchContent(query){
 const terms=searchable(query).split(' ').filter(Boolean);
 if(!terms.length)return [];
 return searchIndex.map(entry=>{
   let score=0;
   for(const term of terms){
     if(entry.label.includes(term))score+=8;
     else if(entry.body.includes(term))score+=4;
     else if(term.length>=4&&entry.words.some(w=>editOne(term,w)))score+=1;
     else if(/^\p{Script=Han}{3,}$/u.test(term)&&[...term].some((_,i)=>{const a=term.slice(0,i),b=term.slice(i+1);return a&&b?new RegExp(a+'.?'+b,'u').test(entry.body):entry.body.includes(a||b)}))score+=1;
     else return null;
   }
   return {...entry,score};
 }).filter(Boolean).sort((a,b)=>b.score-a.score);
}

function searchURL(query,page=1,size=25) {
  const params=new URLSearchParams();
  if(query)params.set('q',query);
  if(page!==1)params.set('page',String(page));
  if(size!==25)params.set('size',String(size));
  const encoded=params.toString();
  return '#/search'+(encoded?'?'+encoded:'');
}
function searchResult({section,item},detailed=false) {
  let detail='';
  if(detailed){
    if(section==='papers')detail=[item.venue,item.year,item.authors].filter(Boolean).join(' · ');
    else if(section==='people' && item.id)detail=[t(...groups[item.group]),t(item.title,item.titleEn),t(item.destination,item.destinationEn)].filter(Boolean).join(' · ');
    else detail=summary(item)||stamp(item.date);
  }
  return `<a class="result" href="${href(section,item.id)}"><small>${sectionName(section)}</small><div><b>${e(itemTitle(item,section))}</b>${detail?'<p>'+e(detail)+'</p>':''}</div></a>`;
}
function searchForm(id,value='',compact=false) {
  const label=t('全站搜索','Search the site');
  const prompt=compact?t('搜索','Search'):t('搜索成员、论文、项目…','Search people, papers, projects…');
  return `<form class="${compact?'nav-search':'full-search'}" role="search" data-search-form>
    <label class="sr" for="${id}">${label}</label><input id="${id}" type="search" value="${e(value)}" autocomplete="off" placeholder="${e(prompt)}">
    ${compact?'':`<button type="button" data-clear aria-label="${t('清除搜索词','Clear search')}" title="${t('清除搜索词','Clear search')}">${icon('close')}</button>`}
    <button type="submit" aria-label="${label}">${icon('search')}</button>
  </form>`;
}
function drawSearch() {
  const query=$('#site-search').value.trim(),out=$('#results');
  out.hidden=!query;
  if(!query){out.innerHTML='';return;}
  const list=searchContent(query);
  out.innerHTML=`<p role="status">${t('找到 '+list.length+' 条结果',list.length+' results')}</p>${list.slice(0,8).map(entry=>searchResult(entry)).join('')}${list.length>8?`<a class="all-results" href="${e(searchURL(query))}">${t('显示更多结果','View all results')}</a>`:''}`;
}
function searchBox() {
  return `<section class="search-box wrap"><h2>${t('快速搜索','Search the lab')}</h2>${searchForm('site-search')}<div id="results" hidden></div></section>`;
}
function searchParams() {
  return new URLSearchParams(location.hash.split('?')[1]||'');
}
let resultsView;
function searchSection() {
  const params=searchParams(),query=(params.get('q')||'').trim();
  const list=query?searchContent(query):searchIndex;
  const size=pageSizes.includes(Number(params.get('size')))?Number(params.get('size')):25;
  const requested=Number(params.get('page'));
  const page=Math.min(Math.max(1,Number.isInteger(requested)?requested:1),Math.max(1,Math.ceil(list.length/size)));
  resultsView={page,size,query};
  const first=(page-1)*size,last=Math.min(first+size,list.length);
  const count=list.length?t('共 '+list.length+' 条结果，显示第 '+(first+1)+'–'+last+' 条',list.length+' results · Showing '+(first+1)+'–'+last):t('没有找到匹配的结果。','No matching results.');
  return `<div class="wrap search-page"><h1 class="sr">${e(sectionName('search'))}</h1>${searchForm('page-search',query)}
    <p class="result-count" role="status">${e(count)}</p><div id="full-results">${list.slice(first,last).map(entry=>searchResult(entry,true)).join('')}</div>
    ${pager(list.length,resultsView,(n,k)=>searchURL(query,n,k))}</div>`;
}
function bindSearchForms() {
  for(const form of $$('[data-search-form]')) {
    const input=$('input',form);
    form.onsubmit=event=>{
      event.preventDefault();
      const url=searchURL(input.value.trim());
      if(location.hash===url){window.scrollTo(0,0);$('#page-search')?.focus({preventScroll:true});}
      else location.hash=url;
    };
    const clear=$('[data-clear]',form);
    if(clear)clear.onclick=()=>{input.value='';input.focus();input.dispatchEvent(new Event('input',{bubbles:true}));};
  }
  if($('#site-search'))$('#site-search').oninput=drawSearch;
  if($('#full-results'))bindPager(resultsView,(n,k)=>searchURL(resultsView.query,n,k),'#full-results');
}
