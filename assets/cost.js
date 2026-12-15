const plans=[["Старт", 1, 100, [45, 75, 143, 203]], ["Личный", 2, 250, [89, 149, 283, 402]], ["Оптимальный", 3, 500, [119, 199, 378, 537]], ["Расширенный", 4, 750, [149, 249, 473, 672]], ["Семейный", 5, 1000, [179, 299, 568, 807]], ["Команда", 10, 2048, [359, 599, 1138, 1617]]];const panel=document.querySelector('.calc'),num=panel.querySelector('#count'),gb=panel.querySelector('#volume'),term=panel.querySelector('select'),out=panel.querySelector('output'),note=panel.querySelector('.advice');
function calc(){
 const n=num.valueAsNumber,v=gb.valueAsNumber,i=term.selectedIndex;
 note.textContent='';
 if(!Number.isInteger(n)||n<1||gb.validity.badInput||v<0){out.textContent='Укажите целое число устройств от 1 и расход от 0 ГБ.';return}
 const fit=plans.find(p=>p[1]>=n&&(gb.value===''||p[2]>=v));
 if(!fit){out.textContent='Среди шести готовых пакетов подходящего нет.';note.textContent='Проверьте объём за один месяц и число активных устройств.';return}
 const [name,seats,volume,cost]=fit;
 out.textContent='«'+name+'» · '+cost[i]+' ₽ за '+term.value+' · '+(volume===2048?'2 ТБ':volume+' ГБ')+' в месяц';
 const spare=gb.value===''?'Расчёт только по числу устройств.':'Запас на месяц — '+Number((volume-v).toFixed(2)).toLocaleString('ru-RU')+' ГБ.';
 note.textContent='Мест в пакете — '+seats+'. '+spare+(i>=2?' Экономия при оплате сразу — '+(cost[1]*(i===2?2:3)-cost[i])+' ₽ по сравнению с оплатой каждые 30 дней.':'');
}
panel.hidden=false;panel.oninput=calc;panel.onchange=calc;calc();
