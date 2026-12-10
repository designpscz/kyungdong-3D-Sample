// Legacy entry point: retain the supplied RAB model byte-for-byte.
// LED preview now uses a separate light rig; never append old lamp geometry.
const fs=require('node:fs'),path=require('node:path');
const source=path.join(__dirname,'source-assets/RAB552-09TCAC.glb');
const output=path.join(__dirname,'dist/assets/RAB552-09TCAC.glb');
fs.copyFileSync(source,output);
console.log('RAB supplied model copied unchanged; lighting stays in the scene effect.');
