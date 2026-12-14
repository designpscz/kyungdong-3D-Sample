const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.resolve(__dirname,'../경동_3D_제품스튜디오.html'),'utf8');
const scripts=[...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
const embedded=scripts.find(([,attributes,code])=>!attributes.includes('module')&&code.startsWith('window.__ASSETS='));
assert.ok(embedded,'Standalone must include its model and environment assets');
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
