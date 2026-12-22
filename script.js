/* ===== МИНИ-ИГРА «НАРАСТИ ВЕС» ===== */
const state = { weight:0, target:100, plateau:70, broken:false, clicks:0 };

const txt = {
  start:["Начни тренировку. Кликай по штанге.","Каждый подъём — шаг к цели.","Раз-два, поехали."],
  up:["Мышцы растут. Так держать.","Ещё немного — ты сильнее.","Нагрузка растёт, вес идёт.","Продолжай, плато близко."],
  wall:["Плато. Вес не идёт — но не сдавайся.","Стена. Нужны ещё усилия.","Тяжело. Дыши и жми дальше."],
  break:["Плато пройдено! Ты преодолел барьер.","Как Копатыч — ты смог пробить стену.","Прорыв! Теперь вес идёт легче."],
  win:["Цель достигнута: 100 кг.","Ты настоящий чемпион.","Кар-Карыч гордится тобой."]
};
const rnd = a => a[Math.floor(Math.random()*a.length)];

const $ = id => document.getElementById(id);

function update(){
  $('curW').textContent = state.weight;
  $('fill').style.width = (state.weight/state.target*100) + '%';
  let lvl='новичок';
  if(state.weight>=30) lvl='любитель';
  if(state.weight>=50) lvl='спортсмен';
  if(state.weight>=70) lvl='силач';
  if(state.weight>=90) lvl='чемпион';
  $('lvl').textContent = lvl;
}

function say(t){
  const m=$('msg'); m.style.opacity=0;
  setTimeout(()=>{m.textContent=t;m.style.opacity=1;},140);
}

function lift(){
  if(state.weight>=state.target) return;
  state.clicks++;

  const b=$('barbell');
  b.classList.remove('lift'); void b.offsetWidth; b.classList.add('lift');

  let gain;
  if(state.weight<state.plateau){
    gain=2;
    if(state.clicks%3===0) say(rnd(txt.up));
  }else if(!state.broken){
    if(state.clicks%3===0){ gain=1; }
    else { gain=0; say(rnd(txt.wall)); update(); return; }
  }else{
    gain=2;
    if(state.clicks%3===0) say(rnd(txt.up));
  }

  state.weight=Math.min(state.weight+gain,state.target);

  if(state.weight>=state.plateau && !state.broken){
    state.broken=true;
    say(rnd(txt.break));
    setTimeout(()=>{ $('plateauMark').style.display='none'; },1800);
  }
  if(state.weight>=state.target){
    say(rnd(txt.win));
    $('liftBtn').textContent='ты чемпион';
    $('liftBtn').disabled=true;
    confetti();
  }
  update();
}

function confetti(){
  const marks=['✦','+','◆','✧'];
  for(let i=0;i<28;i++){
    const el=document.createElement('span');
    el.textContent=rnd(marks);
    el.style.cssText=`position:fixed;left:${Math.random()*100}vw;top:-40px;z-index:9999;
      font-family:'Unbounded',sans-serif;font-weight:900;pointer-events:none;
      font-size:${20+Math.random()*26}px;color:${Math.random()>.5?'#ff7a1a':'#3aa0e0'};
      transition:all 2.6s ease-out;`;
    document.body.appendChild(el);
    requestAnimationFrame(()=>{ el.style.top='110vh'; el.style.transform=`rotate(${Math.random()*720}deg)`; });
    setTimeout(()=>el.remove(),3000);
  }
}

document.addEventListener('DOMContentLoaded',()=>{
  $('liftBtn').addEventListener('click',lift);
  $('barbell').addEventListener('click',lift);
  $('barbell').addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();lift();} });
  say(rnd(txt.start));
  update();

  /* плавное появление карточек */
  const io=new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target);} });
  },{threshold:.15});
  document.querySelectorAll('.block .card').forEach(c=>io.observe(c));
});