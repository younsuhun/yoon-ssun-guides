const designs=[
 {id:'shell',name:'오프셋 칼라 바람막이',en:'OFFSET SHELL',sub:'블랙 · 아이보리',desc:'지퍼를 몸 오른쪽으로 옮기고 목을 감싸는 칼라에 스냅을 달았어요. 칼라를 열면 블랙 안쪽에는 오렌지가, 아이보리 안쪽에는 부드러운 블루가 드러납니다. 가을에는 칼라를 떼어 가볍게 입는 디자인이에요.',variants:[['블랙',['정면','black']],['아이보리',['정면','ivory']]]},
 {id:'track',name:'데님 트랙 와이드 팬츠',en:'DENIM TRACK PANTS',sub:'연청 · 멜란지 그레이',desc:'앞에서 보면 연청 와이드 진이에요. 옆으로 돌면 옆선을 따라 그레이 트랙 원단이 드러나고, 뒷면에는 큰 포켓 하나가 남습니다. 두 소재의 자리를 바꾼 버전도 함께 볼 수 있어요.',variants:[['연청 앞면',['앞','pants-front'],['옆','pants-side'],['뒤','pants-back']],['그레이 앞면',['앞','reverse-front'],['옆','reverse-side'],['뒤','reverse-back']]]},
 {id:'wave',name:'웨이브 포켓 데님 재킷',en:'WAVE POCKET JACKET',sub:'블리치드 블루 · 멜란지 그레이',desc:'밝게 워싱한 데님 앞판에 물결처럼 휘는 가슴 포켓 두 개를 얹었어요. 목에서 내려오는 절개선이 포켓 사이를 지나고, 몸을 돌리면 스웨트 등판 위로 블레이저처럼 긴 봉제선 두 줄이 보입니다.',variants:[['블리치드 블루',['앞','jacket-front'],['뒤','jacket-back']]]}
];
const $=q=>document.querySelector(q);
const pages=['cover',...designs.map(d=>'p/'+d.id)];
const state=designs.map(()=>({variant:0,view:0}));
let page=0,saved=[];
try{let data=JSON.parse(localStorage.getItem('deepfront-wishlist'));if(Array.isArray(data))saved=data.filter(id=>designs.some(d=>d.id===id))}catch{}
const pic=(src,alt)=>'<img draggable="false" src="img/'+src+'.webp" alt="'+alt+'">';
const cover='<article class="cover"><div class="coverphoto">'+pic('campaign','거리에서 블랙 바람막이를 입은 모습')+'</div><div class="covercopy"><small>FASHION JOURNAL　/　ISSUE 01</small><h1>MOVE<br><i>DIFFERENT.</i></h1><p>색다르게 움직여라</p><button data-go="1">첫 번째 룩 보기　→</button></div></article>';
$('.track').innerHTML=cover+designs.map((d,i)=>'<article class="spread tone'+i+'" data-item="'+i+'"></article>').join('');
function render(i){
 const d=designs[i],s=state[i],v=d.variants[s.variant],frame=v[s.view+1];
 const opts=(labels,current,action)=>labels.map((l,j)=>'<button data-'+action+'="'+j+'" aria-pressed="'+(j===current)+'">'+l+'</button>').join('');
 const panel=$('[data-item="'+i+'"]');
 panel.innerHTML='<figure>'+pic(frame[1],d.name+' '+v[0]+' '+frame[0])+'<figcaption>FIG. 0'+(i+1)+'　/　'+frame[0]+'</figcaption></figure><section><small>LOOK　0'+(i+1)+'　/　03</small><h2>'+d.en.split(' ').slice(0,-1).join(' ')+'<br><i>'+d.en.split(' ').pop()+'</i></h2><h3>'+d.name+'</h3><p class="copy">'+['목깃을 열어. 안쪽의 색이 튀어나오게.','앞에선 데님. 한 발 내디디면 트랙 팬츠.','앞에선 물결 포켓. 뒤돌면 스웨트 위 두 줄.'][i]+'</p><div class="opts">'+opts(d.variants.map(v=>v[0]),s.variant,'variant')+'</div>'+(v.length>2?'<div class="opts views">'+opts(v.slice(1).map(f=>f[0]),s.view,'view')+'</div>':'')+'<div class="actions"><button data-wish aria-pressed="'+saved.includes(d.id)+'">'+(saved.includes(d.id)?'♥ 찜 해제':'♡ 찜하기')+'</button><button data-note>디자인 노트 ↗</button></div></section>';
}
function refresh(){designs.forEach((_,i)=>render(i));$('#count').textContent=saved.length}
function move(n){if(n>=0&&n<pages.length)location.hash=pages[n]}
function position(){
 page=Math.max(0,pages.indexOf(location.hash.slice(1)));$('.track').style.transform='translateX(-'+(page*100)+'%)';
 Array.from($('.track').children).forEach((el,i)=>el.inert=i!==page);
 $('#folio').textContent=(page?'LOOK 0'+page:'COVER')+'　 /　 '+String(page+1).padStart(2,'0')+' — 04';
 $('#prev').disabled=page===0;$('#next').disabled=page===3;
 document.title=(page?designs[page-1].name:'MOVE DIFFERENT.')+' — DEEPFRONT';
}
const dlg=$('dialog');
function modal(title,html){dlg.querySelector('h2').textContent=title;$('#contents').innerHTML=html;dlg.showModal()}
function directory(onlySaved){let list=designs.map((d,i)=>({d,i})).filter(({d})=>!onlySaved||saved.includes(d.id));modal(onlySaved?'찜한 디자인':'Contents',list.length?list.map(({d,i})=>'<button class="entry" data-go="'+(i+1)+'">'+pic(d.variants[0][1][1],d.name)+'<span><small>LOOK 0'+(i+1)+'</small><br>'+d.name+'</span>↗</button>').join(''):'<p>각 룩에서 ♡ 찜하기를 누르면 여기에 모여요.</p>')}
$('#indexOpen').onclick=()=>directory(false);$('#savedOpen').onclick=()=>directory(true);
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-go')){if(dlg.open)dlg.close();move(+b.dataset.go);return}
 const panel=b.closest('[data-item]');if(!panel)return;const i=+panel.dataset.item,s=state[i],d=designs[i];let key;
 if('variant' in b.dataset){s.variant=+b.dataset.variant;s.view=0;key='[data-variant="'+s.variant+'"]'}
 else if('view' in b.dataset){s.view=+b.dataset.view;key='[data-view="'+s.view+'"]'}
 else if('wish' in b.dataset){saved=saved.includes(d.id)?saved.filter(id=>id!==d.id):[...saved,d.id];try{localStorage.setItem('deepfront-wishlist',JSON.stringify(saved))}catch{}$('#count').textContent=saved.length;key='[data-wish]'}
 else if('note' in b.dataset){modal(d.name,'<p>'+d.desc+'</p><p class="fine">100일간 GPT랑 패션 디자인하기 · AI 디자인 시안 · 판매 전</p>');return}
 if(key){render(i);panel.querySelector(key).focus({preventScroll:true})}
});
$('#prev').onclick=()=>move(page-1);$('#next').onclick=()=>move(page+1);
window.addEventListener('keydown',e=>{if(dlg.open)return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(page+(e.key==='ArrowLeft'?-1:1))}});
let start=null;
$('.stage').addEventListener('pointerdown',e=>{if(!e.target.closest('button')&&e.isPrimary){start=[e.clientX,e.clientY];$('.stage').setPointerCapture(e.pointerId)}});
$('.stage').addEventListener('pointerup',e=>{if(!start)return;const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;const delta=Math.abs(dy)>Math.abs(dx)?dy:dx;if(Math.abs(delta)>35)move(page+(delta<0?1:-1))});
$('.stage').addEventListener('pointercancel',()=>start=null);
// One page per wheel gesture, including its inertial tail.
let lastWheel = -Infinity;
let wheelDistance = 0;
let wheelTurned = false;
window.addEventListener('wheel', event => {
  if (dlg.open || event.ctrlKey) return;
  const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
  if (!delta) return;
  event.preventDefault();
  const now = performance.now();
  if (now - lastWheel > 180) {
    wheelDistance = 0;
    wheelTurned = false;
  }
  lastWheel = now;
  if (wheelTurned) return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
  wheelDistance += delta * unit;
  if (Math.abs(wheelDistance) >= 32) {
    wheelTurned = true;
    move(page + Math.sign(wheelDistance));
  }
}, { passive: false });
window.addEventListener('hashchange',position);refresh();position();
