const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../경동_3D_제품스튜디오.html'),'utf8');
const scripts=[...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
const embedded=scripts.find(([,attributes,code])=>!attributes.includes('module')&&code.startsWith('window.__ASSETS='));
assert.ok(embedded,'Standalone must include its model and environment assets');
const revisions=vm.runInNewContext('('+/assetRevisions=(\{[^}]*\})/.exec(fs.readFileSync(path.join(__dirname,'dist/app.js'),'utf8'))[1]+')');
const context={window:{}};vm.runInNewContext(embedded[2],context);
for(const [name,url] of Object.entries(context.window.__ASSETS)){
  const buffer=Buffer.from(url.slice(url.indexOf(',')+1).split('#')[0],'base64');
  assert.deepEqual(buffer,fs.readFileSync(path.join(__dirname,'dist/assets',name)),`${name} must preserve its source bytes`);
  if(name.endsWith('.hdr')){
    assert.ok(/\.hdr$/.test(url),'Embedded HDR must keep the URL suffix that selects the HDR decoder');
    assert.ok(buffer.subarray(0,10).toString().startsWith('#?RADIANCE'),'Lighting data must be a Radiance HDR image');
  }else if(name.endsWith('.glb')){
    assert.equal(buffer.subarray(0,4).toString(),'glTF');
    assert.equal(buffer.readUInt32LE(8),buffer.length,'Embedded GLB length must match its header');
    const revision=revisions[name];
    if(revision)assert.equal(revision,crypto.createHash('sha256').update(buffer).digest('hex').slice(0,12),'assetRevisions in dist/app.js must match '+name+', or browsers keep the old one');
    if(name==='RGI350-03TAAC.glb')assert.ok(buffer.length<3*1024*1024,'Keep the RGI front texture compressed as WebP');
    if(name==='EOF-1413NT.glb'){
      const model=JSON.parse(buffer.subarray(20,20+buffer.readUInt32LE(12)).toString());
      const lamp=model.nodes.find(node=>node.extras?.navienOvenCavityLight);
      assert.ok(lamp,'Oven must include the upper-right cavity lamp');
      const definition=model.extensions.KHR_lights_punctual.lights[lamp.extensions.KHR_lights_punctual.light];
      assert.equal(definition.type,'spot','Cavity lighting must be directed into the oven');
      assert.equal(definition.intensity,0,'Cavity light must load off until the power button enables it');
      assert.ok(model.materials.some(material=>material.name==='Right wall perforated stainless lamp guard'),'Oven must preserve the detailed right lamp guard');
      assert.ok(buffer.length<9*1024*1024,'Keep the oven model light: flat steel must not be split into fine triangles');
      const binaryStart=28+buffer.readUInt32LE(12);
      const readAccessor=(id,width)=>{
        const accessor=model.accessors[id],view=model.bufferViews[accessor.bufferView],offset=binaryStart+(view.byteOffset||0)+(accessor.byteOffset||0);
        const [size,read]={5126:[4,'readFloatLE'],5125:[4,'readUInt32LE'],5123:[2,'readUInt16LE']}[accessor.componentType],stride=view.byteStride||width*size;
        return Array.from({length:accessor.count},(_,i)=>Array.from({length:width},(_,j)=>buffer[read](offset+i*stride+j*size)));
      };
      const boundsFor=name=>{
        const material=model.materials.findIndex(item=>item.name===name);
        const primitive=model.meshes.flatMap(mesh=>mesh.primitives).find(item=>item.material===material);
        assert.ok(primitive,`${name} must have geometry`);
        return model.accessors[primitive.attributes.POSITION];
      };
      const cover=boundsFor('Right side rectangular cover'),pocket=boundsFor('Right cover pressed stainless mounting plate');
      assert.ok((cover.max[1]-cover.min[1])/(pocket.max[1]-pocket.min[1])<.75,'Cover must leave exposed steel above and below');
      const coverWidthRatio=(cover.max[2]-cover.min[2])/(pocket.max[2]-pocket.min[2]);
      assert.ok(coverWidthRatio>.85&&coverWidthRatio<.92,'Cover side margins must stay narrow, as in the photo');
      assert.ok(pocket.max[0]-pocket.min[0]<.0025,'Cover pocket must have a thin pressed edge rather than a deep black frame');
      assert.ok(cover.min[0]>pocket.min[0]&&cover.max[0]<pocket.max[0],'Cover must sit inside the recess, above its floor');
      const rightWall=boundsFor('Right wall pressed stainless steel');
      assert.ok(rightWall.max[0]-rightWall.min[0]<.008,'Right wall pressings must retain a modest drawn depth');
      const recess=model.asset.extras.navienRightRecess;
      assert.ok(recess?.depth>=.0006&&recess.depth<=.001&&recess.shoulder<=.002,'Broad lower pocket must have a fine pressed seam');
      assert.equal(recess.open,true,'The reference contour must stay open');
      assert.ok(Math.hypot(recess.path[0][0]-recess.path.at(-1)[0],recess.path[0][1]-recess.path.at(-1)[1])>.20,'Never close the open ends with a connecting edge');
      assert.equal(recess.segments.length,4,'The marked contour has exactly four straight runs');
      assert.equal(recess.arcs.length,3,'Round only the three circled corners');
      for(let k=0;k<recess.segments.length;k++){
        const {start,end}=recess.segments[k],fixedAxis=k%2?0:1;
        assert.ok(Math.abs(start[fixedAxis]-end[fixedAxis])<1e-8,'Each run must align to the wall horizontal or vertical axis, without diagonal drift');
      }
      for(const arc of recess.arcs)assert.ok(Math.abs(Math.abs(arc.sweep)-Math.PI/2)<1e-8,'The three fillets must join perpendicular horizontal and vertical runs');
      const straightSamples=Array(4).fill(0);
      let flatSamples=0,lowerSamples=0,uprightSamples=0,clearanceSamples=0,upperGapSamples=0,noCapSamples=0,startSamples=0;
      // Inspect every vertex, and points spread evenly over the actual triangles in between.
      const wallPrimitive=model.meshes.flatMap(mesh=>mesh.primitives).find(item=>model.materials[item.material].name==='Right wall pressed stainless steel');
      const wallPoints=readAccessor(wallPrimitive.attributes.POSITION,3),wallIndices=readAccessor(wallPrimitive.indices,1).flat(),wallSamples=wallPoints.map(p=>[...p,0]),step=.00071;
      for(let i=0;i<wallIndices.length;i+=3){
        const [a,b,c]=wallIndices.slice(i,i+3).map(id=>wallPoints[id]),area=(b[2]-a[2])*(c[1]-a[1])-(b[1]-a[1])*(c[2]-a[2]);if(Math.abs(area)<1e-12)continue;
        for(let m=Math.ceil(Math.min(a[2],b[2],c[2])/step);m*step<=Math.max(a[2],b[2],c[2]);m++)for(let n=Math.ceil(Math.min(a[1],b[1],c[1])/step);n*step<=Math.max(a[1],b[1],c[1]);n++){
          const z=m*step,y=n*step,u=((b[2]-z)*(c[1]-y)-(b[1]-y)*(c[2]-z))/area,v=((c[2]-z)*(a[1]-y)-(c[1]-y)*(a[2]-z))/area,w=1-u-v;
          if(Math.min(u,v,w)>=0)wallSamples.push([u*a[0]+v*b[0]+w*c[0],y,z,.0008]);
        }
      }
      // Samples between two vertices straddle the fine edge, so they keep one grid step (margin) away from it.
      for(const [x,y,z,margin]of wallSamples){
        if(y>.083&&y<.175&&z>-.125&&z<.165){
          assert.ok(x>=.1322-.00002&&x<=.1322+recess.depth+.00002,'The lower press must enter the wall without a raised border');
          if(y>.0865&&y<.0885&&z>.000&&z<.050){
            assert.ok(Math.abs(x-(.1322+recess.depth))<.00002,'The lower recessed face must be a plane, without a curved bulge');lowerSamples++;
          }
          if(y>.138&&y<.150&&z>.114&&z<.121){
            assert.ok(Math.abs(x-(.1322+recess.depth))<.00002,'The upright recessed face must be on the same flat plane');uprightSamples++;
          }
          if(y>.125&&y<.170&&z>-.123&&z<-.111){
            assert.ok(Math.abs(x-.1322)<.00002,'Wall beyond the lower pocket must stay flat');flatSamples++;
          }
          if(y>.113&&y<.119&&z>-.050&&z<.050){
            assert.ok(Math.abs(x-.1322)<.00002,'Keep a generous flat gap between the cover pocket and lower seam');clearanceSamples++;
          }
          if(y>.171&&y<.175&&z>.115&&z<.150){
            assert.ok(Math.abs(x-.1322)<.00002,'The return must end below the lamp guard, leaving a flat gap');upperGapSamples++;
          }
        }
        if(z>-.140&&z<recess.points[0][0]-.001&&y>.080&&y<recess.points[0][1]+.003){
          assert.ok(Math.abs(x-.1322)<.00002,'The marked start must not extend back to the rear fold');noCapSamples++;
        }
        if(z>recess.points[0][0]+.010&&z<recess.points[0][0]+.020&&y>recess.points[0][1]-.003&&y<recess.points[0][1]-.002){
          assert.ok(x>.1322+.00075,'The pressed line must begin just after the marked start');startSamples++;
        }
        for(let k=0;k<recess.segments.length;k++){
          const {start:a,end:b}=recess.segments[k],dz=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dz,dy),along=((z-a[0])*dz+(y-a[1])*dy)/(length*length),across=((z-a[0])*dy-(y-a[1])*dz)/length;
          if(along>.2&&along<.8&&Math.abs(across)<.004){
            if(across>recess.shoulder+.0001+margin)assert.ok(Math.abs(x-(.1322+recess.depth))<.00002,'Straight run must border a planar recessed face');
            if(across<-.0001-margin)assert.ok(Math.abs(x-.1322)<.00002,'Straight run must border a planar outer wall');
            straightSamples[k]++;
          }
        }
      }
      assert.ok(flatSamples>20,'Flat wall verification must inspect the actual surface');
      assert.ok(lowerSamples>20&&uprightSamples>20,'Both arms of the broad lower recess must have actual recessed area');
      assert.ok(clearanceSamples>100,'Cover-to-seam clearance must be checked on the actual sheet');
      assert.ok(upperGapSamples>30,'Lamp-to-seam clearance must have visible surface geometry');
      assert.ok(noCapSamples>100&&startSamples>10,'Check both the unpressed wall before the marked start and the beginning of the actual seam');
      assert.ok(straightSamples.every(count=>count>30),'Inspect the actual faces on both sides of all four straight runs');
      const close=(a,b)=>Math.abs(a-b)<1e-6;
      const frontVent=boundsFor('Right wall front perforated stainless strip');
      const guard=model.asset.extras.navienRightGuard,upperGuard=boundsFor('Right wall perforated stainless lamp guard'),diffuserBounds=boundsFor('Oven cavity lamp diffuser');
      for(const sheet of [frontVent,upperGuard])assert.ok(close(sheet.min[0],.1322)&&close(sheet.max[0],.1322),'Both hole patterns must be punched flush into the wall, without a raised plate');
      assert.ok(frontVent.min[1]<.080&&frontVent.max[1]>upperGuard.max[1]+.003,'The front strip must be one piece from above the lamp guard down to the bottom');
      assert.ok(frontVent.min[2]-upperGuard.max[2]>.004,'Keep solid steel between the lamp guard and the front strip');
      const spillBounds=boundsFor('Oven front strip lamp spill');
      for(const [back,holes]of [[diffuserBounds,upperGuard],[spillBounds,frontVent]])for(const k of [1,2])assert.ok(back.min[k]<holes.min[k]-.001&&back.max[k]>holes.max[k]+.001,'The backing must reach past the edge holes of its pattern');
      for(const name of ['Chamfered punched steel rims','Recesses of punched ventilation holes']){
        const material=model.materials.findIndex(item=>item.name===name),door=model.meshes.find(mesh=>mesh.name==='Detailed pull-down door inner assembly');
        assert.ok(!door.primitives.some(item=>item.material===material),'The inner door must not have ventilation holes');
      }
      const boreFinish=model.materials.find(item=>item.name==='Right guard satin punched bores').pbrMetallicRoughness;
      assert.ok(boreFinish.metallicFactor>.9&&boreFinish.roughnessFactor>=.35,'Punched bores must use satin steel rather than mirror-bright polished rims');
      // A ray through each recorded aperture must miss both steel sheets. This
      // distinguishes genuine open bores from dark circles drawn on a solid face.
      const perforations=model.asset.extras.navienRearPerforations;
      assert.ok(perforations,'Rear ventilation layout must be included');
      const steelMaterial=model.materials.findIndex(item=>item.name==='Brushed stainless cooking cavity');
      const steelPrimitive=model.meshes.flatMap(mesh=>mesh.primitives).find(item=>item.material===steelMaterial);
      const positions=readAccessor(steelPrimitive.attributes.POSITION,3),indices=readAccessor(steelPrimitive.indices,1).flat();
      const covers=(x,y,points=positions,elements=indices,axisU=0,axisV=1)=>{
        for(let i=0;i<elements.length;i+=3){
          const a=points[elements[i]],b=points[elements[i+1]],c=points[elements[i+2]];
          if(x<Math.min(a[axisU],b[axisU],c[axisU])||x>Math.max(a[axisU],b[axisU],c[axisU])||y<Math.min(a[axisV],b[axisV],c[axisV])||y>Math.max(a[axisV],b[axisV],c[axisV]))continue;
          const area=(b[axisU]-a[axisU])*(c[axisV]-a[axisV])-(b[axisV]-a[axisV])*(c[axisU]-a[axisU]);if(Math.abs(area)<1e-14)continue;
          const u=((b[axisU]-x)*(c[axisV]-y)-(b[axisV]-y)*(c[axisU]-x))/area,v=((c[axisU]-x)*(a[axisV]-y)-(c[axisV]-y)*(a[axisU]-x))/area;
          if(u>=-1e-6&&v>=-1e-6&&u+v<=1+1e-6)return true;
        }return false;
      };
      const guardMesh=name=>{
        const material=model.materials.findIndex(item=>item.name===name),primitive=model.meshes.flatMap(mesh=>mesh.primitives).find(item=>item.material===material);
        return{positions:readAccessor(primitive.attributes.POSITION,3),indices:readAccessor(primitive.indices,1).flat()};
      };
      const upperMesh=guardMesh('Right wall perforated stainless lamp guard'),lowerMesh=guardMesh('Right wall front perforated stainless strip');
      const guardBacking=guardMesh('Right guard opaque lamp housing back');
      for(const p of guardBacking.positions)assert.ok(Math.abs(p[0]-guard.backX)<1e-7,'The opaque housing back must close against the folded returns');
      assert.equal(guard.holes.filter(hole=>hole.part==='guard').length,22*15,'The photo shows 22 rows of 15 holes in the lamp guard');
      assert.equal(guard.holes.filter(hole=>hole.part==='strip').length,26*3+25*2,'The photo shows one strip of alternating 3 and 2 holes');
      const wallSheet=guardMesh('Right wall pressed stainless steel'),ventSheets=[upperMesh,lowerMesh,wallSheet];
      for(const {z,y}of guard.holes){
        for(const mesh of ventSheets)assert.equal(covers(z,y,mesh.positions,mesh.indices,2,1),false,'Every hole must be open through the wall');
        assert.equal(covers(z,y,guardBacking.positions,guardBacking.indices,2,1),true,'The dark lamp housing must block the exterior white background behind the holes');
      }
      for(let y=guard.strip.y0+.002;y<guard.strip.y1;y+=.01)assert.equal(covers((guard.guard.z1+guard.strip.z0)/2,y,wallSheet.positions,wallSheet.indices,2,1),true,'The wall must continue between the guard and the strip');
      // The old 0.8 mm mismatch is removed structurally: actual triangles now
      // cross the old join, rather than two separate edges approximating it.
      const rightMesh=guardMesh('Right wall pressed stainless steel'),jointY=.073,crossingIndices=[];
      for(let i=0;i<rightMesh.indices.length;i+=3){
        const ids=rightMesh.indices.slice(i,i+3),ys=ids.map(id=>rightMesh.positions[id][1]);
        if(Math.min(...ys)<jointY-1e-7&&Math.max(...ys)>jointY+1e-7)crossingIndices.push(...ids);
      }
      assert.ok(crossingIndices.length>100,'The inner wall and its outer shoulder must be one continuous surface');
      for(let i=0;i<=30;i++){
        const z=-.070+i*.007;
        assert.equal(covers(z,jointY,rightMesh.positions,crossingIndices,2,1),true,'A continuous steel triangle must bridge every sample along the former white gap');
      }
      let openBores=0;
      for(const group of perforations.groups)for(let row=0;row<group.rows.length;row++)for(let col=0;col<group.rows[row];col++){
        const x=group.x+(col-(group.rows[row]-1)/2)*perforations.pitch[0],y=group.y+((group.rows.length-1)/2-row)*perforations.pitch[1];
        assert.equal(covers(x,y),false,`${group.name} aperture ${row}/${col} must pass through the steel`);openBores++;
      }
      assert.equal(openBores,439,'Photo-referenced fan and surrounding rear vents must contain 439 open bores');
      const leftWall=model.asset.extras.navienLeftWall;
      assert.equal(leftWall.vents.length,2,'Both confirmed left-wall ventilation bands must be present');
      const leftMaterial=model.materials.findIndex(item=>item.name==='Left wall drawn stainless steel');
      const leftPrimitive=model.meshes.flatMap(mesh=>mesh.primitives).find(item=>item.material===leftMaterial);
      const leftPositions=readAccessor(leftPrimitive.attributes.POSITION,3),leftIndices=readAccessor(leftPrimitive.indices,1).flat();
      let leftBores=0;
      for(const band of leftWall.vents)for(let row=0;row<band.rows;row++)for(let col=0;col<band.columns;col++){
        const z=band.z+(col-(band.columns-1)/2+(row%2)*.5)*band.pitchZ,y=band.y+((band.rows-1)/2-row)*band.pitchY;
        assert.equal(covers(z,y,leftPositions,leftIndices,2,1),false,`${band.name} aperture ${row}/${col} must pass through the left sheet`);leftBores++;
      }
      assert.equal(leftBores,330,'Both left-wall bands must preserve their full staggered arrays');
      const flatProfile=leftWall.profiles.at(-1);
      const outerProfile=leftWall.profiles[0],outerBand=leftWall.vents.find(band=>band.name==='outer upper band');
      const bandMargin=leftWall.holeRadius+.0002;
      const bandPoints=leftPositions.filter(p=>Math.abs(p[1]-outerBand.y)<=(outerBand.rows-1)/2*outerBand.pitchY+bandMargin&&p[2]>=outerBand.z-(outerBand.columns-1)/2*outerBand.pitchZ-bandMargin&&p[2]<=outerBand.z+outerBand.columns/2*outerBand.pitchZ+bandMargin);
      assert.ok(bandPoints.length>100,'Upper vent strip verification must inspect the perforated sheet');
      for(const p of bandPoints)assert.ok(Math.abs(p[0]-outerProfile[5])<.00002,'The entire outer vent strip must lie on one flat wall plane above the drawn shoulder');
      assert.ok(outerProfile[5]-flatProfile[5]>=.0115,'The inner panel must visibly recess behind the flat outer vent strip');
      const flatPoints=leftPositions.filter(p=>p[1]>.12&&p[1]<.18&&p[2]>-.06&&p[2]<.10);
      assert.ok(flatPoints.length>100,'Left wall flat centre must have actual surface geometry');
      for(const p of flatPoints)assert.ok(Math.abs(p[0]-flatProfile[5])<.00002,'Reflected highlights must not turn into bumps across the left flat panel');
    }
    if(name==='RAB552-09TCAC.glb'||name==='ERI-6553AF.glb')assert.deepEqual(buffer,fs.readFileSync(path.join(__dirname,'source-assets',name)),`${name} must match the supplied model`);
  }else if(name.endsWith('.webp')){
    assert.equal(buffer.subarray(0,4).toString(),'RIFF');
    assert.equal(buffer.subarray(8,12).toString(),'WEBP');
  }else if(/\.jpe?g$/.test(name)){
    assert.equal(buffer.readUInt16BE(0),0xffd8,'Embedded staged photo must preserve its JPEG header');
  }
}
for(const [,attributes,code] of scripts)if(!attributes.includes('module'))new vm.Script(code);
assert.equal(scripts.find(([,attributes])=>attributes.includes('module'))[2],fs.readFileSync(path.join(__dirname,'dist/assets/model-viewer.min.js'),'utf8'));
assert.ok(scripts.some(([,attributes,code])=>!attributes.includes('module')&&code===fs.readFileSync(path.join(__dirname,'dist/lighting-scene.js'),'utf8')),'Standalone must embed its task-light scene script');
assert.ok(scripts.some(([,attributes,code])=>!attributes.includes('module')&&code===fs.readFileSync(path.join(__dirname,'dist/oven-door.js'),'utf8')),'Standalone must embed its oven door animation script');
assert.ok(scripts.some(([,attributes,code])=>!attributes.includes('module')&&code===fs.readFileSync(path.join(__dirname,'dist/rab-power.js'),'utf8')),'Standalone must embed its RAB power indicators script');
assert.ok(scripts.some(([,attributes,code])=>!attributes.includes('module')&&code===fs.readFileSync(path.join(__dirname,'dist/oven-power.js'),'utf8')),'Standalone must embed its oven LED display script');
console.log('Standalone verified: 4 complete GLB models, valid HDR decoder suffix, preserved lighting bytes and door animation scripts.');
