// The supplied RAB552-09TCAC model (source-assets/RAB552-09TCAC.glb) has no task-light parts.
// Re-attach the two LED strips (opal diffuser + stainless trim) from the previous model so the
// light toggle keeps working. They sit flush under the full-width front stainless return
// (y 0.026-0.032, z 0.225) and do not change the supplied geometry or its outer dimensions.
const fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'source-assets/RAB552-09TCAC.glb'));
const lights=JSON.parse(fs.readFileSync(path.join(__dirname,'source-assets/RAB552-09TCAC-task-lights.json'),'utf8'));
const jsonLength=source.readUInt32LE(12),gltf=JSON.parse(source.subarray(20,20+jsonLength));
const binary=source.subarray(28+jsonLength,28+jsonLength+source.readUInt32LE(20+jsonLength));
const chunks=[binary];let byteLength=binary.length;
function view(buffer,target){const padding=(4-byteLength%4)%4;if(padding){chunks.push(Buffer.alloc(padding));byteLength+=padding;}const index=gltf.bufferViews.length;gltf.bufferViews.push({buffer:0,byteOffset:byteLength,byteLength:buffer.length,...(target?{target}:{})});chunks.push(buffer);byteLength+=buffer.length;return index;}
function accessor(values,width,type='FLOAT',bounds=false){
  const array=type==='FLOAT'?new Float32Array(values):new Uint32Array(values),a={bufferView:view(Buffer.from(array.buffer),type==='FLOAT'?34962:34963),componentType:type==='FLOAT'?5126:5125,count:values.length/width,type:width===1?'SCALAR':`VEC${width}`};
  if(bounds){a.min=Array(width).fill(Infinity);a.max=Array(width).fill(-Infinity);for(let i=0;i<values.length;i++){const c=i%width;a.min[c]=Math.min(a.min[c],values[i]);a.max[c]=Math.max(a.max[c],values[i]);}}
  return gltf.accessors.push(a)-1;
}
function material(name){
  const found=gltf.materials.findIndex(m=>m.name===name);
  return found>=0?found:gltf.materials.push(lights.materials[name])-1;
}
if(gltf.materials.some(m=>m.name==='Frosted task light diffuser'))throw new Error('The source already has task lights');
const root=gltf.scenes[gltf.scene??0];
for(const part of lights.parts){
  const attributes={POSITION:accessor(part.attributes.POSITION,3,'FLOAT',true)};
  if(part.attributes.NORMAL)attributes.NORMAL=accessor(part.attributes.NORMAL,3);
  if(part.attributes.TEXCOORD_0)attributes.TEXCOORD_0=accessor(part.attributes.TEXCOORD_0,2);
  const mesh=gltf.meshes.push({name:part.name,primitives:[{attributes,indices:accessor(part.indices,1,'UNSIGNED_INT'),material:material(part.material)}]})-1;
  const node=gltf.nodes.push({name:part.name,mesh,...(part.translation?{translation:part.translation}:{}),...(part.rotation?{rotation:part.rotation}:{}),...(part.scale?{scale:part.scale}:{})})-1;
  root.nodes.push(node);
}
gltf.buffers[0].byteLength=byteLength;
gltf.asset.extras={...gltf.asset.extras,navienTaskLights:'2026-12-10: LED strips re-attached under the front stainless return'};
const jsonBuffer=Buffer.from(JSON.stringify(gltf)),jsonPadding=Buffer.alloc((4-jsonBuffer.length%4)%4,32),binPadding=Buffer.alloc((4-byteLength%4)%4);
const outJson=Buffer.concat([jsonBuffer,jsonPadding]),outBin=Buffer.concat([...chunks,binPadding]),header=Buffer.alloc(12),jh=Buffer.alloc(8),bh=Buffer.alloc(8);
header.write('glTF');header.writeUInt32LE(2,4);header.writeUInt32LE(28+outJson.length+outBin.length,8);jh.writeUInt32LE(outJson.length);jh.write('JSON',4);bh.writeUInt32LE(outBin.length);bh.write('BIN\0',4);
const output=path.join(__dirname,'dist/assets/RAB552-09TCAC.glb');fs.writeFileSync(output,Buffer.concat([header,jh,outJson,bh,outBin]));
console.log(`RAB GLB with task lights: ${(fs.statSync(output).size/1024/1024).toFixed(2)} MB; ${lights.parts.length} light parts attached.`);
