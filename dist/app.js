/* Product content comes from the supplied models. Published RAB dimensions are
   sourced separately; dimensions calculated from 3D models are labelled as such. */
const asset = name => window.__ASSETS?.[name] || `assets/${name}`;
const PRODUCTS = [
  {id:'EOF-1413NT',category:'oven',categoryName:'전기오븐',name:'전기오븐',family:'NAVIEN MAGIC · OVEN',description:'닫힌 도어 상태의 전기오븐. 전면 도어부터 조작부, 측면까지 제품의 외관을 입체적으로 살펴보세요.',tags:['전기오븐','닫힌 도어','360° 보기'],color:'모델 기본 색상',swatch:'#414445',orbit:'30deg 75deg auto',points:[['전면 도어','도어의 형태와 전면 디자인을 확인하세요.',[0,.02,.5]],['조작부','디스플레이와 버튼의 배치를 살펴보세요.',[.39,.1,.5]],['도어 손잡이','손잡이의 위치와 디자인을 확인하세요.',[-.1,.34,.52]],['측면 디자인','제품의 깊이와 측면 마감을 살펴보세요.',[.5,.04,0]]],url:'https://www.navienhouse.com/'},
  {id:'RAB552-09TCAC',category:'hood',categoryName:'3D 에어후드',name:'3D 에어후드 박스형',family:'NAVIEN MAGIC · AIR HOOD',description:'박스형 디자인의 나비엔 매직 3D 에어후드. 전면 디자인과 하부 흡입부를 다양한 각도에서 확인하세요.',tags:['3D 에어후드','박스형','스테인리스'],color:'스테인리스 · 블랙',swatch:'#919596',orbit:'-30deg 75deg auto',size:'898 × 520 × 350',specs:[['제품 유형','3D 에어후드 박스형'],['크기 (W×D×H)','898 × 520 × 350 mm'],['소재','스테인리스 스틸'],['조작 방식','터치식 스위치 (6 Key)'],['조명','LED 램프'],['정격 전원','단상 220V, 60Hz']],source:'https://www.kdnavien.co.kr/upload/products/product-doc/20250918100337238.pdf',points:[['전면 조작부','후드 전면의 터치 조작부를 살펴보세요.',[.15,.08,.5]],['흡입부와 필터','하단 보기로 흡입부의 구조를 확인하세요.',[0,-.5,.05]],['박스형 바디','스테인리스 소재의 박스형 외관을 살펴보세요.',[.5,.15,0]],['하부 디자인','하부의 구성과 조명 위치를 확인하세요.',[.27,-.5,.34]]],url:'https://www.navienhouse.com/products/G2000030038'},
  {id:'RGI350-03TAAC',category:'hood',categoryName:'레인지후드',name:'레인지후드',family:'NAVIEN · RANGE HOOD',description:'RGI350-03TAAC의 입체적인 제품 미리보기. 본체의 실루엣과 디테일을 자유롭게 회전하며 확인하세요.',tags:['레인지후드','제품 디테일','360° 보기'],color:'모델 기본 색상',swatch:'#323536',orbit:'43.1deg 86.5deg auto',points:[['전면 디자인','제품 전면의 디자인과 구성을 확인하세요.',[0,.05,.5]],['하부 구조','하단 보기로 하부 구조를 살펴보세요.',[0,-.5,.05]],['측면 실루엣','측면에서 본체의 깊이와 형태를 확인하세요.',[.5,.02,0]],['본체 디테일','확대해서 제품의 마감과 외관을 살펴보세요.',[-.3,.3,.3]]],url:'https://www.navienhouse.com/'}
];
const icons={search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',cube:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 5v10l9 5 9-5V8M12 13v10M7.5 5.5l9 5"/>',front:'<rect x="6" y="3" width="12" height="18" rx="1.5"/><path d="M10 18h4"/>',side:'<path d="M7 3h8l3 3v15H7V3Zm8 0v4h3"/>',back:'<rect x="6" y="3" width="12" height="18" rx="1.5"/><path d="M9 7h6M9 10h6M9 13h6M9 16h6"/>',layers:'<path d="m3 8 9-5 9 5-9 5-9-5Zm0 4 9 5 9-5M3 16l9 5 9-5"/>',ruler:'<path d="m3 16 13-13 5 5L8 21l-5-5Zm10-10 2 2m-5 1 2 2m-5 1 2 2m-5 1 2 2"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',rotate:'<path d="M3 10a9 9 0 0 1 16-5l2 3M21 3v5h-5M21 14a9 9 0 0 1-16 5l-2-3M3 21v-5h5"/>',reset:'<path d="M3 4v6h6M3 10a9 9 0 1 1 1 8"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.2"/>',expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',external:'<path d="M14 3h7v7M21 3l-11 11M10 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-6"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>'};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]||''}</svg>`;
function decorate(root=document){root.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));}
decorate();
const mv=$('#viewer');
let selected=PRODUCTS[0],filter='all',query='',tab='info',showPoints=true,showDimensions=false,spinning=false,loaded=false,selectedPoint=-1,modelSize=null,modelCenter=null,loadSerial=0;
const snapshots=new Map();
let toastTimer,dimensionFrame;
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2600);}
function renderList(){
  const matches=PRODUCTS.filter(p=>(filter==='all'||p.category===filter)&&`${p.id} ${p.name} ${p.categoryName} 경동 나비엔`.toLowerCase().includes(query));
  $('#result-count').textContent=`${matches.length}개 모델 · ${filter==='all'?'전체 컬렉션':filter==='oven'?'오븐 컬렉션':'후드 컬렉션'}`;
  $('#product-list').innerHTML=matches.length?matches.map(p=>`<button class="product-card ${p.id===selected.id?'active':''}" data-product="${p.id}" aria-pressed="${p.id===selected.id}"><span class="thumb" data-thumb="${p.id}"></span><span><strong>${p.id}</strong><span class="card-category">${p.name} · NAVIEN</span><span class="card-note">360° 제품 둘러보기</span><span class="swatches"><i style="background:${p.swatch}"></i></span></span></button>`).join(''):'<div class="empty">검색 결과가 없습니다.<br>다른 모델명을 입력해 보세요.</div>';
  $$('[data-product]').forEach(b=>b.onclick=()=>selectProduct(b.dataset.product));
  matches.forEach(p=>renderThumbnail(p));
}
function renderThumbnail(p){
  const wrap=$(`[data-thumb="${p.id}"]`);if(!wrap)return;
  if(snapshots.has(p.id)){const img=new Image();img.alt=p.name;img.src=snapshots.get(p.id);wrap.replaceChildren(img);return;}
  const mini=document.createElement('model-viewer');
  mini.src=asset(`${p.id}.glb`);mini.alt=p.name;mini.setAttribute('loading','eager');mini.setAttribute('reveal','auto');mini.setAttribute('camera-orbit',p.orbit);mini.setAttribute('environment-image',p.id==='RGI350-03TAAC'?'neutral':asset('studio-environment.hdr'));mini.setAttribute('interaction-prompt','none');mini.setAttribute('exposure','1.05');mini.setAttribute('shadow-intensity','.4');
  mini.addEventListener('load',()=>setTimeout(async()=>{if(!mini.isConnected)return;try{const blob=await mini.toBlob({mimeType:'image/png',idealAspect:true});const image=URL.createObjectURL(blob);snapshots.set(p.id,image);const img=new Image();img.alt=p.name;img.src=image;wrap.replaceChildren(img);if(selected.id===p.id&&tab==='image')renderDetails();}catch{}},350),{once:true});wrap.append(mini);
}
function selectProduct(id,initial=false){
  if(selected.id===id&&!initial)return;
  selected=PRODUCTS.find(p=>p.id===id);const p=selected;
  loadSerial++;loaded=false;modelSize=null;modelCenter=null;selectedPoint=-1;
  $('#loading').classList.remove('hide');$('#loading b').textContent='3D 제품을 불러오고 있어요';
  $('#model-family').textContent=p.family;$('#model-title').textContent=p.id;
  $('#detail-category').textContent=p.categoryName;$('#detail-index').textContent=`0${PRODUCTS.indexOf(p)+1} / 3`;
  $('#detail-title').textContent=p.id;$('#loading').setAttribute('aria-hidden','true');$('.detail-scroll').scrollTop=0;$('#detail-description').textContent=p.description;$('#detail-tags').innerHTML=p.tags.map(t=>`<span>${t}</span>`).join('');
  $('#purchase-model').textContent=`${p.id} · ${p.name}`;$('#product-link').href=p.url;
  mv.innerHTML='';mv.alt=`경동 ${p.name} ${p.id} 3D 모델`;
  mv.setAttribute('camera-orbit',p.orbit);mv.setAttribute('camera-target','auto auto auto');
  mv.setAttribute('environment-image',p.id==='RGI350-03TAAC'?'neutral':asset('studio-environment.hdr'));
  mv.removeAttribute('auto-rotate');spinning=false;updatePressed('rotate',false);
  mv.src=asset(`${p.id}.glb`);$('#point-caption').hidden=true;$('#dimension-lines').innerHTML='';
  $$('.toolbar [data-view]').forEach(b=>b.classList.remove('active'));
  renderList();renderDetails();
  const url=new URL(location.href);url.searchParams.set('product',p.id);try{history.replaceState(null,'',url);}catch{}
}
mv.addEventListener('load',()=>{
  loaded=true;$('#loading').classList.add('hide');modelSize=mv.getDimensions();modelCenter=mv.getBoundingBoxCenter();
  buildHotspots();if(tab==='info')renderDetails();
});
mv.addEventListener('error',()=>{$('#loading b').textContent='모델을 불러오지 못했습니다. 페이지를 새로고침해 주세요.';});
mv.addEventListener('camera-change',()=>{drawDimensions();if(tab==='info'&&$('#rotation-range')){const theta=Math.round(mv.getCameraOrbit().theta*180/Math.PI);$('#rotation-range').value=((theta%360)+360)%360;$('#rotation-value').textContent=`${((theta%360)+360)%360}°`;}});
function updatePressed(id,on){const b=$('#'+id);b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));}
function buildHotspots(){
  mv.querySelectorAll('button,[slot^="hotspot-"]').forEach(e=>e.remove());
  if(!loaded)return;
  if(showPoints&&!showDimensions)selected.points.forEach((point,i)=>{
    const b=document.createElement('button');b.className='hotspot';b.textContent=i+1;b.slot=`hotspot-point-${i}`;b.dataset.position=point[2].map((v,n)=>modelCenter[['x','y','z'][n]]+v*modelSize[['x','y','z'][n]]).join(' ');b.dataset.normal=point[2].map(v=>Math.sign(v)).join(' ');b.dataset.visibilityAttribute='visible';b.title=point[0];b.setAttribute('aria-label',point[0]);b.onclick=()=>focusPoint(i);mv.append(b);
  });
  if(showDimensions){
    const {x:w,y:h,z:d}=modelSize,c=modelCenter;
    const positions=[[c.x-w/2,c.y-h/2,c.z+d/2],[c.x+w/2,c.y-h/2,c.z+d/2],[c.x+w/2,c.y+h/2,c.z+d/2],[c.x+w/2,c.y-h/2,c.z-d/2]];
    positions.forEach((v,i)=>{const e=document.createElement('span');e.slot=`hotspot-dim-${i}`;e.className='dim-anchor';e.dataset.position=v.join(' ');e.dataset.normal='0 0 1';mv.append(e);});
  }
  drawDimensions();
}
function focusPoint(i){
  if(!loaded)return;
  if(showDimensions){showDimensions=false;updatePressed('dimensions',false);}
  if(!showPoints){showPoints=true;updatePressed('points',true);}
  buildHotspots();selectedPoint=i;
  $$('.hotspot').forEach((b,n)=>b.classList.toggle('selected',n===i));
  const point=selected.points[i];$('#point-caption').innerHTML=`<b>${i+1}. ${point[0]}</b><span>${point[1]}</span>`;$('#point-caption').hidden=false;
  mv.removeAttribute('auto-rotate');spinning=false;updatePressed('rotate',false);
  if(i===1&&selected.category==='hood')setView('bottom');
}
function drawDimensions(){
  cancelAnimationFrame(dimensionFrame);dimensionFrame=requestAnimationFrame(()=>{
    const svg=$('#dimension-lines');if(!showDimensions||!loaded){svg.innerHTML='';return;}
    const points=[0,1,2,3].map(i=>mv.queryHotspot(`hotspot-dim-${i}`)?.canvasPosition);
    if(points.some(p=>!p))return;
    const values=modelMeasurements();const unknown=selected.id==='RGI350-03TAAC';const pairs=[[0,1,unknown?'가로':values[0]+' mm'],[1,2,unknown?'높이':values[2]+' mm'],[1,3,unknown?'깊이':values[1]+' mm']];
    svg.innerHTML=pairs.map(([a,b,label])=>`<line x1="${points[a].x}" y1="${points[a].y}" x2="${points[b].x}" y2="${points[b].y}"/><text x="${(points[a].x+points[b].x)/2}" y="${(points[a].y+points[b].y)/2-10}" text-anchor="middle">${label}</text>`).join('');
  });
}
function modelMeasurements(){return modelSize?['x','z','y'].map(k=>Math.round(modelSize[k]*1000)):null;}
function setView(view){
  mv.removeAttribute('auto-rotate');spinning=false;updatePressed('rotate',false);
  const views={front:'0deg 90deg auto',side:'90deg 90deg auto',back:'180deg 90deg auto',bottom:'0deg 175deg auto'};
  mv.cameraOrbit=views[view]||selected.orbit;
  $$('.toolbar [data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
}
function renderDetails(){
  $$('.detail-tabs button').forEach(b=>{const on=b.dataset.tab===tab;b.classList.toggle('active',on);b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});
  const p=selected,content=$('#detail-content');
  if(tab==='image'){
    const snapshot=snapshots.get(p.id);
    content.innerHTML=`<h3 class="detail-gallery-title">${p.name} · 제품 이미지</h3>${snapshot?`<img class="image-preview" src="${snapshot}" alt="${p.id} 3D 렌더링 이미지">`:'<div class="summary-box"><p>모델이 준비되면 제품 이미지가 표시됩니다.</p></div>'}<p class="image-note">제공된 3D 모델을 렌더링한 이미지입니다.<br>현재 보고 있는 각도도 이미지로 저장할 수 있습니다.</p><button id="save-image" class="secondary-button">현재 3D 화면 이미지 저장</button>`;
    $('#save-image').onclick=saveImage;return;
  }
  if(tab==='spec'){
    const rows=[['모델명',p.id],...(p.specs||[['제품 유형',p.categoryName],['색상',p.color],['제품 치수','공식 사양 확인 필요'],['구성','제공된 3D 모델 기준']])];
    content.innerHTML=`<h3 class="section-label">제품 사양</h3><table class="spec-table"><tbody>${rows.map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table><p class="source-note">${p.source?`사양 출처: <a href="${p.source}" target="_blank" rel="noopener noreferrer">경동나비엔 공식 카탈로그</a><br>설치 조건과 세부 사양은 공식 자료를 확인하세요.`:'상세 사양은 공식 제품 정보에서 확인해 주세요. 제공된 3D 파일에는 제품 사양표가 포함되어 있지 않습니다.'}</p>`;return;
  }
  const measure=selected.id==='RGI350-03TAAC'?null:modelMeasurements();
  content.innerHTML=`<h3 class="section-label">색상 · 구성 선택</h3><p class="section-subtitle">${p.color}</p><div class="color-option"><i style="background:${p.swatch}"></i>${p.color}</div><div class="summary-box"><div class="eyebrow">${p.size?'제품 크기 mm':'3D 모델 크기 mm'}</div><h3>${p.size|| (measure?measure.join(' × '):loaded?'실제 치수 확인 필요':'모델 불러오는 중')}</h3><p>가로 × 깊이 × 높이 · ${p.size?'공식 카탈로그 기준':'원본 3D 모델 기준, 실제 제품 치수와 다를 수 있음'}</p><div class="simulation"><label for="rotation-range">360° 회전 시뮬레이션 <output id="rotation-value">${Math.round(parseFloat(p.orbit)+360)%360}°</output></label><input id="rotation-range" type="range" min="0" max="360" step="1" value="${Math.round(parseFloat(p.orbit)+360)%360}"><p>슬라이더로 제품을 원하는 각도에서 살펴보세요.</p></div></div><h3 class="section-label">주요 포인트</h3><div class="feature-list">${p.points.map(([title,desc],i)=>`<button class="feature-row" data-point="${i}"><span>${i+1}</span><div><b>${title}</b><p>${desc}</p></div></button>`).join('')}</div>`;
  $('#rotation-range').oninput=e=>{mv.removeAttribute('auto-rotate');spinning=false;updatePressed('rotate',false);const orbit=mv.getCameraOrbit();mv.cameraOrbit=`${e.target.value}deg ${orbit.phi*180/Math.PI}deg ${orbit.radius}m`;$('#rotation-value').textContent=e.target.value+'°';$$('.toolbar [data-view]').forEach(b=>b.classList.remove('active'));};
  $$('[data-point]').forEach(b=>b.onclick=()=>focusPoint(Number(b.dataset.point)));
}
async function saveImage(){
  if(!loaded){toast('모델이 로드된 후 다시 시도해 주세요.');return;}
  try{const blob=await mv.toBlob({mimeType:'image/png',idealAspect:true});const a=document.createElement('a');a.download=`${selected.id}_3D.png`;a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);toast('현재 각도의 제품 이미지를 저장했습니다.');}catch{toast('이미지를 저장하지 못했습니다. 다시 시도해 주세요.');}
}
$$('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;$$('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));renderList();});
$('#search').addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();renderList();});
$$('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;renderDetails();});
$('.detail-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const tabs=$$('[data-tab]');let i=tabs.findIndex(b=>b.dataset.tab===tab);i=e.key==='Home'?0:e.key==='End'?2:(i+(e.key==='ArrowRight'?1:2))%3;tab=tabs[i].dataset.tab;renderDetails();tabs[i].focus();});
$$('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));
$('#points').onclick=()=>{showPoints=!showPoints;updatePressed('points',showPoints);if(showPoints){showDimensions=false;updatePressed('dimensions',false);}$('#point-caption').hidden=true;buildHotspots();};
$('#dimensions').onclick=()=>{showDimensions=!showDimensions;updatePressed('dimensions',showDimensions);if(showDimensions){$('#point-caption').hidden=true;toast('원본 3D 모델 기준의 치수입니다.');}buildHotspots();};
$('#rotate').onclick=()=>{spinning=!spinning;mv.toggleAttribute('auto-rotate',spinning);mv.setAttribute('auto-rotate-delay','0');mv.setAttribute('rotation-per-second','16deg');updatePressed('rotate',spinning);};
$('#reset').onclick=()=>{showDimensions=false;showPoints=true;updatePressed('dimensions',false);updatePressed('points',true);$('#point-caption').hidden=true;mv.cameraTarget='auto auto auto';mv.resetTurntableRotation();setView(null);buildHotspots();};
$('#fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('#viewer-wrap').requestFullscreen();}catch{toast('이 브라우저에서는 전체 화면을 지원하지 않습니다.');}};
$('#help').onclick=()=>$('#help-dialog').showModal();$$('.dialog-close').forEach(b=>b.onclick=()=>$('#help-dialog').close());
$('#help-dialog').addEventListener('click',e=>{if(e.target===$('#help-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}});
$('.brand').onclick=e=>{e.preventDefault();filter='all';query='';$('#search').value='';$$('[data-filter]').forEach(b=>b.classList.toggle('active',b.dataset.filter==='all'));selectProduct(PRODUCTS[0].id,true);};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)&&!$('#help-dialog').open){e.preventDefault();$('#search').focus();}if(e.key==='Escape')$('#point-caption').hidden=true;});
window.addEventListener('resize',drawDimensions);
if(matchMedia('(pointer:coarse)').matches)$('#viewer-hint').textContent='한 손가락으로 회전 · 두 손가락으로 확대해 보세요.';
const requested=new URLSearchParams(location.search).get('product');
customElements.whenDefined('model-viewer').then(()=>selectProduct(PRODUCTS.some(p=>p.id===requested)?requested:PRODUCTS[0].id,true));
