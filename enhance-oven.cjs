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
// Normals as 16-bit and corner shading as 8-bit values look the same at a fraction of the size.
function packed(values,Type,componentType,scale,stride){
  const count=values.length/3,buffer=Buffer.alloc(count*stride),array=new Type(buffer.buffer,buffer.byteOffset,buffer.length/Type.BYTES_PER_ELEMENT),step=stride/Type.BYTES_PER_ELEMENT;
  for(let i=0;i<count;i++)for(let k=0;k<3;k++)array[i*step+k]=Math.round(values[i*3+k]*scale);
  const bufferView=view(buffer,34962);gltf.bufferViews[bufferView].byteStride=stride;
  return gltf.accessors.push({bufferView,componentType,normalized:true,count,type:'VEC3'})-1;
}
function indexAccessor(values){
  if(values.reduce((m,v)=>Math.max(m,v),0)>=65535)return accessor(values,1,'UNSIGNED_INT');
  const array=new Uint16Array(values);return gltf.accessors.push({bufferView:view(Buffer.from(array.buffer),34963),componentType:5123,count:values.length,type:'SCALAR'})-1;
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
const leftSteel=material('Left wall drawn stainless steel',[.60,.62,.61],.99,.17);
const rightSteel=material('Right wall pressed stainless steel',[.52,.54,.54],.98,.22);
const floorSteel=material('Polished stainless cavity floor',[.60,.62,.615],.99,.12);
for(const i of [sideSteel,leftSteel,rightSteel,floorSteel])gltf.materials[i].pbrMetallicRoughness.baseColorTexture={index:grain};
const micaGrain=texture('Right cover fine mineral grain',png(128,128,(x,y)=>{const v=Math.round(235+(random()-.5)*12-y/127*5);return[v,v,v,255];}));
const sideCover=material('Right side rectangular cover',[.19,.20,.19],.03,.76);
gltf.materials[sideCover].pbrMetallicRoughness.baseColorTexture={index:micaGrain};
const coverBracket=material('Right cover pressed stainless mounting plate',[.52,.54,.54],.98,.22);
const grilleSteel=material('Right wall perforated stainless lamp guard',[.52,.54,.54],.98,.22);
const frontVentSteel=material('Right wall front perforated stainless strip',[.52,.54,.54],.98,.22);
for(const i of [grilleSteel,frontVentSteel])gltf.materials[i].pbrMetallicRoughness.baseColorTexture={index:grain};
const guardReturnSteel=material('Right guard folded stainless returns',[.20,.22,.22],.96,.42);
const guardBoreSteel=material('Right guard satin punched bores',[.20,.22,.22],.96,.42);
const guardBack=material('Right guard opaque lamp housing back',[.012,.014,.014],0,.92);
const lampMask=texture('Oven cavity lamp soft diffuser',png(128,128,(x,y)=>{
  const u=x/127,v=y/127,falloff=Math.exp(-((u-1.02)**2/.03+(v-.82)**2/.028));
  const value=Math.round(255*(.36+.64*falloff));return [value,value,value,255];
}));
const lampDiffuser=material('Oven cavity lamp diffuser',[.055,.055,.05],0,.75,{emissiveFactor:[0,0,0],emissiveTexture:{index:lampMask}});
// The front strip is one dark slot. Lamp light only spills into its top and fades out smoothly below.
const spillMask=texture('Oven front strip lamp spill fade',png(4,256,(x,y)=>{
  const t=Math.max(0,Math.min(1,(y/255-.30)/.50)),value=Math.round(255*.62*t*t*(3-2*t));return [value,value,value,255];
}));
const stripSpill=material('Oven front strip lamp spill',[.012,.014,.014],0,.92,{emissiveFactor:[0,0,0],emissiveTexture:{index:spillMask}});
const dark=material('Recesses of punched ventilation holes',[.006,.0055,.0045],.05,.78);
const holeRim=material('Chamfered punched steel rims',[.40,.365,.29],.85,.3);
const rearBore=material('Recessed stainless ventilation bores',[.22,.235,.23],.88,.32);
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
function stampedPanel(profiles,mat,map,normalSign=1,fillCenter=true,edgeSteps=1){
  const g=geometry(mat),base=g.p.length/3,indexStart=g.i.length;
  // Profiles describe nested rounded rectangles: [u0,u1,v0,v1,r,depth,AO].
  const loops=profiles.map(p=>{
    const ring=roundedRect(...p.slice(0,6)).slice(0,-1),out=[];
    for(let i=0;i<ring.length;i++){
      const a=ring[i],b=ring[(i+1)%ring.length],steps=i%9===8?edgeSteps:1;
      for(let j=0;j<steps;j++)out.push(a.map((v,k)=>v+(b[k]-v)*j/steps));
    }return out;
  }),count=loops[0].length;
  for(let j=0;j<loops.length;j++)for(const p of loops[j])vertex(g,map(p),[0,0,0],[(p[0]+.25)*3,(p[1]+.25)*3],profiles[j][6]??1);
  for(let j=0;j<loops.length-1;j++)for(let i=0;i<count;i++){const a=base+j*count+i,b=base+j*count+(i+1)%count,c=a+count,d=b+count;normalSign>0?(tri(g,a,b,c),tri(g,b,d,c)):(tri(g,a,c,b),tri(g,b,c,d));}
  if(fillCenter){
    const last=profiles.at(-1),cu=(last[0]+last[1])/2,cv=(last[2]+last[3])/2,center=vertex(g,map([cu,cv,last[5]]),[0,0,0],[(cu+.25)*3,(cv+.25)*3],last[6]??1),inner=base+(loops.length-1)*count;
    for(let i=0;i<count;i++)normalSign>0?tri(g,center,inner+i,inner+(i+1)%count):tri(g,center,inner+(i+1)%count,inner+i);
  }
  surfaceNormals(g,base,indexStart);
}
function sideLoop(y0,y1,z0,z1,r,x){return roundedRect(z0,z1,y0,y1,r,x).map(p=>[p[2],p[1],p[0]]);}
// Photo layout aligned to the wall axes and the straight front vent strip.
// Four straight runs, with circular fillets ONLY at the three marked corners.
// The first run stops at the marked point, short of the rear sheet fold.
const rightRecess={open:true,depth:.0008,shoulder:.0018,startFade:.003,startSpread:2,points:[[-.07437,.10475],[.10227,.10475],[.10227,.16745],[.14661,.16745],[.14661,.08792]],radii:[.006,.004,.005]};
function buildRightRecess(){
  const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
  const path=[rightRecess.points[0]],segments=[],arcs=[];let cursor=path[0];
  for(let k=1;k<rightRecess.points.length-1;k++){
    const p=rightRecess.points[k],prev=rightRecess.points[k-1],next=rightRecess.points[k+1];
    const li=Math.hypot(p[0]-prev[0],p[1]-prev[1]),lo=Math.hypot(next[0]-p[0],next[1]-p[1]);
    const u=p.map((v,i)=>(v-prev[i])/li),v=next.map((v,i)=>(v-p[i])/lo);
    const sweep=Math.atan2(u[0]*v[1]-u[1]*v[0],u[0]*v[0]+u[1]*v[1]),sign=Math.sign(sweep),radius=rightRecess.radii[k-1],trim=radius*Math.tan(Math.abs(sweep)/2);
    const entry=p.map((v,i)=>v-u[i]*trim),exit=p.map((w,i)=>w+v[i]*trim),center=[entry[0]-u[1]*sign*radius,entry[1]+u[0]*sign*radius];
    const startAngle=Math.atan2(entry[1]-center[1],entry[0]-center[0]);
    segments.push({start:cursor,end:entry});path.push(entry);
    arcs.push({center,radius,startAngle,sweep,start:entry,end:exit});
    for(let j=1;j<=32;j++){const a=startAngle+sweep*j/32;path.push([center[0]+radius*Math.cos(a),center[1]+radius*Math.sin(a)]);}
    cursor=exit;
  }
  segments.push({start:cursor,end:rightRecess.points.at(-1)});path.push(rightRecess.points.at(-1));
  Object.assign(rightRecess,{path,segments,arcs});
  const lines=segments.map(({start,end},i)=>{
    const dz=end[0]-start[0],dy=end[1]-start[1],length=Math.hypot(dz,dy),u=[dz/length,dy/length];
    return{start,end:i===segments.length-1?end.map((v,k)=>v+u[k]*.10):end,u};
  });
  return(z,y)=>{
    const startPoint=rightRecess.points[0];
    if(z<=startPoint[0])return 0;
    let distance=Infinity,side=0;
    const keep=(pz,py,nz,ny)=>{const d=Math.hypot(z-pz,y-py);if(d<distance){distance=d;side=(z-pz)*nz+(y-py)*ny;}};
    for(const {start:a,end:b,u}of lines){
      const dz=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((z-a[0])*dz+(y-a[1])*dy)/(dz*dz+dy*dy)));
      keep(a[0]+t*dz,a[1]+t*dy,u[1],-u[0]);
    }
    for(const arc of arcs){
      const {center:c,radius:r,startAngle:a,sweep:s}=arc,sign=Math.sign(s),angle=Math.atan2(y-c[1],z-c[0]),delta=Math.atan2(Math.sin(angle-a),Math.cos(angle-a))*sign;
      let t=delta>=0&&delta<=Math.abs(s)?delta/Math.abs(s):Math.hypot(z-arc.start[0],y-arc.start[1])<Math.hypot(z-arc.end[0],y-arc.end[1])?0:1;
      const theta=a+s*t,cs=Math.cos(theta),sn=Math.sin(theta);keep(c[0]+r*cs,c[1]+r*sn,cs*sign,sn*sign);
    }
    // End the line here, without a bevel or depressed face running back to the
    // rear fold. The broad face terminates gradually beneath the short tip.
    const startBlend=ease((z-startPoint[0])/(rightRecess.startFade+rightRecess.startSpread*Math.max(0,startPoint[1]-y)));
    return side>0?rightRecess.depth*ease(distance/rightRecess.shoulder)*startBlend:0;
  };
}
const rightStampDepth=buildRightRecess();
function pressedRightWall(){
  // Constant-depth planar floor and straight pressed edges. Only the three
  // explicit circular fillets bend in the wall plane; no endpoint/far-side bulges.
  const g=geometry(rightSteel),base=g.p.length/3,indexStart=g.i.length,z0=back,z1=front,y0=bottom,y1=top;
  const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
  // One shared grid keeps the sheet free of cracks and slivers. Its steps are fine only across the
  // bends (outer shoulder, pressed line and its corners) and wide over the flat steel between them.
  const steps=(a,b,fineBands)=>{
    const marks=[...new Set([a,b,...fineBands.flat().filter(v=>v>a&&v<b)])].sort((m,n)=>m-n),out=[a];
    for(let k=0;k<marks.length-1;k++){
      const p=marks[k],q=marks[k+1],mid=(p+q)/2,count=Math.ceil((q-p)/(fineBands.some(([m,n])=>mid>m&&mid<n)?.00062:.004)-1e-9);
      for(let i=1;i<=count;i++)out.push(p+(q-p)*i/count);
    }return out;
  };
  const [[startZ,lowerY],[riseZ],[,upperLineY],[dropZ]]=rightRecess.points;
  const zs=steps(z0,z1,[[-.1515,-.132],[startZ-.002,startZ+.012],[riseZ-.0075,riseZ+.0055],[dropZ-.0065,dropZ+.003],[.168,.1875]]);
  const ys=steps(y0,y1,[[.0655,.085],[lowerY-.003,lowerY+.0075],[upperLineY-.0065,upperLineY+.003],[.257,.2765]]);
  const nz=zs.length-1,ny=ys.length-1;
  for(let j=0;j<=ny;j++)for(let i=0;i<=nz;i++){
    const z=zs[i],y=ys[j];
    const edge=Math.min(z-z0,z1-z,y-y0,y1-y);
    // One continuous sheet includes both the outer drawn shoulder and the
    // inner wall. There is no separate mesh border at y=.073 to gap or flicker.
    const qz=Math.abs(z-.018)-.152,qy=Math.abs(y-.171)-.088;
    const distance=Math.hypot(Math.max(qz,0),Math.max(qy,0))+Math.min(Math.max(qz,qy),0)-.010;
    const press=1-ease(Math.max(distance,0)/.007),depth=rightStampDepth(z,y),t=depth/rightRecess.depth;
    vertex(g,[right+(.0028+depth)*press,y,z],[-1,0,0],[(z+.25)*3,(y+.25)*3],(.70+.27*ease(edge/.018))*(1-.035*t));
  }
  for(let j=0;j<ny;j++)for(let i=0;i<nz;i++){
    // The surrounding wall was cut on rectangular bounds; fill the same bounds
    // so its corners do not leave white, bracket-shaped gaps through the steel.
    const a=base+j*(nz+1)+i,b=a+nz+1;tri(g,a,a+1,b);tri(g,a+1,b+1,b);
  }
  surfaceNormals(g,base,indexStart);
}
// Cut a real opening through the pressed wall, interpolating normals, UVs and corner shading.
// The material behind the perforations can then be seen through, instead of covered by a solid wall.
function cutSideOpening(g,startIndex,z0,z1,y0,y1){
  const indices=g.i.splice(startIndex),read=i=>({p:g.p.slice(i*3,i*3+3),n:g.n.slice(i*3,i*3+3),uv:g.uv.slice(i*2,i*2+2),ao:g.c[i*3]});
  const mix=(a,b,t)=>({p:a.p.map((v,k)=>v+(b.p[k]-v)*t),n:a.n.map((v,k)=>v+(b.n[k]-v)*t),uv:a.uv.map((v,k)=>v+(b.uv[k]-v)*t),ao:a.ao+(b.ao-a.ao)*t});
  const clip=(poly,axis,sign,limit,inside)=>{
    const out=[];for(let i=0;i<poly.length;i++){
      const a=poly[i],b=poly[(i+1)%poly.length],da=(a.p[axis]-limit)*sign,db=(b.p[axis]-limit)*sign;
      const ia=inside?da>=0:da<=0,ib=inside?db>=0:db<=0;
      if(ia)out.push(a);if(ia!==ib)out.push(mix(a,b,da/(da-db)));
    }return out;
  };
  const emit=poly=>{if(poly.length<3)return;const ids=poly.map(v=>vertex(g,v.p,v.n,v.uv,v.ao));for(let i=1;i<ids.length-1;i++)tri(g,ids[0],ids[i],ids[i+1]);};
  for(let i=0;i<indices.length;i+=3){
    const ids=indices.slice(i,i+3);let remaining=ids.map(read);
    if(remaining.every(v=>v.p[2]<z0)||remaining.every(v=>v.p[2]>z1)||remaining.every(v=>v.p[1]<y0)||remaining.every(v=>v.p[1]>y1)){g.i.push(...ids);continue;}
    if(remaining.every(v=>v.p[2]>=z0&&v.p[2]<=z1&&v.p[1]>=y0&&v.p[1]<=y1))continue;
    for(const [axis,sign,limit]of [[2,1,z0],[2,-1,z1],[1,1,y0],[1,-1,y1]]){
      emit(clip(remaining,axis,sign,limit,false));remaining=clip(remaining,axis,sign,limit,true);if(!remaining.length)break;
    }
  }
}
// Punch the lamp guard and the front vent strip into the wall itself, as two separate patterns.
// Both are staggered: every second row moves by half a pitch. The strip alternates 3 and 2 holes,
// starts one row above the guard and runs down to the bottom. The steel between them stays solid.
function perforatedCavityGuard(layout){
  const {x,backX,z0,pitchZ,pitchY,topRow,guardRows,guardColumns,stripRows,gap,radius:r}=layout,half=pitchZ/2;
  const guard={z0,z1:z0+(guardColumns+.5)*pitchZ,y0:topRow-(guardRows+.5)*pitchY,y1:topRow-.5*pitchY};
  const strip={z0:guard.z1+gap,z1:guard.z1+gap+3*pitchZ,y0:topRow-(stripRows-.5)*pitchY,y1:topRow+.5*pitchY};
  const holes=[];
  for(let row=1;row<=guardRows;row++)for(let col=0;col<guardColumns;col++)holes.push({part:'guard',z:z0+(col+.5+(row%2)*.5)*pitchZ,y:topRow-row*pitchY});
  for(let row=0;row<stripRows;row++)for(let col=0;col<3-row%2;col++)holes.push({part:'strip',z:strip.z0+(col+.5+(row%2)*.5)*pitchZ,y:topRow-row*pitchY});
  Object.assign(layout,{guard,strip,holes});
  const faces={guard:geometry(grilleSteel),strip:geometry(frontVentSteel)},rim=geometry(guardBoreSteel),thickness=.0006,segments=16;
  const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
  const put=(g,y,z)=>vertex(g,[x,y,z],[-1,0,0],[(z+.25)*3,(y+.25)*3],.70+.27*ease(Math.min(z-back,front-z,y-bottom,top-y)/.018));
  const fill=(g,za,zb,y)=>{const a=put(g,y-pitchY/2,za),b=put(g,y-pitchY/2,zb),c=put(g,y+pitchY/2,zb),d=put(g,y+pitchY/2,za);tri(g,a,b,c);tri(g,a,c,d);};
  for(const {part,z,y}of holes){
    const face=faces[part],base=face.p.length/3,edge=rim.p.length/3;
    for(let i=0;i<=segments;i++){
      const a=i/segments*Math.PI*2,c=Math.cos(a),s=Math.sin(a),m=Math.max(Math.abs(c),Math.abs(s)),uv=[(z+c*r+.25)*3,(y+s*r+.25)*3];
      put(face,y+s/m*pitchY/2,z+c/m*half);put(face,y+s*r,z+c*r);
      vertex(rim,[x,y+s*r,z+c*r],[0,-s,-c],uv);vertex(rim,[x+thickness,y+s*r,z+c*r],[0,-s,-c],uv);
      if(i){const f=base+(i-1)*2,e=edge+(i-1)*2;tri(face,f,f+2,f+1);tri(face,f+2,f+3,f+1);tri(rim,e,e+1,e+2);tri(rim,e+2,e+1,e+3);}
    }
  }
  // Solid half cells at the ends of the shifted rows.
  for(let row=1;row<=guardRows;row++){const y=topRow-row*pitchY;row%2?fill(faces.guard,guard.z0,guard.z0+half,y):fill(faces.guard,guard.z1-half,guard.z1,y);}
  for(let row=1;row<stripRows;row+=2){const y=topRow-row*pitchY;fill(faces.strip,strip.z0,strip.z0+half,y);fill(faces.strip,strip.z1-half,strip.z1,y);}
  // Each pattern has its own closed housing behind the wall, a little larger than the holes so that
  // the edge rows do not look into its sides.
  for(const [part,mat]of [[guard,lampDiffuser],[strip,stripSpill]]){
    const m=.0024,a=part.z0-m,b=part.z1+m,c=part.y0-m,d=part.y1+m,outline=[[a,c],[b,c],[b,d],[a,d]];
    part.housing={z0:a,z1:b,y0:c,y1:d};
    outline.forEach((p,i)=>{const q=outline[(i+1)%4];quad([[x,p[1],p[0]],[x,q[1],q[0]],[backX,q[1],q[0]],[backX,p[1],p[0]]],guardReturnSteel);});
    quad(outline.map(p=>[backX,p[1],p[0]]),guardBack);
    quad(outline.map(p=>[backX-.0002,p[1],p[0]]),mat);
  }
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
function cutSheetHole(g,x,y,r,segments,axisU=0,axisV=1){
  // Subtract the aperture from both the fan face and the rear sheet. Reuse all
  // triangles outside its bounds so hundreds of holes remain inexpensive to build.
  const indices=g.i;g.i=[];
  const polygon=Array.from({length:segments},(_,i)=>[x+r*Math.cos(i/segments*Math.PI*2),y+r*Math.sin(i/segments*Math.PI*2)]);
  const edges=polygon.map((a,i)=>{const b=polygon[(i+1)%segments],nx=a[1]-b[1],ny=b[0]-a[0];return[nx,ny,nx*a[0]+ny*a[1]];});
  const read=i=>({p:g.p.slice(i*3,i*3+3),n:g.n.slice(i*3,i*3+3),uv:g.uv.slice(i*2,i*2+2),ao:g.c[i*3]});
  const mix=(a,b,t)=>({p:a.p.map((v,k)=>v+(b.p[k]-v)*t),n:a.n.map((v,k)=>v+(b.n[k]-v)*t),uv:a.uv.map((v,k)=>v+(b.uv[k]-v)*t),ao:a.ao+(b.ao-a.ao)*t});
  const clip=(poly,[nx,ny,k],inside)=>{
    const out=[];
    for(let i=0;i<poly.length;i++){
      const a=poly[i],b=poly[(i+1)%poly.length],da=nx*a.p[axisU]+ny*a.p[axisV]-k,db=nx*b.p[axisU]+ny*b.p[axisV]-k;
      const ia=inside?da>=0:da<=0,ib=inside?db>=0:db<=0;
      if(ia)out.push(a);if(ia!==ib)out.push(mix(a,b,da/(da-db)));
    }return out;
  };
  const emit=poly=>{
    if(poly.length<3)return;
    const ids=poly.map(v=>vertex(g,v.p,v.n,v.uv,v.ao));
    for(let i=1;i<ids.length-1;i++){
      const a=poly[0].p,b=poly[i].p,c=poly[i+1].p;
      if(Math.abs((b[axisU]-a[axisU])*(c[axisV]-a[axisV])-(b[axisV]-a[axisV])*(c[axisU]-a[axisU]))>1e-15)tri(g,ids[0],ids[i],ids[i+1]);
    }
  };
  for(let i=0;i<indices.length;i+=3){
    const ids=indices.slice(i,i+3),xs=ids.map(id=>g.p[id*3+axisU]),ys=ids.map(id=>g.p[id*3+axisV]);
    if(Math.max(...xs)<x-r||Math.min(...xs)>x+r||Math.max(...ys)<y-r||Math.min(...ys)>y+r){g.i.push(...ids);continue;}
    let remaining=ids.map(read);
    for(const edge of edges){emit(clip(remaining,edge,false));remaining=clip(remaining,edge,true);if(remaining.length<3)break;}
  }
}
function rearHole(x,y,z,r=.00195){
  const segments=16,ri=r*.93,bevel=geometry(polished),bore=geometry(rearBore),bs=bevel.p.length/3,hs=bore.p.length/3;
  cutSheetHole(geometry(steel),x,y,r,segments);
  for(let i=0;i<=segments;i++){
    const a=i/segments*Math.PI*2,c=Math.cos(a),s=Math.sin(a),uv=[(x+c*r+.25)*3,(y+s*r+.25)*3];
    vertex(bevel,[x+c*r,y+s*r,z],[0,0,1],uv);
    vertex(bevel,[x+c*ri,y+s*ri,z-.00018],[-c*.4,-s*.4,.9165],uv);
    vertex(bore,[x+c*ri,y+s*ri,z-.00018],[-c,-s,0],uv);
    vertex(bore,[x+c*ri,y+s*ri,z-.0010],[-c,-s,0],uv);
    if(i){const b=bs+(i-1)*2,h=hs+(i-1)*2;tri(bevel,b,b+1,b+2);tri(bevel,b+2,b+1,b+3);tri(bore,h,h+1,h+2);tri(bore,h+2,h+1,h+3);}
  }
}
function fanFace(cx,cy,r,z){
  // Short grid triangles avoid long radial slivers when the apertures are cut.
  const segments=128,steps=40,planes=Array.from({length:segments},(_,i)=>{
    const a=i/segments*Math.PI*2,b=(i+1)/segments*Math.PI*2;
    const x1=cx+r*Math.cos(a),y1=cy+r*Math.sin(a),x2=cx+r*Math.cos(b),y2=cy+r*Math.sin(b),nx=y1-y2,ny=x2-x1;
    return[nx,ny,nx*x1+ny*y1];
  });
  const g=geometry(steel);
  for(let j=0;j<steps;j++)for(let i=0;i<steps;i++){
    const x=cx-r+i*2*r/steps,y=cy-r+j*2*r/steps,s=2*r/steps;
    if(Math.hypot(Math.max(x-cx,0,cx-x-s),Math.max(y-cy,0,cy-y-s))>r)continue;
    let poly=[[x,y],[x+s,y],[x+s,y+s],[x,y+s]];
    if(!poly.every(p=>Math.hypot(p[0]-cx,p[1]-cy)<r))for(const [nx,ny,k]of planes){
      const out=[];
      for(let v=0;v<poly.length;v++){
        const a=poly[v],b=poly[(v+1)%poly.length],da=nx*a[0]+ny*a[1]-k,db=nx*b[0]+ny*b[1]-k;
        if(da>=0)out.push(a);if((da>=0)!==(db>=0)){const t=da/(da-db);out.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]);}
      }
      poly=out;if(poly.length<3)break;
    }
    const ids=poly.map(p=>vertex(g,[p[0],p[1],z],[0,0,1],[(p[0]+.25)*3,(p[1]+.25)*3]));
    for(let v=1;v<ids.length-1;v++)tri(g,ids[0],ids[v],ids[v+1]);
  }
}
function leftFlatFace(profile){
  const [z0,z1,y0,y1,r,x]=profile,g=geometry(leftSteel),outline=roundedRect(z0,z1,y0,y1,r,x).slice(0,-1);
  const edges=outline.map((a,i)=>{const b=outline[(i+1)%outline.length],nx=a[1]-b[1],ny=b[0]-a[0];return[nx,ny,nx*a[0]+ny*a[1]];});
  const nz=Math.ceil((z1-z0)/.0045),ny=Math.ceil((y1-y0)/.0045);
  for(let j=0;j<ny;j++)for(let i=0;i<nz;i++){
    const az=z0+(z1-z0)*i/nz,bz=z0+(z1-z0)*(i+1)/nz,ay=y0+(y1-y0)*j/ny,by=y0+(y1-y0)*(j+1)/ny;
    let poly=[[az,ay],[bz,ay],[bz,by],[az,by]];
    for(const [nx,ny,k]of edges){
      const out=[];
      for(let v=0;v<poly.length;v++){
        const a=poly[v],b=poly[(v+1)%poly.length],da=nx*a[0]+ny*a[1]-k,db=nx*b[0]+ny*b[1]-k;
        if(da>=0)out.push(a);if((da>=0)!==(db>=0)){const t=da/(da-db);out.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]);}
      }
      poly=out;if(poly.length<3)break;
    }
    const ids=poly.map(p=>vertex(g,[x,p[1],p[0]],[1,0,0],[(p[0]+.25)*3,(p[1]+.25)*3]));
    for(let v=1;v<ids.length-1;v++)tri(g,ids[0],ids[v+1],ids[v]);
  }
}
function sideSurfaceSampler(g){
  const cells=new Map(),key=(z,y)=>`${Math.floor(z/.01)}:${Math.floor(y/.01)}`;
  for(let i=0;i<g.i.length;i+=3){
    const ids=g.i.slice(i,i+3),zs=ids.map(id=>g.p[id*3+2]),ys=ids.map(id=>g.p[id*3+1]);
    for(let z=Math.floor(Math.min(...zs)/.01);z<=Math.floor(Math.max(...zs)/.01);z++)for(let y=Math.floor(Math.min(...ys)/.01);y<=Math.floor(Math.max(...ys)/.01);y++){
      const k=`${z}:${y}`;if(!cells.has(k))cells.set(k,[]);cells.get(k).push(ids);
    }
  }
  return(z,y)=>{
    // Border coordinates may round to either side of a spatial-bin boundary.
    const keys=new Set();for(const dz of [0,-1e-9,1e-9])for(const dy of [0,-1e-9,1e-9])keys.add(key(z+dz,y+dy));
    for(const cell of keys)for(const ids of cells.get(cell)||[]){
      const p=ids.map(id=>g.p.slice(id*3,id*3+3)),[a,b,c]=p,area=(b[2]-a[2])*(c[1]-a[1])-(b[1]-a[1])*(c[2]-a[2]);
      if(Math.abs(area)<1e-15)continue;
      const u=((b[2]-z)*(c[1]-y)-(b[1]-y)*(c[2]-z))/area,v=((c[2]-z)*(a[1]-y)-(c[1]-y)*(a[2]-z))/area,w=1-u-v;
      if(Math.min(u,v,w)<-1e-7)continue;
      const weights=[u,v,w],n=[0,1,2].map(k=>ids.reduce((sum,id,j)=>sum+g.n[id*3+k]*weights[j],0)),length=Math.hypot(...n)||1;
      return{x:p.reduce((sum,p,j)=>sum+p[0]*weights[j],0),n:n.map(v=>v/length)};
    }
    throw new Error(`Side wall sample lies outside the sheet: ${z}, ${y}`);
  };
}
function leftSurfaceSampler(){return sideSurfaceSampler(geometry(leftSteel));}
function leftHole(z,y,sample,r=.00145){
  const segments=16,ri=r*.91,bevel=geometry(polished),bore=geometry(rearBore),bs=bevel.p.length/3,hs=bore.p.length/3;
  const points=Array.from({length:segments+1},(_,i)=>{
    const a=i/segments*Math.PI*2,c=Math.cos(a),s=Math.sin(a),oz=z+c*r,oy=y+s*r,iz=z+c*ri,iy=y+s*ri;
    return{c,s,oz,oy,iz,iy,outer:sample(oz,oy),inner:sample(iz,iy)};
  });
  cutSheetHole(geometry(leftSteel),z,y,r,segments,2,1);
  for(let i=0;i<points.length;i++){
    const {c,s,oz,oy,iz,iy,outer,inner}=points[i],uv=[(oz+.25)*3,(oy+.25)*3];
    vertex(bevel,[outer.x,oy,oz],outer.n,uv);vertex(bevel,[inner.x-.00012,iy,iz],[.9165,-s*.4,-c*.4],uv);
    vertex(bore,[inner.x-.00012,iy,iz],[0,-s,-c],uv);vertex(bore,[inner.x-.0010,iy,iz],[0,-s,-c],uv);
    if(i){const b=bs+(i-1)*2,h=hs+(i-1)*2;tri(bevel,b,b+2,b+1);tri(bevel,b+2,b+3,b+1);tri(bore,h,h+2,h+1);tri(bore,h+2,h+3,h+1);}
  }
}
// A five-sided cavity with corner shading, fine brushing and pressed seams.
const left=-.2234,right=.1294,bottom=.052,top=.284,back=-.1672,front=.207;
grid([left,bottom,back],[right-left,0,0],[0,top-bottom,0],steel,false,true,72,48);
grid([left,top,back],[right-left,0,0],[0,0,front-back],sideSteel);
// Keep the outer vent strip coplanar with the wall. The drawn shoulder starts
// below the entire strip, then drops into the deeper, flat inner panel.
const leftProfiles=[
  [back,front,bottom,top,.004,left,.88],
  [-.160,.192,.056,.263,.012,left,.99],
  [-.157,.189,.059,.260,.014,left,.99],
  [-.153,.185,.063,.256,.017,left-.0005,.98],
  [-.128,.171,.073,.245,.015,left-.0095,.96],
  [-.118,.166,.077,.241,.013,left-.0117,.99],
  [-.112,.164,.079,.239,.011,left-.0120,1]
];
stampedPanel(leftProfiles,leftSteel,p=>[p[2],p[1],p[0]],-1,false,48);
leftFlatFace(leftProfiles.at(-1));
const leftPatterns=[
  {name:'outer upper band',z:-.039,y:.2744,columns:30,rows:6,pitchZ:.0081,pitchY:.0030},
  {name:'recessed upper band',z:-.006,y:.2250,columns:25,rows:6,pitchZ:.0081,pitchY:.0032}
];
const sampleLeft=leftSurfaceSampler();
for(const band of leftPatterns)for(let row=0;row<band.rows;row++)for(let col=0;col<band.columns;col++)
  leftHole(band.z+(col-(band.columns-1)/2+(row%2)*.5)*band.pitchZ,band.y+((band.rows-1)/2-row)*band.pitchY,sampleLeft);
quad([[left-.016,bottom,back],[left-.016,top,back],[left-.016,top,front],[left-.016,bottom,front]],dark);
// The right wall has a recessed cover, punched grille and a broad lower pocket.
const contourStart=geometry(rightSteel).i.length;pressedRightWall();
// Counted on the close-up photo: 22 staggered rows of 15 holes, and one strip of 51 rows (3 and 2 holes).
const rightGuard={x:right+.0028,backX:right+.0062,z0:.0756,pitchZ:.00515,pitchY:.00375,topRow:.2649,guardRows:22,guardColumns:15,stripRows:51,gap:.00515,radius:.00165};
perforatedCavityGuard(rightGuard);
for(const part of [rightGuard.guard,rightGuard.strip])cutSideOpening(geometry(rightSteel),contourStart,part.z0,part.z1,part.y0,part.y1);
// The cover sits inside a larger stamped pocket; exposed steel remains on all four sides.
cutSideOpening(geometry(rightSteel),contourStart,-.059,.071,.119,.267);
// The pressed wall already forms its outer seam; omit the overlaid tubular border.
// A genuinely recessed pocket, rather than a plate laid over the entire indentation.
stampedPanel([
  [-.059,.071,.119,.267,.0045,right+.0028,.98],
  [-.058,.070,.120,.266,.0040,right+.0029,.99],
  [-.055,.067,.123,.263,.0035,right+.0045,.97],
  [-.054,.066,.124,.262,.0030,right+.0048,.99]
],coverBracket,p=>[p[2],p[1],p[0]],1);
// The wall is cut on a square outline; fill the corners outside the pocket's rounded edge.
roundedRect(-.059,.071,.119,.267,.0045,0).slice(0,36).forEach((p,i,ring)=>{
  if(i%9===8)return;
  const corner=[[.071,.267],[-.059,.267],[-.059,.119],[.071,.119]][Math.floor(i/9)],g=geometry(rightSteel);
  tri(g,...[corner,p,ring[i+1]].map(([z,y])=>vertex(g,[right+.0028,y,z],[-1,0,0],[(z+.25)*3,(y+.25)*3],.97)));
});
// The dark dots above and below the cover in the photo are the rear vents mirrored in the steel, not holes.
stampedPanel([
  [-.051,.063,.130,.238,.0035,right+.0042,.96],
  [-.050,.062,.131,.237,.0025,right+.0037,.99],
  [-.049,.061,.132,.236,.0020,right+.0035,1]
],sideCover,p=>[p[2],p[1],p[0]],1);
for(const y of [.129,.239])for(const z of [-.044,.056]){
  quad([[right+.0033,y-.001,z-.003],[right+.0033,y+.001,z-.003],[right+.0033,y+.001,z+.003],[right+.0033,y-.001,z+.003]],coverBracket);
}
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
// The photo has 17 staggered rows in the fan, with wider pitch than the old dots.
const fanZ=back+.0012;
revolve([-.046,.168,0],[[.060,fanZ],[.071,fanZ],[.074,back+.0013],[.076,back+.0019],[.0775,back+.0022],[.0788,back+.0017],[.080,back+.0003],[.081,back]],steel);
fanFace(-.046,.168,.060,fanZ);
revolve([-.046,.168,0],[[.0778,back+.0020],[.0783,back+.0023],[.0788,back+.0019]],polished);
const rearPatterns=[
  {name:'fan',x:-.046,y:.168,z:fanZ,rows:[9,10,11,12,13,14,15,14,15,14,15,14,13,12,11,10,9]},
  {name:'upper left',x:-.133,y:.2595,z:back,rows:[15,16,15]},
  {name:'upper right',x:.020,y:.2595,z:back,rows:[9,10,9]},
  {name:'lower left',x:-.1315,y:.0765,z:back,rows:[15,16,15]},
  {name:'lower right',x:.0375,y:.0765,z:back,rows:[14,15,14]},
  {name:'left side',x:-.175,y:.1945,z:back,rows:[2,3,4,3,4,3,4]},
  {name:'right upper',x:.075,y:.2025,z:back,rows:[2,3,4,3,4]},
  {name:'right middle',x:.075,y:.1685,z:back,rows:[3,4,3]},
  {name:'right lower',x:.075,y:.1345,z:back,rows:[4,3,4,3,2]}
];
for(const pattern of rearPatterns)for(let row=0;row<pattern.rows.length;row++)for(let col=0;col<pattern.rows[row];col++)
  rearHole(pattern.x+(col-(pattern.rows[row]-1)/2)*.0069,pattern.y+((pattern.rows.length-1)/2-row)*.0058,pattern.z);
// A recessed chamber, visible through the open bores rather than painted discs.
grid([left,bottom,back-.006],[right-left,0,0],[0,top-bottom,0],dark,false,false,1,1);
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
// The lower door panel is plain steel: the real product has no vents there.
// Visible door interlocks beside the opening, matching the supplied front photo.
revolve([.147,.285,0],[[0,.217],[.005,.217],[.0063,.214],[.0063,.211]],blackSeal,'z',false,32);
revolve([.147,.285,0],[[0,.2173],[.002,.2173]],polished,'z',false,24);
frame(.141,.154,.245,.269,.144,.151,.249,.265,.215,blackSeal);
quad([[.144,.249,.214],[.151,.249,.214],[.151,.265,.214],[.144,.265,.214]],polished);
for(const x of [left-.009,right+.009]){
  tube([[x,.048,.196],[x,.051,.206],[x,.059,.214]],.0028,polished);
  tube([[x,.051,.206],[x,.07,.210]],.0026,polished,true);
}
function compactGeometry(g,keepUV){
  const packed={...g,p:[],n:[],uv:[],c:[],i:[]},oldToNew=new Map(),vertices=new Map();
  for(const old of g.i){
    if(!oldToNew.has(old)){
      const p=g.p.slice(old*3,old*3+3),n=g.n.slice(old*3,old*3+3),uv=keepUV?g.uv.slice(old*2,old*2+2):[],c=g.c.slice(old*3,old*3+3);
      const key=[...p.map(v=>Math.round(v*1e8)),...n.map(v=>Math.round(v*1e6)),...uv.map(v=>Math.round(v*1e6)),...c.map(v=>Math.round(v*1e6))].join(',');
      if(!vertices.has(key)){vertices.set(key,packed.p.length/3);packed.p.push(...p);packed.n.push(...n);packed.uv.push(...uv);packed.c.push(...c);}
      oldToNew.set(old,vertices.get(key));
    }
    packed.i.push(oldToNew.get(old));
  }
  return packed;
}
for(const door of [false,true]){
  const primitives=[];for(const group of groups.values())if(group.door===door){
    // Texture coordinates only where the material has a texture; shading only where it varies.
    const finish=gltf.materials[group.mat],textured=/Texture"/.test(JSON.stringify(finish)),g=compactGeometry(group,textured);
    const attributes={POSITION:accessor(g.p,3,'FLOAT',true),NORMAL:packed(g.n,Int16Array,5122,32767,8)};
    if(textured)attributes.TEXCOORD_0=accessor(g.uv,2);
    if(g.c.some(v=>v!==1))attributes.COLOR_0=packed(g.c,Uint8Array,5121,255,4);
    primitives.push({attributes,indices:indexAccessor(g.i),material:g.mat});
  }
  const mesh=gltf.meshes.push({name:door?'Detailed pull-down door inner assembly':'Detailed pressed stainless cavity',primitives})-1;
  const node=gltf.nodes.push({name:door?'Photo referenced door inner details':'Photo referenced stainless cavity details',mesh,...(door?{translation:[.048,-.044,-.22]}:{})})-1;
  gltf.nodes[door?37:78].children.push(node);
}
// The lamp points into the cavity from the inner upper-right guard, not into the room.
// Store it off so loading a model never flashes before the power control is ready.
gltf.extensionsUsed=[...new Set([...gltf.extensionsUsed,'KHR_lights_punctual','KHR_mesh_quantization'])];
gltf.extensionsRequired=[...new Set([...(gltf.extensionsRequired||[]),'KHR_mesh_quantization'])];
gltf.extensions??={};gltf.extensions.KHR_lights_punctual??={lights:[]};
const light=gltf.extensions.KHR_lights_punctual.lights.push({name:'Oven cavity lamp',type:'spot',color:[1,.96,.90],intensity:0,range:.65,spot:{innerConeAngle:.48,outerConeAngle:.95}})-1;
const direction=[-.88,-.32,-.35],dl=Math.hypot(...direction),[dx,dy,dz]=direction.map(v=>v/dl),q=[dy,-dx,0,1-dz],ql=Math.hypot(...q);
const lampNode=gltf.nodes.push({name:'Oven cavity lamp source',translation:[right-.008,.250,.160],rotation:q.map(v=>v/ql),extensions:{KHR_lights_punctual:{light}},extras:{navienOvenCavityLight:true,poweredIntensity:1.15,glowPosition:[right+.0018,.250,.160],guardBounds:{z0:rightGuard.guard.z0,z1:rightGuard.strip.z1,y0:rightGuard.guard.y0,y1:rightGuard.strip.y1}}})-1;
gltf.nodes[78].children.push(lampNode);
gltf.buffers[0].byteLength=byteLength;
gltf.asset.extras={...gltf.asset.extras,navienCavityDetails:'2026-12-15: deep left cavity wall with flat upper vent strip, rear ventilation apertures, broad lower-right drawn recess and power-controlled cavity spotlight; retained pull-down hinge',navienRearPerforations:{pitch:[.0069,.0058],groups:rearPatterns},navienRightRecess:rightRecess,navienRightGuard:rightGuard,navienLeftWall:{profiles:leftProfiles,vents:leftPatterns,holeRadius:.00145}};
const jsonBuffer=Buffer.from(JSON.stringify(gltf)),jsonPadding=Buffer.alloc((4-jsonBuffer.length%4)%4,32),binPadding=Buffer.alloc((4-byteLength%4)%4);
const outJson=Buffer.concat([jsonBuffer,jsonPadding]),outBin=Buffer.concat([...chunks,binPadding]),header=Buffer.alloc(12),jh=Buffer.alloc(8),bh=Buffer.alloc(8);
header.write('glTF');header.writeUInt32LE(2,4);header.writeUInt32LE(28+outJson.length+outBin.length,8);jh.writeUInt32LE(outJson.length);jh.write('JSON',4);bh.writeUInt32LE(outBin.length);bh.write('BIN\0',4);
const output=path.join(__dirname,'dist/assets/EOF-1413NT.glb');fs.writeFileSync(output,Buffer.concat([header,jh,outJson,bh,outBin]));
console.log(`Detailed oven GLB: ${(fs.statSync(output).size/1024/1024).toFixed(2)} MB; ${groups.size} batched detail primitives; original hinge retained.`);
