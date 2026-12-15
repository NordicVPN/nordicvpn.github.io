const q=document.querySelector('.search input'),tabs=[...document.querySelectorAll('[data-group]')],rows=[...document.querySelectorAll('.row')];
function clean(s){
 return s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]/g,'')
 .replaceAll('впн','vpn').replaceAll('вайфай','wifi').replaceAll('айфон','iphone')
 .replaceAll('андроид','android').replaceAll('виндовс','windows').replaceAll('дота','dota')
 .replaceAll('кодекс','codex').replaceAll('геншин','genshin').replaceAll('чатгпт','chatgpt')
}
const keys=rows.map(row=>clean(row.dataset.key+' '+row.textContent));
function filter(){
 const tag=+tabs.find(b=>b.getAttribute('aria-pressed')==='true').dataset.group;
 const words=q.value.trim().split(/\s+/).map(clean);
 rows.forEach((row,i)=>row.hidden=!!(tag&&+row.dataset.tag!==tag)||!words.every(w=>keys[i].includes(w)));
 const n=rows.filter(r=>!r.hidden).length;
 document.querySelector('#empty').hidden=n>0;
 document.querySelector('#matches').textContent=n?'Найдено статей — '+n:'Статей по этому запросу нет';
}
tabs.forEach(t=>t.onclick=()=>{tabs.forEach(b=>b.setAttribute('aria-pressed',String(b===t)));filter()});
document.querySelector('#reset').onclick=()=>{q.value='';tabs[0].click();q.focus()};
q.oninput=filter;
document.querySelector('.tools').hidden=false;
filter();
