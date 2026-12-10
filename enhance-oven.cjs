// Build lightweight, photo-referenced cavity details into the GLB itself.
// The original source stays untouched; the existing door hinge is preserved.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const source=fs.readFileSync(path.join(__dirname,'source-assets/EOF-1413NT.glb'));
const jsonLength=source.readUInt32LE(12),gltf=JSON.parse(source.subarray(20,20+jsonLength));
const binary=source.subarray(28+jsonLength,28+jsonLength+source.readUInt32LE(20+jsonLength));
const chunks=[binary];let byteLength=binary.length;
function view(buffer,target){const padding=(4-byteLength%4)%4;if(padding){chunks.push(Buffer.alloc(padding));byteLength+=padding;}const index=gltf.bufferViews.length;gltf.bufferViews.push({buffer:0,byteOffset:byteLength,byteLength:buffer.length,...(target?{target}:{})});chunks.push(buffer);byteLength+=buffer.length;return index;}
function accessor(values,width,type='FLOAT',bounds=false){
  const array=type==='FLOAT'?new Float32Array(values):new Uint32Array(values),a={bufferView:view(Buffer.from(array.buffer),type==='FLOAT'?34962:34963),componentType:type==='FLOAT'?5126:5125,count:values.length/width,type:width===1?'SCALAR':`VEC${width}`};
  if(bounds){a.min=Array(width).fill(Infinity);a.max=Array(width).fill(-Infinity);for(let i=0;i<values.length;i++) {const c=i%width;a.min[c]=Math.min(a.min[c],values[i]);a.max[c]=Math.max(a.max[c],values[i]);}}
  return gltf.accessors.push(a)-1;
}
function crc32(buffer){let c=0xffffffff;for(const b of buffer){c^=b;for(let i=0;i<8;i++)c=c&1?(c>>>1)^0xedb88320:c>>>1;}return (c^0xffffffff)>>>0;}
function png(w,h,pixel){
  const raw=Buffer.alloc((w*4+1)*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=pixel(x,y);for(let k=0;k<4;k++)raw[y*(w*4+1)+1+x*4+k]=c[k]??255;}
  const chunk=(type,data)=>{const name=Buffer.from(type),length=Buffer.alloc(4),crc=Buffer.alloc(4);length.writeUInt32BE(data.length);crc.writeUInt32BE(crc32(Buffer.concat([name,data])));return Buffer.concat([length,name,data,crc]);};
  const header=Buffer.alloc(13);header.writeUInt32BE(w);header.writeUInt32BE(h,4);header[8]=8;header[9]=6;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);
}
let randomSeed=1413;function random(){randomSeed=(Math.imul(1664525,randomSeed)+1013904223)>>>0;return randomSeed/4294967296;}
gltf.images??=[];gltf.textures??=[];gltf.samplers??=[];
const sampler=gltf.samplers.push({magFilter:9729,minFilter:9987,wrapS:10497,wrapT:10497})-1;
function texture(name,data){const image=gltf.images.push({name,bufferView:view(data),mimeType:'image/png'})-1;return gltf.textures.push({sampler,source:image})-1;}
const streaks=Array.from({length:512},()=>random());
const grain=texture('Fine horizontal stainless brushing',png(512,512,(x,y)=>{const v=Math.round(245+(streaks[y]-.5)*12+(random()-.5)*3);return [v,v,v,255];}));
const roughness=texture('Satin brushed steel roughness',png(512,512,(x,y)=>[255,Math.round(120+streaks[y]*28),255,255]));
const glassDots=texture('Inner door ceramic microdot glazing',png(512,512,(x,y)=>{const dx=(x%8)-4,dy=(y%8)-4,v=dx*dx+dy*dy<3?47:16;return [v,Math.round(v*1.04),Math.round(v*1.03),255];}));
function material(name,color,metallic,rough,extra={}){return gltf.materials.push({name,doubleSided:true,pbrMetallicRoughness:{baseColorFactor:[...color,1],metallicFactor:metallic,roughnessFactor:rough},...extra})-1;}
const steel=material('Brushed stainless cooking cavity',[.52,.535,.52],.96,.38);
gltf.materials[steel].pbrMetallicRoughness.baseColorTexture={index:grain};
gltf.materials[steel].pbrMetallicRoughness.metallicRoughnessTexture={index:roughness};
const polished=material('Rolled polished stainless edges',[.66,.675,.67],.98,.15);
const pressed=material('Pressed steel fan surround',[.49,.51,.50],.97,.21);
const sideSteel=material('Reflective stainless side panels',[.56,.58,.58],.99,.15);
const floorSteel=material('Polished stainless cavity floor',[.60,.62,.615],.99,.12);
for(const i of [sideSteel,floorSteel])gltf.materials[i].pbrMetallicRoughness.baseColorTexture={index:grain};
const sideCover=material('Right side rectangular cover',[.35,.365,.345],.06,.76);
const dark=material('Recesses of punched ventilation holes',[.006,.0055,.0045],.05,.78);
const holeRim=material('Chamfered punched steel rims',[.40,.365,.29],.85,.3);
const blackSeal=material('Inner graphite door seal',[.014,.015,.013],0,.66);
const innerGlass=material('Inner door reflective ceramic glazing',[1,1,1],.22,.18,{extensions:{KHR_materials_clearcoat:{clearcoatFactor:.8,clearcoatRoughnessFactor:.12}}});
gltf.materials[innerGlass].pbrMetallicRoughness.baseColorTexture={index:glassDots};
const clearGlass=material('Turntable edge highlights',[.57,.61,.53],.12,.13,{alphaMode:'BLEND'});gltf.materials[clearGlass].pbrMetallicRoughness.baseColorFactor[3]=.44;
// Keep the existing exterior, with a brighter porcelain finish and satin handle.
for(const i of [3,5,10,11]){const m=gltf.materials[i].pbrMetallicRoughness;m.baseColorFactor=i===3?[.87,.88,.89,1]:i===5?[.84,.855,.87,1]:[.79,.805,.825,1];m.metallicFactor=.045;m.roughnessFactor=.27;}
gltf.materials[9].pbrMetallicRoughness.roughnessFactor=.23;
gltf.materials[13].pbrMetallicRoughness={baseColorFactor:[.45,.49,.45,.12],metallicFactor:0,roughnessFactor:.06};
gltf.materials[13].alphaMode='BLEND';
gltf.materials[13].doubleSided=false;
gltf.materials[13].extensions={KHR_materials_clearcoat:{clearcoatFactor:.25,clearcoatRoughnessFactor:.08}};
gltf.extensionsUsed=gltf.extensionsUsed.filter(extension=>extension!=='KHR_materials_transmission');
// Hide coarse inserts replaced by the detailed shell below.
for(const i of [0,1,2,3,4,5,20,58,60,61])delete gltf.nodes[i].mesh;
const groups=new Map();
function geometry(mat,door=false){const key=`${door}:${mat}`;if(!groups.has(key))groups.set(key,{mat,door,p:[],n:[],uv:[],c:[],i:[]});return groups.get(key);}
function vertex(g,p,n,uv=[0,0],ao=1){const index=g.p.length/3;g.p.push(...p);g.n.push(...n);g.uv.push(...uv);g.c.push(ao,ao,ao);return index;}
function tri(g,a,b,c){g.i.push(a,b,c);}
const add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,s)=>a.map(v=>v*s),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function grid(origin,u,v,mat,door=false,shade=true,nu=24,nv=16){
  const g=geometry(mat,door),normal=cross(u,v),length=Math.hypot(...normal),n=normal.map(v=>v/length),base=g.p.length/3;
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const x=i/nu,y=j/nv,edge=Math.min(x,1-x,y,1-y),ao=shade?.61+.39*Math.min(1,edge*10):1;vertex(g,add(origin,add(mul(u,x),mul(v,y))),n,[x*2,y],ao);}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=base+j*(nu+1)+i,b=a+1,c=a+nu+1;tri(g,a,b,c);tri(g,b,c+1,c);}
}
function quad(points,mat,door=false){const g=geometry(mat,door),n=cross(add(points[1],mul(points[0],-1)),add(points[2],mul(points[0],-1))),l=Math.hypot(...n),base=g.p.length/3;for(let i=0;i<4;i++)vertex(g,points[i],n.map(v=>v/l),[[0,0],[1,0],[1,1],[0,1]][i]);tri(g,base,base+1,base+2);tri(g,base,base+2,base+3);}
function frame(x0,x1,y0,y1,ix0,ix1,iy0,iy1,z,mat,door=false){
  quad([[x0,y0,z],[x1,y0,z],[ix1,iy0,z],[ix0,iy0,z]],mat,door);
  quad([[x1,y0,z],[x1,y1,z],[ix1,iy1,z],[ix1,iy0,z]],mat,door);
  quad([[x1,y1,z],[x0,y1,z],[ix0,iy1,z],[ix1,iy1,z]],mat,door);
  quad([[x0,y1,z],[x0,y0,z],[ix0,iy0,z],[ix0,iy1,z]],mat,door);
}
function tube(points,radius,mat,door=false,sides=8){
  const g=geometry(mat,door),base=g.p.length/3;
  for(let j=0;j<points.length;j++){const prev=points[Math.max(0,j-1)],next=points[Math.min(points.length-1,j+1)],d=add(next,mul(prev,-1)),len=Math.hypot(...d),t=d.map(v=>v/len),axis=Math.abs(t[1])<.95?[0,1,0]:[1,0,0],a=cross(t,axis),alen=Math.hypot(...a),u=a.map(v=>v/alen),v=cross(t,u);
    for(let k=0;k<=sides;k++){const angle=k/sides*Math.PI*2,n=add(mul(u,Math.cos(angle)),mul(v,Math.sin(angle)));vertex(g,add(points[j],mul(n,radius)),n,[j/(points.length-1),k/sides]);}}
  for(let j=0;j<points.length-1;j++)for(let k=0;k<sides;k++){const a=base+j*(sides+1)+k,b=a+sides+1;tri(g,a,b,a+1);tri(g,a+1,b,b+1);}
}
function roundedRect(x0,x1,y0,y1,r,z){const pts=[];for(const [cx,cy,start] of [[x1-r,y1-r,0],[x0+r,y1-r,90],[x0+r,y0+r,180],[x1-r,y0+r,270]])for(let i=0;i<=8;i++){const a=(start+i*90/8)*Math.PI/180;pts.push([cx+r*Math.cos(a),cy+r*Math.sin(a),z]);}pts.push(pts[0]);return pts;}
function surfaceNormals(g,startVertex,startIndex){
  // Smooth the real stamped surface, including its sloping recess edges.
  for(let i=startVertex*3;i<g.n.length;i++)g.n[i]=0;
  for(let i=startIndex;i<g.i.length;i+=3){const ids=g.i.slice(i,i+3),p=ids.map(id=>g.p.slice(id*3,id*3+3)),n=cross(add(p[1],mul(p[0],-1)),add(p[2],mul(p[0],-1)));for(const id of ids)for(let k=0;k<3;k++)g.n[id*3+k]+=n[k];}
  for(let i=startVertex*3;i<g.n.length;i+=3){const length=Math.hypot(g.n[i],g.n[i+1],g.n[i+2])||1;for(let k=0;k<3;k++)g.n[i+k]/=length;}
}
function stampedPanel(profiles,mat,map,normalSign=1){
  const g=geometry(mat),base=g.p.length/3,indexStart=g.i.length;
  // Profiles describe nested rounded rectangles: [u0,u1,v0,v1,r,depth,AO].
  const loops=profiles.map(p=>roundedRect(...p.slice(0,6)).slice(0,-1)),count=loops[0].length;
  for(let j=0;j<loops.length;j++)for(const p of loops[j])vertex(g,map(p),[0,0,0],[(p[0]+.25)*3,(p[1]+.25)*3],profiles[j][6]??1);
  for(let j=0;j<loops.length-1;j++)for(let i=0;i<count;i++){const a=base+j*count+i,b=base+j*count+(i+1)%count,c=a+count,d=b+count;normalSign>0?(tri(g,a,b,c),tri(g,b,d,c)):(tri(g,a,c,b),tri(g,b,c,d));}
  const last=profiles.at(-1),center=vertex(g,map([(last[0]+last[1])/2,(last[2]+last[3])/2,last[5]]),[0,0,0],[.5,.5],last[6]??1),inner=base+(loops.length-1)*count;
  for(let i=0;i<count;i++)normalSign>0?tri(g,center,inner+i,inner+(i+1)%count):tri(g,center,inner+(i+1)%count,inner+i);
  surfaceNormals(g,base,indexStart);
}
function sideLoop(y0,y1,z0,z1,r,x){return roundedRect(z0,z1,y0,y1,r,x).map(p=>[p[2],p[1],p[0]]);}
function pressedWave(y,z0,z1,x,amplitude){
  const g=geometry(sideSteel),base=g.p.length/3,indexStart=g.i.length,across=8,along=48,width=.0034;
  for(let j=0;j<=along;j++){const t=j/along,z=z0+(z1-z0)*t,center=y+.0035*Math.sin(t*Math.PI*1.6),fade=Math.sin(t*Math.PI)**.5;
    for(let i=0;i<=across;i++){const s=(i/across-.5)*2,bulge=(.5+.5*Math.cos(s*Math.PI))*amplitude*fade;vertex(g,[x-bulge,center+s*width,z],[0,0,0],[t*2,i/across],.96);}}
  for(let j=0;j<along;j++)for(let i=0;i<across;i++){const a=base+j*(across+1)+i,b=a+across+1;tri(g,a,b,a+1);tri(g,a+1,b,b+1);}
  surfaceNormals(g,base,indexStart);
}
function revolve(center,profile,mat,axis='z',door=false,segments=128){
  const g=geometry(mat,door),base=g.p.length/3;
  for(let j=0;j<profile.length;j++){const [radius,depth]=profile[j],before=profile[Math.max(0,j-1)],after=profile[Math.min(profile.length-1,j+1)],dr=after[0]-before[0],dz=after[1]-before[1],len=Math.hypot(dr,dz)||1;
    for(let i=0;i<=segments;i++){const a=i/segments*Math.PI*2,c=Math.cos(a),s=Math.sin(a),p=axis==='z'?[center[0]+radius*c,center[1]+radius*s,depth]:[center[0]+radius*c,depth,center[2]+radius*s],n=axis==='z'?[-dz/len*c,-dz/len*s,dr/len]:[-dz/len*c,dr/len,-dz/len*s];vertex(g,p,n,[i/segments,j/(profile.length-1)]);}}
  for(let j=0;j<profile.length-1;j++)for(let i=0;i<segments;i++){const a=base+j*(segments+1)+i,b=a+segments+1;tri(g,a,b,a+1);tri(g,a+1,b,b+1);}
}
function hole(x,y,z,r=.00165,door=false,normal=1,axis='z'){
  // All punched details are merged by material, rather than individual objects.
  const rim=geometry(holeRim,door),fill=geometry(dark,door),ri=r*.76,segments=10,base=rim.p.length/3;
  const map=p=>axis==='x'?[p[2],p[1],p[0]]:p;
  for(let i=0;i<=segments;i++){const a=i/segments*Math.PI*2,c=Math.cos(a),s=Math.sin(a);vertex(rim,map([x+c*r,y+s*r,z]),map([c*.55,s*.55,normal*.835]));vertex(rim,map([x+c*ri,y+s*ri,z-normal*.00045]),map([c*.55,s*.55,normal*.835]));}
  for(let i=0;i<segments;i++){const a=base+i*2;tri(rim,a,a+1,a+2);tri(rim,a+2,a+1,a+3);}
  const center=vertex(fill,map([x,y,z-normal*.00046]),map([0,0,normal]));for(let i=0;i<=segments;i++){const a=i/segments*Math.PI*2;vertex(fill,map([x+Math.cos(a)*ri,y+Math.sin(a)*ri,z-normal*.00046]),map([0,0,normal]));if(i)tri(fill,center,center+i,center+i+1);}
}
// A five-sided cavity with corner shading, fine brushing and pressed seams.
const left=-.2234,right=.1294,bottom=.052,top=.284,back=-.1672,front=.207;
grid([left,bottom,back],[right-left,0,0],[0,top-bottom,0],steel);
grid([left,top,back],[right-left,0,0],[0,0,front-back],sideSteel);
// The left wall has one genuinely recessed rectangular pressing, not rails.
stampedPanel([
  [back,front,bottom,top,.003,left,.84],
  [-.146,.177,.078,.267,.014,left,.96],
  [-.143,.174,.081,.264,.013,left+.0005,.98],
  [-.137,.168,.087,.258,.012,left-.0047,.86],
  [-.134,.165,.090,.255,.011,left-.005,.96]
],sideSteel,p=>[p[2],p[1],p[0]],-1);
// The right wall has a separate pressed panel, cover, punched grille and waves.
stampedPanel([
  [back,front,bottom,top,.003,right,.84],
  [-.151,.187,.066,.276,.012,right,.96],
  [-.147,.183,.070,.272,.011,right+.0025,.94],
  [-.144,.180,.073,.269,.010,right+.0028,.97]
],sideSteel,p=>[p[2],p[1],p[0]],1);
tube(sideLoop(.072,.270,-.145,.181,.010,right+.0017),.00085,polished);
// Thin rectangular cover on the rear half of the right side wall.
stampedPanel([
  [-.092,.020,.119,.241,.005,right+.0013,.82],
  [-.089,.017,.122,.238,.004,right-.0002,1],
  [-.086,.014,.125,.235,.003,right-.0005,1]
],sideCover,p=>[p[2],p[1],p[0]],1);
tube(sideLoop(.121,.239,-.090,.018,.004,right-.0008),.00055,pressed);
// Fixing slots above and below the cover.
for(const y of [.114,.246])for(const z of [-.078,.004])hole(z,y,right+.0002,.0015,false,-1,'x');
// Dense perforated stainless area toward the upper front of the right wall.
quad([[right+.0016,.218,.079],[right+.0016,.218,.171],[right+.0016,.275,.171],[right+.0016,.275,.079]],polished);
tube(sideLoop(.218,.275,.079,.171,.003,right+.001),.00065,pressed);
for(let row=0;row<18;row++)for(let col=0;col<28;col++){
  const z=.084+col*.0029+(row%2)*.00145,y=.221+row*.0029;
  hole(z,y,right+.0007,.00095,false,-1,'x');
}
for(let row=0;row<5;row++)pressedWave(.077+row*.0106,-.105,.174,right+.00265,.0034);
// Stainless floor pressed as a shallow pan, with a rolled edge around the plate.
stampedPanel([
  [left,right,back,front,.004,bottom,.82],
  [left+.006,right-.006,back+.007,front-.007,.014,bottom+.0007,.99],
  [left+.012,right-.012,back+.013,front-.013,.020,bottom-.0015,.90],
  [left+.018,right-.018,back+.019,front-.019,.023,bottom-.0018,.98]
],floorSteel,p=>[p[0],p[2],p[1]],-1);
tube(roundedRect(left+.009,right-.009,back+.010,front-.010,.017,bottom+.0003).map(p=>[p[0],p[2],p[1]]),.0010,polished);
// Rounded pressed seam around the rear and the rolled front aperture.
tube(roundedRect(left+.004,right-.004,bottom+.004,top-.004,.013,back+.0018),.00135,pressed);
frame(-.249,.154,.040,.301,left-.001,right+.001,bottom-.001,top+.001,.210,polished);
tube(roundedRect(left-.002,right+.002,bottom-.002,top+.002,.006,.211),.0022,polished);
tube(roundedRect(-.25,.154,.041,.300,.005,.211),.001,pressed);
// Rear fan: a shallow pressed circle and a hexagonal field of individual holes.
revolve([-.046,.168,0],[[0,-.1581],[.054,-.1581],[.058,-.1585],[.063,-.1634],[.068,-.164],[.073,-.1627],[.077,-.1627],[.080,-.1668]],steel);
revolve([-.046,.168,0],[[.075,-.1622],[.0765,-.1617],[.078,-.1623]],polished);
for(let row=-11;row<=11;row++)for(let col=-12;col<=12;col++){
  const y=row*.0043,x=(col+(Math.abs(row)%2)*.5)*.00485;
  if(Math.abs(y)<=.049&&Math.abs(x)+Math.abs(y)*.51<.056)hole(-.046+x,.168+y,-.1573,.00164);
}
function cluster(cx,cy,cols,rows,pitch=.005){for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)hole(cx+(x-(cols-1)/2+(y%2)*.35)*pitch,cy+(y-(rows-1)/2)*pitch,back+.0011,.00158);}
cluster(-.143,.263,15,3);cluster(.047,.263,14,3);
cluster(-.145,.078,15,3);cluster(.044,.078,15,3);
for(const x of [-.176,.080])for(const y of [.129,.172,.213])cluster(x,y,4,4,.0048);
// Rolled front corners and the stainless sill.
for(const x of [left+.0015,right-.0015]){
  tube([[x,bottom+.006,front],[x,top-.006,front]],.0015,polished);
}
grid([left,bottom-.001,.207],[right-left,0,0],[0,0,.009],polished,false,false,1,1);
for(let i=0;i<5;i++){const x=left+.039+i*.065;tube([[x,top-.001,-.135],[x,top-.001,.14]],.0014,pressed);}
// Pressed turntable well, clear glass rim and concentric moulded circles.
revolve([-.05,0,.025],[[0,.0499],[.138,.0499],[.145,.0503],[.150,.0514],[.154,.0523],[.160,.0523],[.165,.0515]],floorSteel,'y');
revolve([-.05,0,.025],[[.146,.0602],[.149,.062],[.150,.0615],[.1505,.0594],[.149,.057]],clearGlass,'y');
for(const r of [.116,.132,.139])revolve([-.05,0,.025],[[r-.0006,.0608],[r,.0612],[r+.0006,.0608]],clearGlass,'y');
revolve([-.05,0,.025],[[0,.0528],[.012,.0528],[.014,.054],[.014,.055]],pressed,'y',false,48);
// Door interior, attached to the original hinge so all new details move with it.
frame(-.252,.153,.047,.301,-.207,.110,.079,.274,.209,steel,true);
tube(roundedRect(-.249,.150,.050,.298,.008,.2085),.0018,polished,true);
tube(roundedRect(-.208,.111,.078,.275,.009,.208),.0023,blackSeal,true);
quad([[-.206,.080,.2094],[.109,.080,.2094],[.109,.273,.2094],[-.206,.273,.2094]],innerGlass,true);
tube(roundedRect(-.204,.107,.082,.271,.009,.2085),.00075,polished,true);
for(let row=0;row<2;row++)for(let i=0;i<58;i++)hole(-.191+i*.0051,.058+row*.006,.208,.0016,true,-1);
// Visible door interlocks beside the opening, matching the supplied front photo.
revolve([.147,.285,0],[[0,.217],[.005,.217],[.0063,.214],[.0063,.211]],blackSeal,'z',false,32);
revolve([.147,.285,0],[[0,.2173],[.002,.2173]],polished,'z',false,24);
frame(.141,.154,.245,.269,.144,.151,.249,.265,.215,blackSeal);
quad([[.144,.249,.214],[.151,.249,.214],[.151,.265,.214],[.144,.265,.214]],polished);
for(const x of [left-.009,right+.009]){
  tube([[x,.048,.196],[x,.051,.206],[x,.059,.214]],.0028,polished);
  tube([[x,.051,.206],[x,.07,.210]],.0026,polished,true);
}
for(const door of [false,true]){
  const primitives=[];for(const g of groups.values())if(g.door===door){
    primitives.push({attributes:{POSITION:accessor(g.p,3,'FLOAT',true),NORMAL:accessor(g.n,3),TEXCOORD_0:accessor(g.uv,2),COLOR_0:accessor(g.c,3)},indices:accessor(g.i,1,'UNSIGNED_INT'),material:g.mat});
  }
  const mesh=gltf.meshes.push({name:door?'Detailed pull-down door inner assembly':'Detailed pressed stainless cavity',primitives})-1;
  const node=gltf.nodes.push({name:door?'Photo referenced door inner details':'Photo referenced stainless cavity details',mesh,...(door?{translation:[.048,-.044,-.22]}:{})})-1;
  gltf.nodes[door?37:78].children.push(node);
}
gltf.buffers[0].byteLength=byteLength;
gltf.asset.extras={...gltf.asset.extras,navienCavityDetails:'2026-12-09: reflective stainless shell and floor, recessed left rectangle, right cover and dense grille with pressed lower waves, detailed fan and pull-down door'};
const jsonBuffer=Buffer.from(JSON.stringify(gltf)),jsonPadding=Buffer.alloc((4-jsonBuffer.length%4)%4,32),binPadding=Buffer.alloc((4-byteLength%4)%4);
const outJson=Buffer.concat([jsonBuffer,jsonPadding]),outBin=Buffer.concat([...chunks,binPadding]),header=Buffer.alloc(12),jh=Buffer.alloc(8),bh=Buffer.alloc(8);
header.write('glTF');header.writeUInt32LE(2,4);header.writeUInt32LE(28+outJson.length+outBin.length,8);jh.writeUInt32LE(outJson.length);jh.write('JSON',4);bh.writeUInt32LE(outBin.length);bh.write('BIN\0',4);
const output=path.join(__dirname,'dist/assets/EOF-1413NT.glb');fs.writeFileSync(output,Buffer.concat([header,jh,outJson,bh,outBin]));
console.log(`Detailed oven GLB: ${(fs.statSync(output).size/1024/1024).toFixed(2)} MB; ${groups.size} batched detail primitives; original hinge retained.`);
