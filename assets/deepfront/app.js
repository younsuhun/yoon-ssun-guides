const designs=[
 {id:'shell',name:'오프셋 칼라 바람막이',en:'OFFSET SHELL',sub:'블랙 · 아이보리',desc:'지퍼를 몸 오른쪽으로 옮기고 목을 감싸는 칼라에 스냅을 달았어요. 칼라를 열면 블랙 안쪽에는 오렌지가, 아이보리 안쪽에는 부드러운 블루가 드러납니다. 가을에는 칼라를 떼어 가볍게 입는 디자인이에요.',variants:[['블랙',['정면','black']],['아이보리',['정면','ivory']]]},
 {id:'track',name:'데님 트랙 와이드 팬츠',en:'DENIM TRACK PANTS',sub:'연청 · 멜란지 그레이',desc:'앞에서 보면 연청 와이드 진이에요. 옆으로 돌면 옆선을 따라 그레이 트랙 원단이 드러나고, 뒷면에는 큰 포켓 하나가 남습니다. 두 소재의 자리를 바꾼 버전도 함께 볼 수 있어요.',variants:[['연청 앞면',['앞','pants-front'],['옆','pants-side'],['뒤','pants-back']],['그레이 앞면',['앞','reverse-front'],['옆','reverse-side'],['뒤','reverse-back']]]},
 {id:'wave',name:'웨이브 포켓 데님 재킷',en:'WAVE POCKET JACKET',sub:'블리치드 블루 · 멜란지 그레이',desc:'밝게 워싱한 데님 앞판에 물결처럼 휘는 가슴 포켓 두 개를 얹었어요. 목에서 내려오는 절개선이 포켓 사이를 지나고, 몸을 돌리면 스웨트 등판 위로 블레이저처럼 긴 봉제선 두 줄이 보입니다.',variants:[['블리치드 블루',['앞','jacket-front'],['뒤','jacket-back']]]}
];
const app=document.querySelector('#app');
let saved=[];
try{saved=JSON.parse(localStorage.getItem('deepfront-wishlist'))||[];if(!Array.isArray(saved))saved=[]}catch{}
function updateCount(){document.querySelector('#count').textContent=saved.length}
const img=(file,alt)=>'<img src="img/'+file+'.webp" alt="'+alt+'">';
function cards(items){return '<div class="grid">'+items.map(d=>'<a class="card" href="#p/'+d.id+'"><div class="photo">'+img(d.variants[0][1][1],d.name)+'</div><div class="meta">'+d.en+'</div><h3>'+d.name+'</h3><small>'+d.sub+'</small></a>').join('')+'</div>'}
const hero='<section class="hero"><div class="intro"><div class="kicker">DEEPFRONT　/　COLLECTION 01</div><h1>The First<br><em>Collection.</em></h1><p>움직일 때 다른 면이 보이는 일상복.</p><a class="cta" href="#collection">컬렉션 보기　↓</a></div><figure>'+img('campaign','도시의 거리에서 블랙 바람막이를 착용한 모습')+'<figcaption>LOOK 01　/　OFFSET SHELL</figcaption></figure></section>';
let variant=0,view=0;
function detail(d){
 const v=d.variants[variant],current=v[view+1];
 const buttons=(labels,index,key)=>labels.map((label,i)=>'<button data-'+key+'="'+i+'" aria-pressed="'+(i===index)+'">'+label+'</button>').join('');
 app.innerHTML='<section class="wrap"><a class="back" href="#collection">← 컬렉션</a><div class="detail"><div><div class="stage">'+img(current[1],d.name+' '+v[0]+' '+current[0])+'</div><div class="options">'+(v.length>2?buttons(v.slice(1).map(a=>a[0]),view,'view'):'')+'</div></div><div><div class="meta">'+d.en+'</div><h1>'+d.name+'</h1><p class="desc">'+d.desc+'</p><h3>디자인 옵션</h3><div class="options">'+buttons(d.variants.map(a=>a[0]),variant,'variant')+'</div><button class="wish" aria-pressed="'+saved.includes(d.id)+'">'+(saved.includes(d.id)?'♥ 찜 해제':'♡ 찜하기')+'</button><p class="muted">AI로 시각화한 디자인 시안입니다. 현재 판매 전입니다.</p></div></div></section>';
 app.querySelectorAll('[data-variant]').forEach(b=>b.onclick=()=>{variant=Number(b.dataset.variant);view=0;detail(d);app.querySelector('[data-variant="'+variant+'"]').focus({preventScroll:true})});
 app.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{view=Number(b.dataset.view);detail(d);app.querySelector('[data-view="'+view+'"]').focus({preventScroll:true})});
 app.querySelector('.wish').onclick=()=>{saved=saved.includes(d.id)?saved.filter(id=>id!==d.id):[...saved,d.id];try{localStorage.setItem('deepfront-wishlist',JSON.stringify(saved))}catch{}updateCount();detail(d);app.querySelector('.wish').focus({preventScroll:true})}
}
function route(){
 const hash=location.hash,d=designs.find(x=>hash==='#p/'+x.id);variant=0;view=0;
 document.title=(d?d.name:hash==='#saved'?'찜한 디자인':'The First Collection')+' — DEEPFRONT';
 if(d)detail(d);
 else if(hash==='#saved'){const items=designs.filter(x=>saved.includes(x.id));app.innerHTML='<section class="wrap"><div class="sect"><h1 class="title">찜한 디자인</h1><span>'+items.length+'벌</span></div>'+(items.length?cards(items):'<div class="empty"><p>아직 찜한 디자인이 없어요.</p><a class="back" href="#collection">컬렉션 둘러보기 →</a></div>')+'</section>'}
 else app.innerHTML=hero+'<section id="collection" class="wrap"><div class="sect"><h2>Collection</h2><span class="kicker">03 PIECES</span></div>'+cards(designs)+'</section>';
 if(hash==='#collection')document.querySelector('#collection').scrollIntoView();else window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange',route);updateCount();route();
