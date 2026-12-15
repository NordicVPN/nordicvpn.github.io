const plans=[["Старт", 1, 100, [45, 75, 143, 203]], ["Личный", 2, 250, [89, 149, 283, 402]], ["Оптимальный", 3, 500, [119, 199, 378, 537]], ["Расширенный", 4, 750, [149, 249, 473, 672]], ["Семейный", 5, 1000, [179, 299, 568, 807]], ["Команда", 10, 2048, [359, 599, 1138, 1617]]];const panel=document.querySelector('.calc'),num=panel.querySelector('#count'),gb=panel.querySelector('#volume'),term=panel.querySelector('select'),out=panel.querySelector('output');
function calc(){
 const n=num.valueAsNumber,v=gb.valueAsNumber;
 if(!Number.isInteger(n)||n<1||gb.validity.badInput||v<0){out.textContent='Укажите целое число устройств от 1 и расход от 0 ГБ.';return}
 const fit=plans.find(p=>p[1]>=n&&(gb.value===''||p[2]>=v));
 out.textContent=fit?'«'+fit[0]+'» · '+fit[3][term.selectedIndex]+' ₽ за '+term.value+' · '+(fit[2]===2048?'2 ТБ':fit[2]+' ГБ')+' в месяц':'Среди шести готовых пакетов подходящего нет.';
}
panel.hidden=false;panel.oninput=calc;panel.onchange=calc;calc();
