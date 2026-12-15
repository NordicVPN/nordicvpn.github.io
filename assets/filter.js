const q=document.querySelector('input'), tabs=[...document.querySelectorAll('button')], rows=[...document.querySelectorAll('.row')];
function clean(s){return s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]/g,'').replaceAll('впн','vpn').replaceAll('вайфай','wifi')}
function filter(){
 const tag=tabs.findIndex(b=>b.getAttribute('aria-pressed')==='true');
 const words=q.value.trim().split(/\s+/).map(clean);
 for(const row of rows)row.hidden=!!(tag&&+row.dataset.tag!==tag)||!words.every(w=>clean(row.innerText+' '+row.dataset.key+' '+row.textContent).includes(w));
 document.querySelector('#empty').hidden=rows.some(r=>!r.hidden);
}
tabs.forEach(t=>t.onclick=()=>{tabs.forEach(b=>b.setAttribute('aria-pressed',String(b===t)));filter()});
q.oninput=filter;
document.querySelector('.tools').hidden=false;
filter();
