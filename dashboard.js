// تاب Dashboard: يُضاف بعد السكربت الرئيسي في index.html
(function(){
const css=document.createElement('style');
css.textContent='.db h3{font-size:16px;color:var(--t)}.db .pct{font-size:30px;font-weight:700;color:var(--a)}.db .bar{height:14px;background:var(--b);border-radius:8px;margin:4px 0 10px}.db .rate{border-top:1px solid var(--b);padding-top:10px}.db .rate b{font-size:24px;color:var(--g)}';
document.head.appendChild(css);

const btn=document.createElement('button');
btn.dataset.t='x';btn.textContent='Dashboard';
document.querySelector('nav').appendChild(btn);

function card(name,books,key){
  const total=books.reduce((a,b)=>a+BK[b].c,0);
  const left=unread(books).length, done=total-left;
  // نقرّب لأسفل حتى لا تظهر 100% قبل الانتهاء
  const pct=Math.floor(done/total*1000)/10;

  // الأيام الباقية: من اليوم حتى آخر يوم فيه قراءة لهذا العهد
  const today=iso(new Date()), plan=sch();
  const withReading=plan.filter(x=>x[key]&&x[key].length);
  const last=withReading.length?withReading[withReading.length-1].date:today;
  let days=Math.round((pd(last)-pd(today))/864e5)+1;
  // لو قراءة اليوم تمت فعلًا، نبدأ العد من الغد
  const t=plan.find(x=>x.date==today);
  if(t&&t[key]&&t[key].length&&isDone(t[key]))days--;

  let rate;
  if(!left)rate='أتممت هذا العهد 🎉';
  else if(days<=0)rate=`انتهت مدة الخطة وباقي ${left} إصحاحًا.<br><button class="chk" data-pl="1">تحديد مدة جديدة</button>`;
  else rate=`المطلوب يوميًا: <b>${Math.ceil(left/days)}</b> إصحاح<br><span class="n">المتوسط الدقيق ${(left/days).toFixed(2)} (${left} إصحاحًا على ${days} يومًا)</span>`;

  return `<div class="card db"><h3>${name}</h3><div class="pct">${pct}%</div>
  <div class="bar"><i style="width:${pct}%"></i></div>
  <p>قرأت ${done} من ${total}، والباقي ${left}</p><div class="rate">${rate}</div></div>`;
}

const oldDraw=draw;
draw=function(){
  if(tab!='x')return oldDraw();
  hdr();
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t==tab));
  document.querySelector('#m').innerHTML=S.fresh
    ?'<div class="card"><p>حدد مدة القراءة أولًا ليظهر المعدل اليومي.</p><button class="chk" data-pl="1">ضبط المدة</button></div>'
    :card('العهد القديم',OTO,'o')+card('العهد الجديد',NTO,'n');
};
})();
