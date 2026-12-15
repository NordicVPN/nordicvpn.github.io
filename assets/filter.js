const q=document.querySelector('input'), tabs=[...document.querySelectorAll('button')], rows=[...document.querySelectorAll('.row')];
function clean(s){return s.toLowerCase().replaceAll('С‘','Рµ').replace(/[^Р°-СЏa-z0-9]/g,'').replaceAll('РІРїРЅ','vpn').replaceAll('РІР°Р№С„Р°Р№','wifi')}
function filter(){
 const tag=+tabs.find(b=>b.getAttribute('aria-pressed')==='true').dataset.group;
 const words=q.value.trim().split(/\s+/).map(clean);
 for(const row of rows)row.hidden=!!(tag&&+row.dataset.tag!==tag)||!words.every(w=>clean(row.dataset.key+' '+row.textContent).includes(w));
 document.querySelector('#empty').hidden=rows.some(r=>!r.hidden);
}
tabs.forEach(t=>t.onclick=()=>{tabs.forEach(b=>b.setAttribute('aria-pressed',String(b===t)));filter()});
q.oninput=filter;
document.querySelector('.tools').hidden=false;
filter();
