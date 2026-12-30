/* Product content comes from the supplied models. Published RAB dimensions are
   sourced separately; dimensions calculated from 3D models are labelled as such. */
const assetRevisions={'EOF-1413NT.glb':'bd6dc1e2d18d','RAB552-09TCAC.glb':'cf832b2763ae','RGI350-03TAAC.glb':'aed9d9779fc5','RAB552-09TCAC.webp':'5540aceb2d9f'};
const asset = name => window.__ASSETS?.[name] || `assets/${name}${assetRevisions[name]?'?v='+assetRevisions[name]:''}`;
const PRODUCTS = [
  {"id":"EOF-1413NT","scenes":[{"src":"scenes/EOF-1413NT-1.webp","alt":"주방에 놓인 나비엔 매직 멀티 광파 오븐"},{"src":"scenes/EOF-1413NT-2.webp","alt":"나비엔 매직 오븐에서 꺼낸 로스트 요리"}],"comingSoon":true,"category":"oven","categoryName":"멀티 광파 오븐","name":"멀티 광파 오븐","family":"NAVIEN MAGIC · MULTI OVEN","description":"에어프라이·전자레인지·오븐·그릴 등 10가지 조리 기능과 트리플 히팅, 80가지 자동요리를 담은 나비엔 매직 멀티 광파 오븐.","tags":["10가지 조리 기능","트리플 히팅","80가지 자동요리"],"color":"화이트","swatch":"#eeefeb","orbit":"30deg 75deg auto","size":"520 × 528 × 327",specs:[["용량","30L(가용용량 17L)"],["정격전압","220V / 60Hz"],["최대소비전력",[["전자레인지","1,500W"],["오븐","2,400W"],["그릴","2,400W"]]],["고주파출력","전자레인지 1,000W"],["제품사이즈",[["조리실","(W)351 X (D)351 X (H)240.5mm"],["제품 외형","(W)520 X (D)528 X (H)327mm"]]],["제품중량","19.2kg"],["구성품","오븐팬, 낮은석쇠, 높은석쇠, 오븐장갑"],["KC인증번호","SU07788-18005"],["전파인증번호","R-R-T8R-EON-CP3A"]],"points":[["10가지 조리 기능","에어프라이·전자레인지·오븐·그릴·간편식·토스트·베이킹·발효·식품건조·해동을 하나의 오븐으로 사용할 수 있습니다.",[0.39,0.1,0.5],"front"],["트리플 히팅","원적외선 빛, 컨벡션 대류 열풍, 1,000W 고주파 출력으로 겉부터 속까지 조리합니다.",[-0.09,0.02,-0.3],"front","interior"],["80가지 자동요리","메뉴를 선택하면 온도와 시간을 직접 맞추지 않아도 다양한 요리를 간편하게 조리할 수 있습니다.",[0.39,0.26,0.51],"front"],["Pull-down 도어","문을 아래로 내리는 방식으로 음식을 넣고 꺼낼 수 있습니다. 도어 열기 버튼으로 내부 구조를 살펴보세요.",[-0.1,0.34,0.52],null,"door"],["LED 가이드 라이팅 · 터치 & 다이얼","사용 중인 기능을 LED 가이드 라이팅으로 확인하고, 터치 버튼과 다이얼을 눌러 설정할 수 있습니다.",[0.39,-0.2,0.52],"front"],["스테인리스 조리실 · 히든 광파 그릴","스테인리스 소재의 내부와 히든 광파 그릴로 조리실을 닦아 관리할 수 있습니다.",[-0.09,0.34,-0.02],"cavity","interior"],["30L 조리실 · 분리형 회전접시","용량은 30L, 가용용량은 17L입니다. 회전접시를 분리해 세척하고 오븐팬과 높은·낮은 석쇠를 요리에 맞춰 활용할 수 있습니다.",[-0.09,-0.31,0.05],"front","interior"]],"url":null},
  {id:'RAB552-09TCAC',scenes:[{"src":"scenes/RAB552-09TCAC-1.jpg","alt":"모던한 주방에 설치된 나비엔 매직 박스 3D 에어후드"},{"src":"scenes/RAB552-09TCAC-2.jpg","alt":"벽에 설치된 나비엔 매직 박스 3D 에어후드"},{"src":"scenes/RAB552-09TCAC-3.jpg","alt":"요리 중인 주방 위에서 작동하는 나비엔 매직 박스 3D 에어후드"}],category:'hood',categoryName:'3D 에어후드',name:'3D 에어후드 박스형',family:'NAVIEN MAGIC · AIR HOOD',description:'박스형 디자인의 나비엔 매직 3D 에어후드. 전면 디자인과 하부 흡입부를 다양한 각도에서 확인하세요.',tags:['3D 에어후드','박스형','스테인리스'],color:'화이트, 실버',swatch:'#b5b9bc',defaultColor:1,colors:[{name:'화이트',swatch:'#f4f4f1',materials:{'Brushed stainless | front and lower skin':[[.86,.86,.84,1],.04,.4],'Brushed stainless | side skins':[[.8,.8,.78,1],.04,.42]}},{name:'실버',swatch:'#b5b9bc'}],orbit:'-30deg 75deg auto',size:'898 × 520 × 350',specs:[["사이즈(mm)","가로너비 900"],["풍량","550/350/280/180 CMH(100Pa, 4단)<br>250/200/150(가스)"],["소음","41~55dB"],["색상","화이트, 실버"],["타입","3D에어후드"],["사이즈(가로너비)","900mm"],["운전 단수","전기 4단, 가스 3단"],["주요 기능","저소음모터(BLDC), 3D에어커튼, 전기레인지 연동, 가스레인지 연동"]],source:'https://www.kdnavien.co.kr/upload/products/product-doc/20250918100337238.pdf',featureSource:'https://www.navienhouse.com/products/G2000030029',points:[["3D 에어커튼 · 무빙 블레이드","요리할 때 발생하는 연기와 냄새, 유해 물질의 확산을 줄이는 에어커튼. 전기·가스레인지에 맞춰 바람 방향과 풍량을 달리합니다.",[-0.28,-0.48,0.33],"bottom"],["자동운전 · 레인지 연동","조리 시작에 맞춰 작동하고 풍량을 자동 조절합니다. 조리 후에는 잔여 유해 물질 배출을 위해 연장 운전한 뒤 종료합니다. 기성 전기레인지는 별매 연동키트가 필요합니다.",[0,-0.03,0.51],"front"],["터치 디스플레이 · LED 조명","경사진 패널의 터치 버튼으로 손쉽게 조작하고, LED 조명으로 조리 공간을 밝힐 수 있습니다.",[0.32,-0.48,0.34],"front"],["분리·세척하는 스테인리스 필터","손잡이로 필터를 분리해 청소할 수 있습니다. 고온에 강한 금속 소재로 식기세척기를 이용한 관리도 가능합니다.",[-0.05,-0.5,-0.08],"bottom"],["필터 청소 알림 · 오일 콜렉터","필터 청소 시점을 디스플레이로 알려줍니다. 오일 콜렉터는 흡입한 기름이 떨어지는 것을 막고 청소 시점 확인을 돕습니다.",[0.28,-0.5,-0.18],"bottom"]],url:'https://www.navienhouse.com/products/G2000030029'},
  {"id":"RGI350-03TAAC","scenes":[{"src":"scenes/RGI350-03TAAC-1.webp","alt":"주방에 설치된 나비엔 매직 연동형 아일랜드 후드"},{"src":"scenes/RGI350-03TAAC-2.webp","alt":"아일랜드 후드가 설치된 주방에서 여유롭게 요리하는 모습"}],"comingSoon":true,"category":"hood","categoryName":"아일랜드 후드","name":"연동형 아일랜드 후드","family":"NAVIEN MAGIC · ISLAND HOOD","description":"나비엔 매직 연동형 아일랜드 후드. 연동을 지원하는 나비엔 매직 인덕션과 연결해 후드와 조명을 켜고, 화력에 맞춰 풍량을 자동 조절합니다.","tags":["인덕션 자동 연동","아일랜드형","스마트 앱"],"color":"스테인리스 스틸","swatch":"#919596","cornerTools":true,"orbit":"43.1deg 86.5deg 135%","size":"360 × 360 × 750",specs:[["풍량(CMH)","450 / 400 / 290 (100Pa, 3단, 320)"],["소음(dB)","51 / 50 / 48"],["사이즈 (W x D x H, mm)","360 x 360 x 750"],["중량(Kg)","16kg"],["덕트 연결구(Φ)","125"],["전원","220V, 60Hz"],["소비전력(W)","102W"],["스위치","3단 터치 스위치"],["필터","알루미늄 3중망 필터 + STS 타공망 필터"],["소재","스테인리스 스틸"],["조명","LED 램프"],["팬","AC 팬"]],"points":[["인덕션 자동 연동","연동이 지원되는 나비엔 매직 인덕션과 연결하면 후드와 조명이 켜지고, 화력에 맞춰 풍량을 조절합니다. 조리 후 남은 냄새와 연기도 관리합니다.",[0,-0.4,0.5]],["하단 필터망","조리 중 발생하는 기름 입자를 걸러주는 하단 필터망입니다. 제품을 아래쪽으로 돌려 형태와 위치를 확인해 보세요.",[0,-0.5,-0.12]],["모던한 아일랜드 디자인","아일랜드 주방에 어울리는 스테인리스 스틸 디자인. 조리 공간 바로 위에서 연기와 냄새를 흡입합니다.",[0.5,0.18,0.13]],["밝은 LED 조명","밝은 LED 램프로 조리 공간을 밝혀 요리하는 동안 시야를 확보해 줍니다. 전원 버튼으로 조명이 켜진 모습을 확인해 보세요.",[0.43,-0.5,0]],["터치 조작 · 필터 세척 알림","자동모드와 자주 쓰는 기능을 터치로 조작하고, 필터 세척 알림으로 관리 시점을 확인할 수 있습니다.",[0.19,-0.4,0.5]],["나비엔 스마트 앱","스마트 앱에서 전원·풍량·조명을 제어하고 인덕션 연동을 설정할 수 있습니다. 연결 가능한 인덕션 모델도 앱에서 확인할 수 있습니다.",[-0.19,-0.4,0.5]]],"url":null},
  {"id":"ERI-6553AF","scenes":[{"src":"scenes/ERI-6553AF-1.webp","alt":"주방에 설치된 나비엔 매직 연동형 3구 인덕션"},{"src":"scenes/ERI-6553AF-2.webp","alt":"나비엔 매직 인덕션과 레인지후드가 설치된 주방에서 여유롭게 요리하는 모습"}],"comingSoon":true,"category":"cooktop","categoryName":"연동형 인덕션","name":"연동형 3구 인덕션","family":"NAVIEN MAGIC · INDUCTION","description":"레인지후드와 자동으로 연동되는 나비엔 매직 3구 인덕션. 매트 베이지 상판과 마그네틱 다이얼, 최대 3,400W 초고화력으로 요리는 더 빠르고 주방은 더 쾌적하게.","tags":["레인지후드 자동 연동","마그네틱 다이얼","매트 베이지"],"color":"매트 베이지","swatch":"#e8dccd","orbit":"30deg 50deg auto","size":"594 × 510 × 62","specs":[["제품명","나비엔 매직 연동형 3구 인덕션"],["색상","매트 베이지"],["화구 조합","인덕션 3구"],["최대소비전력","3,400W"],["최대출력",[["우측","9단 2,000W / P(파워) 3,400W"],["좌측(상)","9단 1,800W / P(파워) 2,300W"],["좌측(하)","9단 1,800W / P(파워) 2,300W"],["Flex","9단 3,000W / P(파워) 3,400W"]]],["상판","NEG"],["프레임","-"],["조작방법","마그네틱 다이얼 + 터치"],["부가기능","안전잠금, 타이머, 플렉스, 레인지후드 연동"],["안전장치","22종"],["제품 사이즈 (W x D x H, mm)","594 × 510 × 62"],["타공 사이즈 (W x D x H, mm)","560 × 480 × 80"],["전기안전인증 번호","JH071105-25014"],["정격전압","220V / 60Hz"],["전자파인증번호","R-R-T8R-IHR-B3300,<br>R-R-EDw-EMC3280(통신모듈)"],["에너지소비효율 등급","1등급"],["판매사","㈜경동나비엔"],["제조사 / 제조국","㈜경동나비엔 / 대한민국"],["출시년월","2026년 11월"],["A/S 전화번호","경동나비엔 고객상담센터 1588-1144"],["품질보증 기준","소비자 분쟁해결기준에 따라 보상 가능 (소비자 기본법 제16조)"],["스탠딩 케이스",[["8cm","ERC-0810NN"],["15cm","ERC-1510NN"]]]],"points":[["레인지후드 자동 연동 · 제어","연동이 지원되는 나비엔 매직 레인지후드와 연결하면 요리를 시작할 때 후드와 조명이 켜지고, 화력에 맞춰 풍량이 조절됩니다. 조작부에서 자동모드·조명·풍량·정지도 바로 제어할 수 있습니다.",[0.23,0.5,0.41],"front-top"],["마그네틱 다이얼","돌리면 한 단계씩 또렷하게 화력을 조절합니다. 물 묻은 손으로도 터치 오작동 걱정이 없고, 떼어내면 틈새까지 간편하게 청소할 수 있습니다. 다이얼 없이 [+], [-] 버튼으로도 조작합니다.",[0,0.5,0.38],"front-top"],["매트 베이지 · 매트 글라스","빛 반사를 줄인 매트 글라스가 미세한 흠집과 얼룩, 지문을 덜 보이게 하고, 차분한 매트 베이지 컬러가 주방에 따뜻함을 더합니다.",[0.34,0.5,0.24],"front-top"],["최대 3,400W 초고화력","P(파워) 사용 시 최대 3,400W 화력으로 빠르게 조리합니다. 물 550ml 기준 자사 가스레인지 비교 시험에서 약 3배 빠른 1분 37초 만에 물을 끓였습니다.",[0.22,0.5,-0.08],"front-top"],["플렉스 존","사각 전골 요리처럼 큰 용기를 쓸 때 좌측 두 개 화구를 하나로 연결해 사용할 수 있습니다. Flex 사용 시 최대 3,000W, P(파워) 3,400W입니다.",[-0.22,0.5,-0.08],"front-top"],["22종 안전장치","잔열 표시, 안전잠금, 동작 시간 제어(타이머), 과열 시 자동 출력 제어 등 22종 안전장치로 안심하고 요리할 수 있습니다.",[0.46,0.5,-0.46],"front-top"],["IH 코일 10년 무상보증","핵심 부품인 IH 코일을 10년 동안 무상으로 보증합니다. 에너지소비효율 1등급으로 전기료 부담도 덜어줍니다.",[0.42,0.5,0.41],"front-top"],["우리 집 맞춤 설치","상판에 매립하는 빌트인부터 상판 위에 올리는 프리스탠딩(8cm·15cm 스탠딩 케이스 별도 구매)까지 주방 환경에 맞춰 설치할 수 있습니다.",[0.5,-0.2,0],"side"]],"url":null}
];
const icons={door:'<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M4 21h16M14.5 12h1"/>',bulb:'<path d="M9 18h6M9 21h6M8 13a6 6 0 1 1 8 0c-1 1-1 2-1 3H9c0-1 0-2-1-3ZM12 1V0M4 4 2 2M20 4l2-2M3 10H1M23 10h-2"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',cube:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 5v10l9 5 9-5V8M12 13v10M7.5 5.5l9 5"/>',ruler:'<path d="m3 16 13-13 5 5L8 21l-5-5Zm10-10 2 2m-5 1 2 2m-5 1 2 2m-5 1 2 2"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',external:'<path d="M14 3h7v7M21 3l-11 11M10 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-6"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>'};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]||''}</svg>`;
function decorate(root=document){root.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));}
icons.power='<path d="M12 2v10M6 5a9 9 0 1 0 12 0"/>';
decorate();
const mv=$('#viewer');
let pointCaptionFrame;
let selected=PRODUCTS[0],filter='all',query='',tab='info',showPoints=true,showDimensions=false,loaded=false,selectedPoint=-1,modelSize=null,modelCenter=null,loadSerial=0;
const snapshots=new Map(PRODUCTS.map(p=>[p.id,asset(`${p.id}.webp`)]));
const lightTextureCache=new Map();
const lightStates=new Map();
let lightControls=null;
let lightRig=null;
let modelPower=null;
let ovenDoor=null,ovenOpen=false;
let colorIndex=0,colorBase=null;
const MAX_ORBIT="auto 175deg 250%";
// Products with cornerTools use the framing of the product detail page viewer.
const CORNER_MAX_ORBIT="auto 180deg 400%",CORNER_FOV=30;
let pointFocus=null,focusCount=0,captionDock=null;
// Wheel zoom towards the pointer: the default view's span, the pointer's spot, and how far the view is moved.
let homeSpan=0,viewTouched=false,zoomPointer=null,zoomAim=null,zoomShift=[0,0,0];
let toastTimer,dimensionFrame,dimensionGuides=null;
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2600);}
function renderList(){
  const matches=PRODUCTS.filter(p=>(filter==='all'||p.category===filter)&&`${p.id} ${p.name} ${p.categoryName} 경동 나비엔`.toLowerCase().includes(query));
  $('#result-count').textContent=`${matches.length}개 모델 · ${filter==='all'?'전체 컬렉션':({oven:'오븐',hood:'후드',cooktop:'인덕션'})[filter]+' 컬렉션'}`;
  $('#product-list').innerHTML=matches.length?matches.map(p=>`<button class="product-card ${p.id===selected.id?'active':''}" data-product="${p.id}" aria-pressed="${p.id===selected.id}"><span class="thumb" data-thumb="${p.id}"></span><span><strong>${p.id}</strong><span class="card-category">${p.name} · NAVIEN</span><span class="card-note">${p.comingSoon?'출시 예정 · 360° 미리보기':'360° 제품 둘러보기'}</span><span class="swatches"><i style="background:${p.swatch}"></i></span></span></button>`).join(''):'<div class="empty">검색 결과가 없습니다.<br>다른 모델명을 입력해 보세요.</div>';
  $$('[data-product]').forEach(b=>b.onclick=()=>selectProduct(b.dataset.product));
  matches.forEach(p=>renderThumbnail(p));
}
function renderThumbnail(p){
  const wrap=$('[data-thumb="'+p.id+'"]');if(!wrap)return;
  const img=new Image();img.alt=p.name;img.src=snapshots.get(p.id);img.decoding='async';wrap.replaceChildren(img);
}
function selectProduct(id,initial=false){
  if(selected.id===id&&!initial)return;
  selected=PRODUCTS.find(p=>p.id===id);const p=selected;
  homeSpan=0;viewTouched=false;releaseZoom();
  loadSerial++;loaded=false;modelSize=null;modelCenter=null;selectedPoint=-1;
  if(lightRig){lightRig.dispose();lightRig=null;}
  if(modelPower){modelPower.dispose();modelPower=null;}
  if(ovenDoor){ovenDoor.dispose();ovenDoor=null;}
  colorIndex=p.defaultColor||0;colorBase=null;
  lightControls=null;
  $('#loading').classList.remove('hide');$('#loading b').textContent='3D 제품을 불러오고 있어요';
  $('#model-family').textContent=p.family;$('#model-title').textContent=p.id;
  $('#detail-category').textContent=p.categoryName;$('#detail-index').textContent=`0${PRODUCTS.indexOf(p)+1} / ${PRODUCTS.length}`;
  $('#detail-title').textContent=p.id;$('#loading').setAttribute('aria-hidden','true');$('.detail-scroll').scrollTop=0;$('#detail-description').textContent=p.description;$('#detail-tags').innerHTML=(p.comingSoon?'<span class="release-tag">출시 예정</span>':'')+p.tags.map(t=>`<span>${t}</span>`).join('');
  $('#purchase-model').textContent=`${p.id} · ${p.name}`;
  $('.purchase .eyebrow').textContent=p.comingSoon?'제품 출시 안내':'제품 구매 안내';
  $('.purchase h3').textContent=p.comingSoon?'출시 예정 제품입니다':'경동의 제품을 만나보세요';
  $('.purchase>small').textContent=p.comingSoon?'제품 출시 후 구매 정보가 제공됩니다.':'판매가 및 구매 조건은 공식 판매처에서 확인하세요.';
  $('#product-link').hidden=!!p.comingSoon;$('#launch-status').hidden=!p.comingSoon;
  if(p.url)$('#product-link').href=p.url;else $('#product-link').removeAttribute('href');
  mv.innerHTML='';mv.alt=`경동 ${p.name} ${p.id} 3D 모델`;
  mv.setAttribute('max-camera-orbit','auto 175deg auto');mv.setAttribute('camera-orbit',p.orbit);mv.setAttribute('camera-target','auto auto auto');
  mv.setAttribute('environment-image',p.id==='RGI350-03TAAC'?'neutral':asset('studio-environment.hdr'));
  // Scroll can zoom out to 2.5x the default framing.
  mv.maxCameraOrbit=p.cornerTools?CORNER_MAX_ORBIT:MAX_ORBIT;
  // Small parts need a narrow view. Set the limit here only: changing it makes model-viewer jump to the goal,
  // which would skip the zoom-in motion of a point.
  mv.minFieldOfView=p.cornerTools?'auto':'2deg';
  leavePointFocus();
  mv.src=asset(`${p.id}.glb`);hidePointCaption();$('#dimension-lines').innerHTML='';
  renderList();renderDetails();renderCornerSide();
  const url=new URL(location.href);url.searchParams.set('product',p.id);try{history.replaceState(null,'',url);}catch{}
}
mv.addEventListener('load',()=>{
  loaded=true;$('#loading').classList.add('hide');modelSize=mv.getDimensions();modelCenter=mv.getBoundingBoxCenter();homeSpan=zoomLens().span;
  snapPointsToSurface();
  prepareOvenDoor();updateDoorButton();
  buildHotspots();if(tab==='info')renderDetails();
  prepareTaskLights();
  prepareColors();
});
mv.addEventListener('error',()=>{$('#loading b').textContent='모델을 불러오지 못했습니다. 페이지를 새로고침해 주세요.';});
mv.addEventListener('camera-change',event=>{
  if(loaded){recenterOnZoomOut(event.detail.source);followZoom(event.detail.source);syncLightContext();}
  refreshViewerOverlays();
});
mv.addEventListener('wheel',aimZoom,{capture:true,passive:true});
mv.addEventListener('click',event=>{if(!event.composedPath().some(el=>el.classList?.contains('hotspot')))hidePointCaption();});
function updatePressed(id,on){const b=$('#'+id);b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));}
function prepareColors(){
  const options=selected.colors;if(!options||!mv.model)return;
  const names=new Set(options.flatMap(c=>Object.keys(c.materials||{})));colorBase=new Map();
  mv.model.materials.forEach(m=>{if(!names.has(m.name))return;const p=m.pbrMetallicRoughness;colorBase.set(m.name,[[...p.baseColorFactor],p.metallicFactor,p.roughnessFactor]);});
  applyColor();
}
function applyColor(){
  const option=selected.colors?.[colorIndex];if(!option||!colorBase||!mv.model)return;
  mv.model.materials.forEach(m=>{const base=colorBase.get(m.name);if(!base)return;const [color,metal,rough]=option.materials?.[m.name]||base;const p=m.pbrMetallicRoughness;p.setBaseColorFactor(color);p.setMetallicFactor(metal);p.setRoughnessFactor(rough);});
}
function selectColor(index){
  if(!selected.colors||index===colorIndex)return;colorIndex=index;applyColor();
  $$('[data-color]').forEach(b=>b.setAttribute('aria-checked',String(Number(b.dataset.color)===colorIndex)));
  const name=$('#color-name');if(name)name.textContent=selected.colors[colorIndex].name;
}
function prepareOvenDoor(){
  if(selected.id!=='EOF-1413NT')return;
  try{
    ovenDoor=new window.NavienOvenDoor(mv,()=>{
      updateOvenHotspots();
      // Keep the handle in view when the door opens or closes while its point is selected.
      const focus=POINT_FOCUS[selected.id][selectedPoint];if(focus?.door&&ovenDoor&&!ovenDoor.moving)zoomToPoint(focus);
    });
    ovenDoor.setOpen(ovenOpen,false);
  }catch(error){console.warn('Oven door could not be prepared:',error.message);}
}
// 3D 화면 우측 상단, 도구 아이콘 아래: 후드와 오븐의 전원, 오븐의 도어, 그다음 고를 수 있는 색상 아이콘.
// 같은 조작이 정보 패널에도 있으며 상태는 함께 바뀐다.
function renderCornerSide(){
  const p=selected;
  const colors=p.colors?`<div class="corner-colors" role="radiogroup" aria-label="색상 선택">${p.colors.map((c,i)=>`<button type="button" class="corner-button corner-color" role="radio" aria-checked="${i===colorIndex}" data-color="${i}" title="${c.name}" aria-label="${c.name}"><i style="background:${c.swatch}"></i></button>`).join('')}</div>`:'';
  const control=(id,ic)=>`<button id="${id}" class="corner-button" type="button" disabled><span>${icon(ic)}</span></button>`;
  const side=$('#corner-side');
  side.innerHTML=(p.category==='hood'||p.category==='oven'?control('corner-light','power'):'')+(p.category==='oven'?control('corner-door','door'):'')+colors;
  side.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>selectColor(Number(b.dataset.color)));
  const door=$('#corner-door'),light=$('#corner-light');
  if(door)door.onclick=toggleOvenDoor;if(light)light.onclick=toggleTaskLights;
  updateDoorButton();updateLightButton();
}
function setCornerControl(button,on,disabled,label){
  if(!button)return;
  button.disabled=disabled;button.classList.toggle('active',on);button.title=label;button.setAttribute('aria-label',label);
}
function updateDoorButton(){
  setCornerControl($('#corner-door'),ovenOpen,!loaded||!ovenDoor,ovenOpen?'도어 닫기':'도어 열기');
  const button=$('#door-toggle');if(!button)return;
  button.disabled=!loaded||!ovenDoor;updatePressed('door-toggle',ovenOpen);
  button.dataset.state=ovenOpen?'open':'closed';$('#door-label').textContent=ovenOpen?'도어 닫기':'도어 열기';
  $('#door-status').textContent=ovenOpen?'열림':'닫힘';
}
function toggleOvenDoor(){
  if(!loaded||!ovenDoor)return;
  ovenOpen=!ovenOpen;updateDoorButton();ovenDoor.setOpen(ovenOpen);
}
function updateOvenHotspots(){
  if(!ovenDoor)return;
  mv.querySelectorAll('[data-oven-part]').forEach(button=>{
    if(button.dataset.ovenPart==='interior')button.hidden=ovenDoor.progress<.25;
    if(button.dataset.ovenPart==='door'){
      const index=Number(button.dataset.pointIndex),position=pointPosition(index);
      const transformed=(pointAnchors[index]?.object?position:ovenDoor.transformDoorPoint(position)).join(' '),normal=pointNormal(index).join(' ');
      button.dataset.position=transformed;button.dataset.normal=normal;
      mv.updateHotspot({name:button.slot,position:transformed,normal});
    }
  });
  schedulePointCaption();
}
function updateLightButton(){
  const on=lightStates.get(selected.id)||false;
  const noun='전원',label=`${noun} ${on?'끄기':'켜기'}`;
  const shown=on&&loaded&&!!lightControls&&selected.category==='hood';
  $('.stage').classList.toggle('has-task-light',shown);$('#viewer-wrap').classList.toggle('has-task-light',shown);
  setCornerControl($('#corner-light'),on,!loaded||!lightControls,label);
  const button=$('#light-toggle');if(!button)return;
  updatePressed('light-toggle',on);$('#light-label').textContent=label;$('#light-status').textContent=on?'ON':'OFF';
  button.disabled=!loaded||!lightControls;
}
async function prepareTaskLights(){
  if(selected.category!=='hood'&&selected.category!=='oven')return;
  const serial=loadSerial,productId=selected.id,materials=mv.model.materials;
  try{
    if(productId==='EOF-1413NT'){
      // The same power button controls the display and the concealed right-side cavity lamp.
      modelPower=new window.NavienOvenPower(mv);lightControls={power:modelPower};
      applyTaskLights(lightStates.get(productId)||false);return;
    }
    if(productId==='RAB552-09TCAC'){
      modelPower=new window.NavienRabPower(mv);lightControls={power:modelPower};
    }else{
      // RGI's lights are baked into its bottom texture. Use a mask so only the
      // two lamp strips emit light, and preserve the filter and steel finish.
      const material=materials[6],source=material.pbrMetallicRoughness.baseColorTexture.texture.source;
      let textures=lightTextureCache.get(productId);
      if(!textures){
      const thumbnail=await source.createThumbnail(1024,1024);
      let image;
      try{image=await new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=thumbnail;});}
      finally{URL.revokeObjectURL(thumbnail);}
      const makeCanvas=()=>{const c=document.createElement('canvas');c.width=1024;c.height=1024;return c;};
      const off=makeCanvas(),on=makeCanvas(),mask=makeCanvas();
      off.getContext('2d').drawImage(image,0,0);on.getContext('2d').drawImage(image,0,0);
      const maskCtx=mask.getContext('2d');maskCtx.fillStyle='#000';maskCtx.fillRect(0,0,1024,1024);
      for(const [x,y,w,h] of [[56,130,33,758],[935,128,33,756]]){
        for(const [canvas,color] of [[off,'#92928c'],[on,'#fff5dd'],[mask,'#fff']]){
          const ctx=canvas.getContext('2d');ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,5);ctx.fill();
        }
      }
      const [offTexture,onTexture,emissionTexture]=await Promise.all([off,on,mask].map(c=>mv.createTexture(c.toDataURL('image/png'))));
      textures={offTexture,onTexture,emissionTexture};lightTextureCache.set(productId,textures);
      }
      if(serial!==loadSerial)return;
      material.emissiveTexture.setTexture(textures.emissionTexture);
      // The front panel is printed on the front texture (material 0). Its key labels and the
      // "On" ring live in separate emission textures (power off / on), so the print stays untouched.
      const panel=materials[0];
      if(!textures.panelOff)[textures.panelOff,textures.panelOn]=await Promise.all([false,true].map(on=>mv.createTexture(drawRgiPanel(on))));
      if(serial!==loadSerial)return;
      panel.setEmissiveFactor([1,1,1]);panel.setEmissiveStrength?.(1.6);
      lightControls={material,offTexture:textures.offTexture,onTexture:textures.onTexture,panel:{material:panel,off:textures.panelOff,on:textures.panelOn}};
    }
    if(serial!==loadSerial)return;
    lightRig=new window.NavienLightRig(mv,productId,modelSize,modelCenter);
    applyTaskLights(lightStates.get(productId)||false);
    updateLightButton();
  }catch(error){
    if(serial!==loadSerial)return;
    lightControls=null;updateLightButton();
    console.warn('LED preview could not be prepared:',error.message||error);
  }
}
// RGI front texture (2048px, stored upside down): the black panel spans x 510-1541,
// y 114-256 and its ring is centred at (1028,164). One pixel is 2.03x taller than wide on
// the model, so drawing uses world-proportional units (1 unit = 1 horizontal pixel).
// Power off: every key label is faint unlit print. Power on: the light key and the "On" ring light up.
function drawRgiPanel(on){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=2048;
  const ctx=canvas.getContext('2d'),aspect=7.139/3.52;
  ctx.fillStyle='#000';ctx.fillRect(0,0,2048,2048);
  ctx.translate(1028,164);ctx.scale(1,-1/aspect);
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='500 24px "Pretendard","Malgun Gothic",sans-serif';
  [['자동',-385],['조명',-268],['정지',-150],['풍량',150],['타이머',270],['필터',392]].forEach(([text,x])=>{ctx.fillStyle=on&&text==='조명'?'#eef3f8':'#2f3337';ctx.fillText(text,x,0);});
  if(!on)return canvas.toDataURL('image/png');
  ctx.strokeStyle='rgba(205,232,255,.3)';ctx.lineWidth=11;ctx.beginPath();ctx.arc(0,0,68,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle='#f4f8ff';ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(0,0,68,0,Math.PI*2);ctx.stroke();
  // Segment-display style "On": a full 0 and a lower-case n.
  ctx.strokeStyle='#f4f8ff';ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';
  ctx.beginPath();ctx.roundRect(-31,-25,25,50,4);ctx.stroke();
  ctx.beginPath();ctx.moveTo(7,25);ctx.lineTo(7,2);ctx.lineTo(31,2);ctx.lineTo(31,25);ctx.stroke();
  return canvas.toDataURL('image/png');
}
function applyTaskLights(on){
  if(!lightControls)return;
  const {material,offTexture,onTexture,power}=lightControls;
  power?.setEnabled(on);
  const panel=lightControls.panel;if(panel)panel.material.emissiveTexture.setTexture(on?panel.on:panel.off);
  if(material){
    if(offTexture)material.pbrMetallicRoughness.baseColorTexture.setTexture(on?onTexture:offTexture);
    else material.pbrMetallicRoughness.setBaseColorFactor(on?[1,.93,.76,1]:[.55,.57,.58,1]);
    material.setEmissiveFactor(on?[1,.83,.56]:[0,0,0]);
    material.setEmissiveStrength(on?2.5:0);
  }
  lightRig?.setEnabled(on);syncLightContext();
  lightStates.set(selected.id,on);updateLightButton();
}
function toggleTaskLights(){
  if(!loaded||!lightControls)return;
  ovenDoor?.showBody(); // The still picture used while the door moves shows the old lights.
  applyTaskLights(!lightStates.get(selected.id));hidePointCaption();

}
// 확인 가능한 부품은 이름으로 고정한다. 전역 최근접 면을 고르면 조작부 대신 필터에 붙을 수 있다.
// local은 해당 부품 좌표, box는 텍스처형 RGI의 외곽 상자 비율이다. 겉에서 볼 수 없는 내부 부품(모터, 댐퍼)은 포인트로 두지 않는다.
const POINT_PARTS={
  'EOF-1413NT':[
    {mesh:'Right side touch control fascia',local:[.23,.1705,.2289],offset:[-.019,.032,.001],normal:[0,0,1]},
    {mesh:'Photo referenced stainless cavity details',material:'Brushed stainless cooking cavity',local:[-.046,.168,-.1573],offset:[0,.101,.001],normal:[0,0,1]},
    {mesh:'Piano-black rectangular display with no lit digits',local:[0,0,.0019],offset:[0,.036,-.003],normal:[0,0,1]},
    {mesh:'Full-width satin silver handle with formed ends',local:[0,.30135,.27865],offset:[0,-.045,-.046],normal:[0,0,1],moving:true},
    {mesh:'Dial | pearl white select and microwave touch face',local:[0,.0007,0],offset:[0,-.039,-.019],normal:[0,0,1]},
    {mesh:'Photo referenced stainless cavity details',material:'Reflective stainless side panels',local:[-.046,.284,.04],offset:[-.149,-.002,.06],normal:[0,-1,0]},
    {mesh:'Glass turntable plate',local:[0,.003,0],offset:[.158,-.007,.159],normal:[0,1,0]}
  ],
  'RAB552-09TCAC':[
    {mesh:'Left air curtain | single inclined inner vane',local:[-.405,.039,.02],offset:[.033,-.011,0],normal:[0,-1,0]},
    {mesh:'Touch key | auto',local:[-.0548,.0175,.2515],offset:[0,.034,.009],normal:[0,0,1]},
    {mesh:'Touch key | light',local:[.0733,.0175,.2515],offset:[0,.034,.009],normal:[0,0,1]},
    {mesh:'Left filter | spring-release grip',fraction:[.5,0,.5],offset:[0,.005,.092],normal:[0,-1,0]},
    {mesh:'Center round clear domed window',local:[0,-1,0],offset:[0,.003,.024],normal:[0,-1,0]}
  ],
  'ERI-6553AF':[
    {mesh:'후드연동 구분선',local:[.134,.005,.208],offset:[0,0,-.022],normal:[0,1,0]},
    {mesh:'컨트롤 다이얼 | 탈착형 알루미늄',fraction:[.5,1,.5],offset:[0,-.013,-.045],normal:[0,1,0]},
    {mesh:'상판 | 590 × 510 × 5 mm',local:[.262,.005,.1],normal:[0,1,0]},
    {mesh:'상판 | 590 × 510 × 5 mm',local:[.255,.005,-.04],normal:[0,1,0]},
    {mesh:'플렉스존 인쇄',fraction:[.5,.5,.5],offset:[-.124,0,0],normal:[0,1,0]},
    {mesh:'잔열 경고 외곽',fraction:[.5,.5,.5],offset:[-.025,0,.003],normal:[0,1,0]},
    {mesh:'10년 IH 코일 보증 라벨',fraction:[.5,.5,.5],offset:[0,0,-.018],normal:[0,1,0]},
    {mesh:'상판 | 590 × 510 × 5 mm',local:[.283,.005,-.12],normal:[0,1,0]}
  ],
  'RGI350-03TAAC':[
    {box:[0,-.4,.5],normal:[0,0,1]},
    {box:[0,-.5,-.12],normal:[0,-1,0]},
    {box:[.5,.18,.13],normal:[1,0,0]},
    {box:[.43,-.5,0],normal:[0,-1,0]},
    {box:[.19,-.4,.5],normal:[0,0,1]},
    {box:[-.19,-.4,.5],normal:[0,0,1]}
  ]
};
// Choosing a point zooms in on the part it describes.
// box: the part's area in metres [min, max]; zoomToBox fits it beside or below the caption. door: follows the oven door.
// RGI350-03TAAC instead follows the viewer of its product detail page (RGI350-03TAAC_PD.html), where targets
// and sizes are fractions of the product's bounding box.
const PANEL_FOCUS={theta:0,phi:90,target:[0,-.444,.5],panel:true};
const POINT_FOCUS={
  'EOF-1413NT':[
    {theta:0,phi:90,box:[[.155,.05,.22],[.262,.31,.255]]},
    {theta:0,phi:88,box:[[-.21,.06,-.165],[.12,.285,-.163]]},
    {theta:0,phi:90,box:[[.163,.228,.235],[.254,.272,.239]]},
    {theta:0,phi:75,box:[[-.245,.24,.235],[.245,.315,.289]],door:true,openPhi:42,openBox:[[-.26,.05,.217],[.24,.312,.289]]},
    {theta:0,phi:90,box:[[.17,.066,.235],[.246,.128,.255]]},
    {theta:0,phi:105,box:[[-.228,.052,-.172],[.131,.289,.213]]},
    {theta:0,phi:66,box:[[-.199,.055,-.129],[.099,.062,.18]]}
  ],
  'RAB552-09TCAC':[
    {theta:0,phi:165,box:[[-.446,.029,-.207],[-.355,.045,.198]]},
    {theta:0,phi:70,box:[[-.108,0,.24],[.025,.037,.26]]},
    {theta:0,phi:70,box:[[-.025,0,.24],[.108,.037,.26]]},
    {theta:0,phi:165,box:[[-.362,.024,-.205],[-.032,.034,.19]]},
    {theta:0,phi:165,box:[[-.035,.025,-.18],[.035,.034,-.118]]}
  ],
  'ERI-6553AF':[
    {theta:0,phi:35,box:[[.078,.005,.196],[.172,.005,.215]]},
    {theta:0,phi:45,box:[[-.048,.005,.166],[.048,.018,.222]]},
    {theta:25,phi:55,box:[[.03,0,.03],[.297,.005,.2]]},
    {theta:0,phi:35,box:[[.025,.005,-.15],[.238,.005,.07]]},
    {theta:0,phi:35,box:[[-.235,.005,-.23],[-.03,.005,.152]]},
    {theta:0,phi:35,box:[[.256,.005,-.25],[.286,.005,-.222]]},
    {theta:0,phi:35,box:[[.215,.005,.197],[.28,.005,.231]]},
    {theta:65,phi:78,box:[[.2,-.054,-.255],[.295,.005,.255]]}
  ],
  'RGI350-03TAAC':[
    PANEL_FOCUS,
    {theta:0,phi:160,target:[0,-.5,0],width:1.05,height:.55},
    {theta:90,phi:90,target:[0,.05,0],width:1.1,height:.72},
    {theta:0,phi:160,target:[.38,-.5,0],width:.48,height:.42},
    PANEL_FOCUS,
    PANEL_FOCUS
  ]
};
let pointAnchors=[];
function boxPoint(v){return v.map((value,n)=>modelCenter[['x','y','z'][n]]+value*modelSize[['x','y','z'][n]]);}
function snapPointsToSurface(){
  pointAnchors=[];
  let tris,scene,V,toTarget;
  try{
    scene=window.NavienThree.getScene(mv);V=window.NavienThree.Vector3;const list=[];
    scene.target.updateMatrixWorld(true);toTarget=scene.target.matrixWorld.clone().invert();
    scene.model.traverse(o=>{
      if(!o.isMesh||!o.visible)return;
      const g=o.geometry,pos=g.attributes.position,index=g.index,m=toTarget.clone().multiply(o.matrixWorld),v=new V();
      const verts=new Float32Array(pos.count*3);for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i).applyMatrix4(m);verts[i*3]=v.x;verts[i*3+1]=v.y;verts[i*3+2]=v.z;}
      list.push({object:o,verts,index:index?index.array:null,count:index?index.count:pos.count});
    });
    tris=list;
  }catch(error){console.warn('Point surface snapping skipped:',error.message);return;}
  const key=s=>(s||'').replace(/[^\p{L}\p{N}]/gu,'').toLowerCase();
  const matches=(object,spec)=>{
    let named=!spec.mesh;
    for(let node=object;node&&!named;node=node.parent)named=key(node.name)===key(spec.mesh)||key(node.userData?.name)===key(spec.mesh);
    return named&&(!spec.material||key(object.material?.name)===key(spec.material));
  };
  const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  selected.points.forEach((point,i)=>{
    const spec=POINT_PARTS[selected.id]?.[i];
    if(!spec)return;
    const candidates=tris.filter(tri=>matches(tri.object,spec));
    if(!candidates.length){console.warn(`Point part not found: ${selected.id} #${i+1} ${spec.mesh}`);return;}
    let near=Infinity,position=null,object=null;
    for(const tri of candidates){
      const {object:mesh,verts,index,count}=tri;
      let target=boxPoint(spec.box||point[2]);
      if(spec.local||spec.fraction){
        let local=spec.local;
        if(!local){mesh.geometry.computeBoundingBox();const b=mesh.geometry.boundingBox;local=spec.fraction.map((f,k)=>b.min[['x','y','z'][k]]+f*(b.max[['x','y','z'][k]]-b.min[['x','y','z'][k]]));}
        target=new V(...local).applyMatrix4(mesh.matrixWorld).applyMatrix4(toTarget).toArray();
      }
      for(let t=0;t<count;t+=3){
        const ia=(index?index[t]:t)*3,ib=(index?index[t+1]:t+1)*3,ic=(index?index[t+2]:t+2)*3;
        const a=[verts[ia],verts[ia+1],verts[ia+2]],b=[verts[ib],verts[ib+1],verts[ib+2]],c=[verts[ic],verts[ic+1],verts[ic+2]];
        const cp=closestOnTriangle(target,a,b,c,sub,dot),d=sub(target,cp),dist=dot(d,d);
        if(dist<near){near=dist;position=cp;object=mesh;}
      }
    }
    if(!position)return;
    // Keep the number beside the part it describes instead of on top of it.
    if(spec.offset)position=position.map((v,n)=>v+spec.offset[n]);
    const anchor={position,normal:spec.normal,part:spec.mesh||'textured product surface'};
    if(spec.moving){
      anchor.object=object;anchor.target=scene.target;
      anchor.localPosition=object.worldToLocal(scene.target.localToWorld(new V(...position))).toArray();
      anchor.localNormal=new V(...spec.normal).transformDirection(scene.target.matrixWorld).transformDirection(object.matrixWorld.clone().invert()).toArray();
    }
    pointAnchors[i]=anchor;
  });
}
// 삼각형 abc 위에서 점 p에 가장 가까운 점 (Ericson, Real-Time Collision Detection 5.1.5).
function closestOnTriangle(p,a,b,c,sub,dot){
  const ab=sub(b,a),ac=sub(c,a),ap=sub(p,a),d1=dot(ab,ap),d2=dot(ac,ap);
  const at=(s,t)=>[a[0]+ab[0]*s+ac[0]*t,a[1]+ab[1]*s+ac[1]*t,a[2]+ab[2]*s+ac[2]*t];
  if(d1<=0&&d2<=0)return a;
  const bp=sub(p,b),d3=dot(ab,bp),d4=dot(ac,bp);if(d3>=0&&d4<=d3)return b;
  const vc=d1*d4-d3*d2;if(vc<=0&&d1>=0&&d3<=0)return at(d1/(d1-d3),0);
  const cp=sub(p,c),d5=dot(ab,cp),d6=dot(ac,cp);if(d6>=0&&d5<=d6)return c;
  const vb=d5*d2-d1*d6;if(vb<=0&&d2>=0&&d6<=0)return at(0,d2/(d2-d6));
  const va=d3*d6-d5*d4;if(va<=0&&d4-d3>=0&&d5-d6>=0){const w=(d4-d3)/((d4-d3)+(d5-d6));return [b[0]+(c[0]-b[0])*w,b[1]+(c[1]-b[1])*w,b[2]+(c[2]-b[2])*w];}
  const denom=1/(va+vb+vc);return at(vb*denom,vc*denom);
}
function pointPosition(i){
  const anchor=pointAnchors[i];
  if(anchor?.object){
    anchor.object.updateWorldMatrix(true,false);
    const v=new window.NavienThree.Vector3(...anchor.localPosition);
    return anchor.target.worldToLocal(anchor.object.localToWorld(v)).toArray();
  }
  return anchor?.position||boxPoint(selected.points[i][2]);
}
function pointNormal(i){
  const anchor=pointAnchors[i];
  if(anchor?.object)return new window.NavienThree.Vector3(...anchor.localNormal).transformDirection(anchor.object.matrixWorld).transformDirection(anchor.target.matrixWorld.clone().invert()).toArray();
  return anchor?.normal||selected.points[i][2].map(Math.sign);
}
function buildHotspots(){
  mv.querySelectorAll('button,[slot^="hotspot-"]').forEach(e=>e.remove());
  if(!loaded)return;
  if(showPoints)selected.points.forEach((point,i)=>{
    const b=document.createElement('button');b.className='hotspot';b.textContent=i+1;b.slot=`hotspot-point-${i}`;b.dataset.position=pointPosition(i).join(' ');b.dataset.normal=(pointAnchors[i]?.normal||point[2].map(v=>Math.sign(v))).join(' ');b.dataset.visibilityAttribute='visible';b.setAttribute('aria-label',point[0]);b.setAttribute('aria-controls','point-caption');b.setAttribute('aria-expanded','false');b.onclick=()=>focusPoint(i);mv.append(b);
    b.dataset.anchorPart=pointAnchors[i]?.part||'';b.dataset.normal=pointNormal(i).join(' ');
    if(selected.id==='EOF-1413NT'&&point[4]){b.dataset.ovenPart=point[4];b.dataset.pointIndex=i;}
  });
  // Corners of the RGI control panel, so a point caption can stay clear of it.
  if(selected.cornerTools)[[-.29,-.5],[.29,-.5],[-.29,-.405],[.29,-.405]].forEach(([x,y],i)=>{
    const e=document.createElement('span');e.slot=`hotspot-panel-${i}`;e.className='dim-anchor';e.dataset.position=boxPoint([x,y,.5]).join(' ');e.dataset.normal='0 0 1';mv.append(e);
  });
  updateOvenHotspots();
  if(showDimensions){
    dimensionGuides=buildDimensionGuides();
    dimensionGuides.points.forEach((v,i)=>{const e=document.createElement('span');e.slot=`hotspot-dim-${i}`;e.className='dim-anchor';e.dataset.position=v.join(' ');e.dataset.normal='0 0 1';mv.append(e);});
  }
  drawDimensions();
}
function focusPoint(i){
  if(!loaded)return;
  if(selectedPoint===i&&!$('#point-caption').hidden){hidePointCaption();return;}
  if(!showPoints){showPoints=true;updatePressed('points',true);}
  buildHotspots();selectedPoint=i;
  $$('.hotspot').forEach((b,n)=>{b.classList.toggle('selected',n===i);b.setAttribute('aria-expanded',String(n===i));if(n===i)b.setAttribute('aria-describedby','point-caption');else b.removeAttribute('aria-describedby');});
  const point=selected.points[i],caption=$('#point-caption'),title=document.createElement('b'),description=document.createElement('span');
  title.textContent=`${i+1}. ${point[0]}`;description.textContent=point[1];caption.replaceChildren(title,description);caption.hidden=false;$('.stage').classList.add('has-caption');
  const close=document.createElement('button');close.type='button';close.className='point-caption-close';close.setAttribute('aria-label','포인트 설명 닫기');close.innerHTML=icon('close');
  close.onclick=()=>{hidePointCaption();mv.querySelector(`[slot="hotspot-point-${i}"]`)?.focus();};caption.append(close);
  zoomToPoint(POINT_FOCUS[selected.id][i]);
  schedulePointCaption();
}
// The light beam would cover the filter and LEDs when looking up at a hood.
function lightContext(){return mv.getCameraOrbit().phi<Math.PI*.82;}
function syncLightContext(){lightRig?.showContext(lightContext());}
function leavePointFocus(){pointFocus=null;mv.fieldOfView=selected.cornerTools?CORNER_FOV+'deg':'auto';}
function viewVectors(theta,phi){
  return {right:[Math.cos(theta),0,-Math.sin(theta)],up:[-Math.cos(phi)*Math.sin(theta),Math.sin(phi),-Math.cos(phi)*Math.cos(theta)]};
}
// Parts of the canvas that floating controls cover.
function viewerInsets(){
  const wrap=$('#viewer-wrap').getBoundingClientRect(),corner=$('#viewer-corner').getBoundingClientRect();
  return {top:12,left:12,right:wrap.right-corner.left+12,bottom:12};
}
// Captions of focused parts leave room for the corner tools on narrow screens.
function captionWidth(width){return Math.min(280,width-(captionDock?viewerInsets().right+12:24));}
// Fits the part into the free area next to its caption, whichever of "beside" and "below" shows it larger.
function zoomToBox(focus){
  const W=mv.clientWidth,H=mv.clientHeight,inset=viewerInsets(),caption=$('#point-caption');
  const open=focus.door&&ovenDoor&&ovenDoor.progress>.5,theta=focus.theta*Math.PI/180,phi=(open?focus.openPhi:focus.phi)*Math.PI/180;
  const {right,up}=viewVectors(theta,phi),[lo,hi]=open?focus.openBox:focus.box;
  let corners=[0,1,2,3,4,5,6,7].map(i=>[i&1?hi[0]:lo[0],i&2?hi[1]:lo[1],i&4?hi[2]:lo[2]]);
  if(focus.door&&ovenDoor)corners=corners.map(p=>ovenDoor.transformDoorPoint(p));
  // Frame the point's number together with the part.
  const framed=[...corners,pointPosition(selectedPoint)];
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],xs=framed.map(p=>dot(p,right)),ys=framed.map(p=>dot(p,up));
  const w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);
  captionDock='right';const bubbleW=captionWidth(W);caption.style.width=bubbleW+'px';
  const freeW=W-inset.left-inset.right,freeH=H-inset.top-inset.bottom,sideW=freeW-bubbleW-40,belowH=freeH-caption.offsetHeight-48;
  const beside=sideW>0?Math.min(sideW*.76/w,freeH*.76/h):0,below=Math.min(freeW*.76/w,Math.max(60,belowH)*.84/h);
  const scale=Math.max(beside,below);captionDock=beside>=below?'right':'top';
  const x=captionDock==='right'?inset.left+sideW/2:inset.left+freeW/2,y=captionDock==='right'?inset.top+freeH/2:H-inset.bottom-belowH/2;
  const centre=[0,1,2].map(n=>(Math.min(...corners.map(p=>p[n]))+Math.max(...corners.map(p=>p[n])))/2);
  const shiftX=(Math.min(...xs)+Math.max(...xs))/2-dot(centre,right)-(x-W/2)/scale,shiftY=(Math.min(...ys)+Math.max(...ys))/2-dot(centre,up)+(y-H/2)/scale;
  const target=centre.map((v,n)=>v+right[n]*shiftX+up[n]*shiftY);
  // Stay outside the product and narrow the field of view for small parts. Portrait views are widened by model-viewer.
  const half=H/scale/2/Math.max(1,mv.getIdealAspect()/(W/H)),far=Math.hypot(modelSize.x,modelSize.y,modelSize.z)*1.1;
  const limit=CORNER_FOV*Math.PI/360,fov=Math.min(limit,Math.atan(half/far)),radius=fov===limit?half/Math.tan(limit):far;
  mv.querySelectorAll('[slot^="hotspot-region-"]').forEach(e=>e.remove());
  corners.forEach((p,i)=>{const e=document.createElement('span');e.slot=`hotspot-region-${i}`;e.className='dim-anchor';e.dataset.position=p.join(' ');e.dataset.normal='0 0 1';mv.append(e);});
  moveToFocus(target,theta*180/Math.PI,phi*180/Math.PI,radius,fov*360/Math.PI);
}
function moveToFocus(target,theta,phi,radius,fovDegrees){
  const size=modelSize,aspect=mv.clientWidth/mv.clientHeight;
  pointFocus={target,last:null,start:null,end:Math.max(size.y,(selected.cornerTools?size.x:Math.hypot(size.x,size.z))/aspect)/1.4};
  // model-viewer ignores an unchanged value, so a tiny alternating difference re-frames a view the user has moved.
  const nudge=1+(focusCount++%2)*1e-5;
  viewTouched=true;releaseZoom();mv.resetTurntableRotation();
  mv.cameraTarget=target.map(v=>v+'m').join(' ');mv.cameraOrbit=`${theta}deg ${phi}deg ${radius*nudge}m`;mv.fieldOfView=fovDegrees*nudge+'deg';
}
function zoomToPoint(focus){
  if(focus.box){zoomToBox(focus);return;}
  const aspect=mv.clientWidth/mv.clientHeight,size=modelSize,fovDegrees=focus.panel?12:CORNER_FOV,fov=fovDegrees*Math.PI/180;
  const span=focus.panel?size.x*.505/(aspect*.66):Math.max(size.x*focus.width/aspect,size.y*focus.height)/.76;
  // model-viewer widens the field of view in portrait, so follow it for the control panel.
  const radius=span/(2*Math.tan(fov/2)*(focus.panel?Math.max(1,mv.getIdealAspect()/aspect):1));
  const {up}=viewVectors(focus.theta*Math.PI/180,focus.phi*Math.PI/180);
  // Leave room above the control panel for its caption.
  const lower=aspect<.8?Math.min(190,mv.clientHeight*.31):Math.min(125,mv.clientHeight*.21),shift=focus.panel?span*lower/mv.clientHeight:0;
  const target=boxPoint(focus.target).map((v,n)=>v+up[n]*shift);
  moveToFocus(target,focus.theta,focus.phi,radius,fovDegrees);
}
// Zooming out from a point gradually brings the orbit centre back to the middle of the product.
function recenterOnZoomOut(source){
  const focus=pointFocus;if(!focus)return;
  const span=mv.getCameraOrbit().radius*Math.tan(mv.getFieldOfView()*Math.PI/360),previous=focus.last;focus.last=span;
  if(previous===null)return;
  if(focus.start===null){
    if(source!=='user-interaction'||span<=previous+.00001)return;
    focus.start=previous;focus.end=Math.max(focus.end,previous*1.6);
  }
  if(Math.abs(span-previous)<.00001)return;
  const t=Math.max(0,Math.min(1,(span-focus.start)/(focus.end-focus.start)));
  if(t===1){pointFocus=null;mv.cameraTarget='auto auto auto';return;}
  const blend=t*t*(3-2*t),center=[modelCenter.x,modelCenter.y,modelCenter.z];
  mv.cameraTarget=focus.target.map((v,n)=>v+(center[n]-v)*blend+'m').join(' ');
}
// Wheel zoom keeps the spot under the pointer in place while the view comes closer. Zooming out leads back
// to the middle of the product. Positions are relative to that middle.
function releaseZoom(){zoomPointer=null;zoomAim=null;zoomShift=[0,0,0];}
const dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function zoomLens(){
  const {theta,phi,radius}=mv.getCameraOrbit(),half=Math.tan(mv.getFieldOfView()*Math.PI/360),turn=theta-(mv.turntableRotation||0),aspect=mv.clientWidth/mv.clientHeight;
  return {theta,phi,radius,aspect,span:radius*half,tan:half*Math.max(1,mv.getIdealAspect()/aspect),...viewVectors(turn,phi),back:[Math.sin(phi)*Math.sin(turn),Math.cos(phi),Math.sin(phi)*Math.cos(turn)]};
}
function aimZoom(event){
  if(!loaded||pointFocus||!event.deltaY)return;
  if(event.deltaY>0){zoomPointer=null;return;}
  const {theta,phi}=zoomLens(),old=zoomPointer,x=event.clientX,y=event.clientY;
  if(old?.spot&&old.x===x&&old.y===y&&old.theta===theta&&old.phi===phi)return;
  zoomPointer={x,y,theta,phi,spot:spotUnderPointer({x,y})};
}
function spotUnderPointer({x,y}){
  const lens=zoomLens(),{radius,tan,aspect,back,up,right}=lens,box=mv.getBoundingClientRect(),middle=[modelCenter.x,modelCenter.y,modelCenter.z];
  const sx=((x-box.left)/box.width*2-1)*aspect*tan,sy=(1-(y-box.top)/box.height*2)*tan,hit=mv.positionAndNormalFromPoint(x,y)?.position;
  // Beside the product, take its nearest edge.
  const limit=[modelSize.x/2,modelSize.y/2,modelSize.z/2];
  const point=hit?[hit.x,hit.y,hit.z].map((v,n)=>v-middle[n]):zoomShift.map((v,n)=>Math.max(-limit[n],Math.min(limit[n],v+(right[n]*sx+up[n]*sy)*radius)));
  const offset=point.map((v,n)=>v-zoomShift[n]),depth=dot3(offset,back),scale=(radius-depth)*tan;
  return {point,depth,x:dot3(offset,right)/scale,y:dot3(offset,up)/scale};
}
function followZoom(source){
  if(source==='user-interaction')viewTouched=true;
  if(pointFocus)return;
  const {theta,phi,radius,span,tan,back,up,right}=zoomLens();
  if(!viewTouched)homeSpan=span;
  if(zoomPointer&&Math.abs(theta-zoomPointer.theta)+Math.abs(phi-zoomPointer.phi)>.001)zoomPointer=null;
  if(span>=homeSpan){
    zoomAim=null;
    // A smaller product first grows in place, so look again what is under the pointer once this frame is drawn.
    const waiting=zoomPointer;
    if(waiting&&span>homeSpan*1.0001)queueMicrotask(()=>{if(zoomPointer===waiting&&loaded&&!pointFocus)waiting.spot=spotUnderPointer(waiting);});
  }else if(zoomPointer){
    const {point,depth,x,y}=zoomPointer.spot,scale=(radius-depth)*tan;
    zoomAim={span,shift:point.map((v,n)=>v-(right[n]*x+up[n]*y)*scale-back[n]*depth)};
  }
  const share=zoomAim?(homeSpan-span)/(homeSpan-zoomAim.span):0,next=zoomAim?zoomAim.shift.map(v=>v*share):[0,0,0];
  const step=next.map((v,n)=>v-zoomShift[n]);if(!step.some(Boolean))return;
  zoomShift=next;
  mv.cameraTarget=zoomAim?[modelCenter.x,modelCenter.y,modelCenter.z].map((v,n)=>v+next[n]+'m').join(' '):'auto auto auto';
  // model-viewer eases its target separately from the zoom. Move it by the same step in the same frame instead.
  const scene=window.NavienThree?.getScene(mv);if(!scene?.target)return;
  ['x','y','z'].forEach((key,n)=>{scene.target.position[key]-=step[n];});scene.target.updateMatrixWorld();scene.queueRender();
}
function hidePointCaption(){
  selectedPoint=-1;captionDock=null;const caption=$('#point-caption');caption.hidden=true;$('.stage').classList.remove('has-caption');cancelAnimationFrame(pointCaptionFrame);
  $$('.hotspot').forEach(b=>{b.classList.remove('selected');b.setAttribute('aria-expanded','false');b.removeAttribute('aria-describedby');});
}
function schedulePointCaption(){
  cancelAnimationFrame(pointCaptionFrame);
  if(selectedPoint>=0&&!$('#point-caption').hidden)pointCaptionFrame=requestAnimationFrame(positionPointCaption);
}
function positionPointCaption(){
  const caption=$('#point-caption');if(caption.hidden||selectedPoint<0||!loaded)return;
  const point=mv.queryHotspot(`hotspot-point-${selectedPoint}`)?.canvasPosition;
  const wrap=$('#viewer-wrap'),width=wrap.clientWidth,height=wrap.clientHeight;
  if(!point||point.x<0||point.x>width||point.y<0||point.y>height){caption.style.visibility='hidden';return;}
  const margin=12,gap=20,bubbleWidth=captionWidth(width);
  caption.style.width=bubbleWidth+'px';const bubbleHeight=caption.offsetHeight;
  const clamp=(value,min,max)=>Math.max(min,Math.min(Math.max(min,max),value));
  let side,x,y;
  if(width-point.x>=bubbleWidth+gap+margin){side='right';x=point.x+gap;y=point.y-24;}
  else if(point.x>=bubbleWidth+gap+margin){side='left';x=point.x-bubbleWidth-gap;y=point.y-24;}
  else{side=height-point.y>=bubbleHeight+gap+margin?'bottom':'top';x=point.x-bubbleWidth/2;y=side==='bottom'?point.y+gap:point.y-bubbleHeight-gap;}
  x=clamp(x,margin,width-bubbleWidth-margin);y=clamp(y,margin,height-bubbleHeight-margin);
  if(captionDock){const spot=dockedCaptionSpot(point,bubbleWidth,bubbleHeight);if(spot){x=clamp(spot[0],margin,width-bubbleWidth-viewerInsets().right);y=clamp(spot[1],margin,height-bubbleHeight-margin);}}
  if(selected.cornerTools)[x,y]=clearCaptionSpot(x,y,point,bubbleWidth,bubbleHeight,width,height,margin);
  caption.dataset.side=side;caption.style.left=x+'px';caption.style.top=y+'px';
  caption.style.setProperty('--arrow-x',clamp(point.x-x,16,bubbleWidth-16)+'px');
  caption.style.setProperty('--arrow-y',clamp(point.y-y,16,bubbleHeight-16)+'px');caption.style.visibility='visible';
}
// Beside or above the focused part, past its number, on the side zoomToBox left free.
function dockedCaptionSpot(point,w,h){
  const p=[0,1,2,3,4,5,6,7].map(i=>mv.queryHotspot(`hotspot-region-${i}`)?.canvasPosition);
  if(p.some(v=>!v||!Number.isFinite(v.x)||!Number.isFinite(v.y)))return null;
  if(captionDock==='right')return [Math.max(...p.map(v=>v.x),point.x+14)+16,point.y-26];
  return [point.x-w/2,Math.min(...p.map(v=>v.y),point.y-14)-16-h];
}
// Area of the corner tools in the pixels of the 3D view, with a small gap around it.
function cornerBlock(width){
  const wrap=$('#viewer-wrap').getBoundingClientRect(),scale=wrap.width/width||1,rects=[...$('#viewer-corner').children].map(e=>e.getBoundingClientRect()).filter(r=>r.width);
  return {left:(Math.min(...rects.map(r=>r.left))-wrap.left)/scale-8,right:width,top:0,bottom:(Math.max(...rects.map(r=>r.bottom))-wrap.top)/scale+8};
}
// Moves a caption off the control panel (when it is the subject) and off the corner tools.
function clearCaptionSpot(x,y,point,w,h,width,height,margin){
  const corner=cornerBlock(width);
  const blocks=[corner],spots=[[corner.left-w,y],[x,corner.bottom]];
  if(POINT_FOCUS[selected.id]?.[selectedPoint]?.panel){
    const p=[0,1,2,3].map(i=>mv.queryHotspot(`hotspot-panel-${i}`)?.canvasPosition);
    if(p.every(v=>v&&Number.isFinite(v.x)&&Number.isFinite(v.y))){
      const xs=p.map(v=>v.x),ys=p.map(v=>v.y),panel={left:Math.min(...xs)-8,right:Math.max(...xs)+8,top:Math.min(...ys)-8,bottom:Math.max(...ys)+8};
      const above=Math.min(panel.top-14,point.y-20)-h;
      blocks.push(panel);spots.unshift([x,above],[corner.left-w,above],[x,panel.bottom+14],[panel.left-w-14,y],[panel.right+14,y]);
    }
  }
  const free=([l,t])=>l>=margin&&t>=margin&&l+w<=width-margin&&t+h<=height-margin&&!blocks.some(b=>l<b.right&&l+w>b.left&&t<b.bottom&&t+h>b.top);
  return [[x,y],...spots].find(free)||[x,y];
}
function refreshViewerOverlays(){drawDimensions();schedulePointCaption();}
// Like the Duoback studio, dimension guides are fixed in the model's own space and turn with it.
// Width runs along the front of the base, depth along the base on the side the default view faces,
// and height stands at the opposite front corner, so all three start out in view.
function buildDimensionGuides(){
  const {x:w,y:h,z:d}=modelSize,c=modelCenter;
  const min={x:c.x-w/2,y:c.y-h/2,z:c.z-d/2},max={x:c.x+w/2,y:c.y+h/2,z:c.z+d/2};
  // Model units per metre: most models are in metres, but RGI is modelled 10x larger, so offsets follow the real size.
  const k=selected.size?w/(Number(selected.size.split("×")[0])/1000)||1:1;
  const right=parseFloat(selected.orbit)>=0,o=.07*k,t=.03*k,y0=min.y,zf=max.z+o,points=[];
  const xs=right?max.x+o:min.x-o,xh=right?min.x-o:max.x+o,out=right?1:-1;
  const at=v=>points.push(v)-1,seg=(a,b)=>[at(a),at(b)];
  const guides=[
    {name:'가로',value:0,line:seg([min.x,y0,zf],[max.x,y0,zf]),ticks:[seg([min.x,y0,zf-t],[min.x,y0,zf+t]),seg([max.x,y0,zf-t],[max.x,y0,zf+t])],label:at([c.x,y0,zf+.07*k])},
    {name:'깊이',value:1,line:seg([xs,y0,min.z],[xs,y0,max.z]),ticks:[seg([xs-t,y0,min.z],[xs+t,y0,min.z]),seg([xs-t,y0,max.z],[xs+t,y0,max.z])],label:at([xs+out*.08*k,y0,c.z])},
    {name:'높이',value:2,line:seg([xh,min.y,max.z],[xh,max.y,max.z]),ticks:[seg([xh-t,min.y,max.z],[xh+t,min.y,max.z]),seg([xh-t,max.y,max.z],[xh+t,max.y,max.z])],label:at([xh-out*.02*k,c.y,max.z])}
  ];
  return {points,guides,min,max,k};
}
// Camera position and viewing direction in model space (turntable rotation undone).
function dimensionCamera(){
  const {theta,phi,radius}=mv.getCameraOrbit(),tg=mv.getCameraTarget(),r=-(mv.turntableRotation||0);
  const rot=v=>[v[0]*Math.cos(r)+v[2]*Math.sin(r),v[1],-v[0]*Math.sin(r)+v[2]*Math.cos(r)];
  const target=rot([tg.x,tg.y,tg.z]),off=rot([Math.sin(phi)*Math.sin(theta),Math.cos(phi),Math.sin(phi)*Math.cos(theta)]);
  return {pos:target.map((v,i)=>v+off[i]*radius),dir:off.map(v=>-v)};
}
// True when the product's bounding box stands between the camera and p.
function dimensionHidden(cam,p,min,max,k=1){
  const e=.002*k,lo=[min.x+e,min.y+e,min.z+e],hi=[max.x-e,max.y-e,max.z-e];
  let t0=0,t1=.999;
  for(let k=0;k<3;k++){
    const d=p[k]-cam.pos[k];
    if(Math.abs(d)<1e-9){if(cam.pos[k]<lo[k]||cam.pos[k]>hi[k])return false;continue;}
    let a=(lo[k]-cam.pos[k])/d,b=(hi[k]-cam.pos[k])/d;if(a>b)[a,b]=[b,a];
    t0=Math.max(t0,a);t1=Math.min(t1,b);if(t0>t1)return false;
  }
  return true;
}
function drawDimensions(){
  const svg=$('#dimension-lines');
  if(!showDimensions||!loaded||!dimensionGuides){if(svg.childElementCount)svg.replaceChildren();return;}
  cancelAnimationFrame(dimensionFrame);dimensionFrame=requestAnimationFrame(()=>{
    const {points:world,guides,min,max,k}=dimensionGuides;
    const points=world.map((_,i)=>mv.queryHotspot(`hotspot-dim-${i}`)?.canvasPosition);
    if(points.some(p=>!p))return;
    const values=modelMeasurements();const unknown=!selected.size&&selected.id==='RGI350-03TAAC';
    const NS='http://www.w3.org/2000/svg',make=(tag,attrs,parent)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);parent.append(e);return e;};
    const lines=document.createElementNS(NS,'g'),labels=document.createElementNS(NS,'g');svg.replaceChildren(lines,labels);
    const box=svg.getBoundingClientRect(),corner=cornerBlock(box.width),PAD_X=11,PILL_H=26,cam=dimensionCamera();
    const depth=p=>p.reduce((s,v,k)=>s+(v-cam.pos[k])*cam.dir[k],0);
    // Draws only the parts of a segment that the product does not hide; returns whether any part showed.
    const draw=([ia,ib])=>{
      const A=world[ia],B=world[ib],sa=points[ia],sb=points[ib],wa=depth(A),wb=depth(B),N=32;
      const screen=s=>{const q=(1-s)*wa+s*wb;return{x:((1-s)*wa*sa.x+s*wb*sb.x)/q,y:((1-s)*wa*sa.y+s*wb*sb.y)/q};};
      let start=null,shown=false;
      for(let i=0;i<=N+1;i++){
        const s=i/N,seen=i<=N&&!dimensionHidden(cam,A.map((v,i)=>v+(B[i]-v)*s),min,max,k);
        if(seen&&start===null)start=s;
        if(!seen&&start!==null){const p=screen(start),q=screen(Math.min(1,s-(i>N?1/N:.5/N)));make('line',{x1:p.x,y1:p.y,x2:q.x,y2:q.y},lines);start=null;shown=true;}
      }
      return shown;
    };
    guides.forEach(guide=>{
      const shown=draw(guide.line);guide.ticks.forEach(draw);
      if(!shown||dimensionHidden(cam,world[guide.label],min,max,k))return;
      const g=make('g',{class:'dim-label'},labels),rect=make('rect',{rx:PILL_H/2,ry:PILL_H/2,height:PILL_H},g);
      const text=make('text',{'text-anchor':'middle','dominant-baseline':'central'},g);
      if(unknown)text.textContent=guide.name;
      else{text.append(guide.name+' ');make('tspan',{class:'dim-value'},text).textContent=`${values[guide.value]} mm`;}
      const pw=text.getComputedTextLength()+PAD_X*2,m=points[guide.label];
      // Zoomed in past this guide: drop its label instead of pinning it to the edge of the view.
      if(m.x<-pw/2||m.x>box.width+pw/2||m.y<-PILL_H||m.y>box.height+PILL_H){g.remove();return;}
      const cy=Math.max(PILL_H/2+4,Math.min(box.height-PILL_H/2-4,m.y)),end=cy-PILL_H/2<corner.bottom?corner.left:box.width-4;
      const cx=Math.max(pw/2+4,Math.min(end-pw/2,m.x));
      rect.setAttribute('x',cx-pw/2);rect.setAttribute('y',cy-PILL_H/2);rect.setAttribute('width',pw);
      text.setAttribute('x',cx);text.setAttribute('y',cy+.5);
    });
  });
}
function modelMeasurements(){return selected.size?selected.size.split('×').map(v=>Number(v.trim())):modelSize?['x','z','y'].map(k=>Math.round(modelSize[k]*1000)):null;}
function renderDetails(){
  $$('.detail-tabs button').forEach(b=>{const on=b.dataset.tab===tab;b.classList.toggle('active',on);b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});
  const p=selected,content=$('#detail-content');
  if(tab==='image'){
    const snapshot=snapshots.get(p.id),scenes=p.scenes||[];
    const gallery=scenes.length?`<img id="scene-main" class="scene-main" src="${asset(scenes[0].src)}" alt="${scenes[0].alt}">${scenes.length>1?`<div class="scene-thumbs" role="group" aria-label="연출 이미지 선택">${scenes.map((c,i)=>`<button type="button" class="scene-thumb" data-scene="${i}" aria-pressed="${i===0}" aria-label="${i+1}번째 연출 이미지 보기"><img src="${asset(c.src)}" alt=""></button>`).join('')}</div>`:''}`
      :snapshot?`<img class="image-preview" src="${snapshot}" alt="${p.id} 3D 렌더링 이미지">`:'<div class="summary-box"><p>모델이 준비되면 제품 이미지가 표시됩니다.</p></div>';
    content.innerHTML=`<h3 class="detail-gallery-title">${p.name} · 제품 이미지</h3>${gallery}<p class="image-note">${scenes.length?'제품 연출 이미지입니다.':'제공된 3D 모델을 렌더링한 이미지입니다.'}</p>`;
    $$('[data-scene]').forEach(b=>b.onclick=()=>{const c=scenes[Number(b.dataset.scene)];const main=$('#scene-main');main.src=asset(c.src);main.alt=c.alt;$$('[data-scene]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});
    return;
  }
  if(tab==='spec'){
    const rows=[['모델명',p.id],...(p.specs||[['제품 유형',p.categoryName],['색상',p.color],['제품 치수',p.comingSoon?'제품 사양 준비 중':'공식 사양 확인 필요'],['구성','제공된 3D 모델 기준']])];
    const cell=v=>Array.isArray(v)?v.map(([k,x])=>`<span class="spec-sub-row"><em>${k}</em><span>${x}</span></span>`).join(''):v;
    content.innerHTML=`<h3 class="section-label">제품 스펙</h3><table class="spec-table"><caption class="sr-only">${p.id} 모델 스펙</caption><tbody>${rows.map(([k,v])=>`<tr><th scope="row">${k}</th><td>${cell(v)}</td></tr>`).join('')}</tbody></table>`;return;
  }
  const measure=selected.id==='RGI350-03TAAC'?null:modelMeasurements();
  content.innerHTML=`<h3 class="section-label">색상 · 구성 선택</h3>${p.colors?`<p class="section-subtitle"><span id="color-name">${p.colors[colorIndex].name}</span> · ${p.colors.length}가지 색상</p><div class="color-options" role="radiogroup" aria-label="색상 선택">${p.colors.map((c,i)=>`<button type="button" class="color-option" role="radio" aria-checked="${i===colorIndex}" data-color="${i}"><i style="background:${c.swatch}"></i>${c.name}</button>`).join('')}</div>`:`<p class="section-subtitle">${p.color}</p><div class="color-option"><i style="background:${p.swatch}"></i>${p.color}</div>`}<div class="summary-box"><div class="eyebrow">${p.size?'제품 크기 mm':'3D 모델 크기 mm'}</div><h3>${p.size|| (measure?measure.join(' × '):loaded?'실제 치수 확인 필요':'모델 불러오는 중')}</h3><p>가로 × 깊이 × 높이 · ${p.size?'제품 사양 기준':'원본 3D 모델 기준, 실제 제품 치수와 다를 수 있음'}</p>${p.category==='oven'?`<div class="simulation lighting-control"><h4>전원 · 표시창 · 내부 조명</h4><button id="light-toggle" class="lighting-toggle" type="button" aria-pressed="false" disabled><span>${icon('power')}</span><span id="light-label">전원 켜기</span><b id="light-status">OFF</b></button></div><div class="simulation lighting-control"><h4>오븐 도어</h4><button id="door-toggle" class="lighting-toggle" type="button" aria-pressed="false" disabled data-state="closed"><span>${icon('door')}</span><span id="door-label">도어 열기</span><b id="door-status">닫힘</b></button></div>`:''}${p.category==='hood'?`<div class="simulation lighting-control"><h4>${p.id==='RAB552-09TCAC'?'전원 · AUTO LED · 조명':'전원 · 조작부 · LED 조명'}</h4><button id="light-toggle" class="lighting-toggle" type="button" aria-pressed="false" disabled><span>${icon('power')}</span><span id="light-label">${'전원 켜기'}</span><b id="light-status">OFF</b></button></div>`:''}</div><h3 class="section-label">주요 포인트</h3><div class="feature-list">${p.points.map(([title,desc],i)=>`<button class="feature-row" data-point="${i}"><span>${i+1}</span><div><b>${title}</b><p>${desc}</p></div></button>`).join('')}</div>`;
  $$('[data-color]').forEach(b=>b.onclick=()=>selectColor(Number(b.dataset.color)));
  const doorButton=$('#door-toggle');if(doorButton){doorButton.onclick=toggleOvenDoor;updateDoorButton();}
  const lightButton=$('#light-toggle');if(lightButton){lightButton.onclick=toggleTaskLights;updateLightButton();}
  $$('[data-point]').forEach(b=>b.onclick=()=>focusPoint(Number(b.dataset.point)));
}
$$('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;$$('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));renderList();});
$('#search').addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();renderList();});
$$('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;renderDetails();});
$('.detail-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const tabs=$$('[data-tab]');let i=tabs.findIndex(b=>b.dataset.tab===tab);i=e.key==='Home'?0:e.key==='End'?2:(i+(e.key==='ArrowRight'?1:2))%3;tab=tabs[i].dataset.tab;renderDetails();tabs[i].focus();});
$('#points').onclick=()=>{showPoints=!showPoints;updatePressed('points',showPoints);hidePointCaption();buildHotspots();};
$('#dimensions').onclick=()=>{showDimensions=!showDimensions;updatePressed('dimensions',showDimensions);hidePointCaption();if(showDimensions&&!selected.cornerTools)toast('원본 3D 모델 기준의 치수입니다.');buildHotspots();};
$('#fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('#viewer-wrap').requestFullscreen();}catch{toast('이 브라우저에서는 전체 화면을 지원하지 않습니다.');}};
$('.brand').onclick=e=>{e.preventDefault();filter='all';query='';$('#search').value='';$$('[data-filter]').forEach(b=>b.classList.toggle('active',b.dataset.filter==='all'));selectProduct(PRODUCTS[0].id,true);};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();$('#search').focus();}if(e.key==='Escape')hidePointCaption();});
window.addEventListener('resize',refreshViewerOverlays);
new ResizeObserver(refreshViewerOverlays).observe($('#viewer-wrap'));
if(matchMedia('(pointer:coarse)').matches)$('#viewer-hint').textContent='한 손가락으로 회전 · 두 손가락으로 확대해 보세요.';
const requested=new URLSearchParams(location.search).get('product');
// Without graphics acceleration the CPU has to move every pixel, so high-density screens draw 3D at 100%.
function limitSoftwareRendering(){
  try{
    const gl=window.NavienThree.getRenderer().threeRenderer.getContext(),info=gl.getExtension('WEBGL_debug_renderer_info');
    if(info&&/Basic Render|SwiftShader|llvmpipe|softpipe|software/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)))window.NavienMaxPixelRatio=1;
  }catch(error){console.warn('Graphics check skipped:',error.message);}
}
customElements.whenDefined('model-viewer').then(limitSoftwareRendering).then(()=>selectProduct(PRODUCTS.some(p=>p.id===requested)?requested:PRODUCTS[0].id,true));
