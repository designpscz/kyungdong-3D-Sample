// Switch the amber display and the recessed upper-right cavity lamp together.
window.NavienOvenPower=class {
  // Layout measured from the product photo, in millimetres from the centre of the 77.6 x 27.6 display:
  // "P 10  2분 00초" in slanted seven-segment digits along the upper half of the glass.
  static digits=[['P',-33.3],['1',-25.4],['0',-17.7],['2',4.8],['0',18.9],['0',27.1]];
  static segments={P:'abefg',1:'bc',0:'abcdef',2:'abdeg'};
  static units=[
    {x:11.7,y:3.3,strokes:[[-1,1.9,-1,.5],[1,1.9,1,.5],[-1,1.25,1,1.25],[-1,.5,1,.5],[-1.7,-.2,1.7,-.2],[0,-.2,0,-.8],[-1.1,-.8,-1.1,-1.7],[-1.1,-1.7,1.1,-1.7]]},
    {x:34.2,y:3.3,strokes:[[-.5,1.9,.5,1.9],[-1.2,1.3,1.2,1.3],[0,1.3,-1.3,.1],[.2,1,1.3,.1],[0,-.3,0,-1.2],[-1.7,-1.2,1.7,-1.2]]}
  ];
  constructor(viewer){
    const T=window.NavienThree;this.scene=T.getScene(viewer);
    this.cavityLights=[];this.lampMaterials=[];this.cavityMaterials=[];
    let display=null;
    this.scene.model.traverse(object=>{if(object.isMesh&&object.material?.name==='Black glass display | powered off')display=object;});
    if(!display)throw new Error('The oven display was not found');
    // The interior reflects a dark steel enclosure with its bright front opening.
    // A separate shared reflection map avoids reflecting the white studio through every cavity wall.
    this.cavityEnvironment=this.makeCavityEnvironment(T);
    const cavityNames=new Set(['Brushed stainless cooking cavity','Reflective stainless side panels','Left wall drawn stainless steel','Right wall pressed stainless steel','Polished stainless cavity floor','Rolled polished stainless edges','Pressed steel fan surround','Chamfered punched steel rims','Recessed stainless ventilation bores','Right cover pressed stainless mounting plate','Right wall perforated stainless lamp guard','Right wall front perforated stainless strip','Right guard folded stainless returns','Right guard satin punched bores','Right guard opaque lamp housing back','Turntable edge highlights','Inner door reflective ceramic glazing']);
    this.scene.model.traverse(object=>{
      if(!object.isMesh||!cavityNames.has(object.material?.name))return;
      const original=object.material,material=original.clone();object.material=material;
      material.envMap=original.name==='Left wall drawn stainless steel'?null:this.cavityEnvironment;
      material.envMapIntensity=original.name==='Polished stainless cavity floor'?2.1:original.name==='Left wall drawn stainless steel'?1.0:['Right guard folded stainless returns','Right guard satin punched bores'].includes(original.name)?.35:1.2;material.needsUpdate=true;
      this.cavityMaterials.push({object,original,material});
    });
    display.geometry.computeBoundingBox();
    const {min,max}=display.geometry.boundingBox,width=max.x-min.x,height=max.y-min.y;
    this.geometry=new T.PlaneGeometry(width,height);
    this.material=new T.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
      vertexShader:'varying vec2 ledUV;void main(){ledUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader:this.shader(width*1000,height*1000)});
    this.mesh=new T.Mesh(this.geometry,this.material);this.mesh.name='Oven LED digits';this.mesh.userData.noHit=true;
    this.mesh.position.set((min.x+max.x)/2,(min.y+max.y)/2,max.z+.0002);
    display.add(this.mesh);
    this.scene.model.traverse(object=>{
      if(object.isLight&&(object.userData.navienOvenCavityLight||/Oven.cavity.lamp.source/i.test(object.name)))
        this.cavityLights.push({object,intensity:object.intensity,poweredIntensity:object.userData.poweredIntensity??.8});
      if(object.isMesh&&['Oven cavity lamp diffuser','Oven front strip lamp spill'].includes(object.material?.name)){
        const original=object.material,material=original.clone();object.material=material;
        this.lampMaterials.push({object,original,material});
      }
    });
    if(this.lampMaterials.length){
      const source=this.cavityLights[0]?.object.userData||{},bounds=source.guardBounds||{z0:.0768,z1:.1748,y0:.1817,y1:.2656},position=source.glowPosition||[.1312,.250,.160];
      const width=bounds.z1-bounds.z0,height=bounds.y1-bounds.y0,center=[(position[2]-bounds.z0)/width,(position[1]-bounds.y0)/height];
      this.glowGeometry=new T.PlaneGeometry(width,height);
      this.glowMaterial=new T.ShaderMaterial({transparent:true,depthWrite:false,side:2,toneMapped:false,
        vertexShader:'varying vec2 lampUV;void main(){lampUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
        fragmentShader:`varying vec2 lampUV;void main(){float r=length((lampUV-vec2(${center.map(value=>value.toFixed(6)).join(',')}))*2.0);float core=1.0-smoothstep(.16,.48,r);float edge=min(min(lampUV.x,1.0-lampUV.x),min(lampUV.y,1.0-lampUV.y));float a=max(core*.99,exp(-r*r*3.0)*.66)*smoothstep(0.0,.025,edge);if(a<.003)discard;gl_FragColor=vec4(mix(vec3(1.0,.95,.84),vec3(1.0),core),a);}`} );
      this.glow=new T.Mesh(this.glowGeometry,this.glowMaterial);this.glow.name='Oven lamp soft glow';this.glow.userData.noHit=true;
      this.glow.position.set(position[0],(bounds.y0+bounds.y1)/2,(bounds.z0+bounds.z1)/2);this.glow.rotation.y=-Math.PI/2;this.lampMaterials.find(({original})=>original.name==='Oven cavity lamp diffuser').object.add(this.glow);
    }
    this.setEnabled(false);
  }
  makeCavityEnvironment(T){
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512;
    const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(canvas.width,canvas.height);
    const smooth=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
    const band=(u,c,w)=>Math.exp(-Math.pow(Math.min(Math.abs(u-c),1-Math.abs(u-c))/w,2));
    for(let y=0;y<512;y++)for(let x=0;x<1024;x++){
      const u=x/1023,v=y/511;
      const opening=(1-smooth(Math.abs(u-.75),.115,.18))*(1-smooth(Math.abs(v-.50),.15,.26));
      let l=.22+.035*Math.sin(v*Math.PI)+opening*.74;
      l+=(band(u,.12,.018)*.45+band(u,.26,.027)*.40+band(u,.36,.07)*.30)*(1-smooth(Math.abs(v-.5),.30,.48));
      const i=(y*1024+x)*4,value=Math.min(255,Math.round(l*255));
      pixels.data[i]=value;pixels.data[i+1]=value;pixels.data[i+2]=Math.round(value*.99);pixels.data[i+3]=255;
    }
    ctx.putImageData(pixels,0,0);
    const texture=new T.Texture(canvas);texture.name='Oven enclosed stainless reflections';texture.mapping=303;texture.colorSpace='srgb';texture.needsUpdate=true;
    return texture;
  }
  // Distance to the nearest lit segment gives both the crisp digit and its soft glow at any zoom.
  shader(width,height){
    const {digits,segments,units}=this.constructor,f=n=>n.toFixed(3),lines=[];
    const half=2.75,top=10.9,middle=6.2,bottom=1.5,slant=.13;
    const ends={a:[-half,top,half,top],b:[half,top,half,middle],c:[half,middle,half,bottom],d:[-half,bottom,half,bottom],e:[-half,middle,-half,bottom],f:[-half,top,-half,middle],g:[-half,middle,half,middle]};
    for(const [digit,x] of digits)for(const key of segments[digit]){
      const [x1,y1,x2,y2]=ends[key];lines.push(`d=min(d,bar(q,vec2(${f(x+x1)},${f(y1)}),vec2(${f(x+x2)},${f(y2)})));`);
    }
    for(const {x,y,strokes} of units)for(const [x1,y1,x2,y2] of strokes)lines.push(`d=min(d,stroke(p,vec2(${f(x+x1)},${f(y+y1)}),vec2(${f(x+x2)},${f(y+y2)})));`);
    return `varying vec2 ledUV;
      float bar(vec2 p,vec2 a,vec2 b){
        vec2 axis=normalize(b-a),v=p-(a+b)*.5;float along=abs(dot(v,axis)),across=abs(dot(v,vec2(-axis.y,axis.x)));
        return max(across-.62,(along+across-length(b-a)*.5+.16)*.7071);
      }
      float stroke(vec2 p,vec2 a,vec2 b){
        vec2 v=p-a,w=b-a;return length(v-w*clamp(dot(v,w)/dot(w,w),0.0,1.0))-.2;
      }
      void main(){
        vec2 p=(ledUV-.5)*vec2(${f(width)},${f(height)}),q=vec2(p.x-(p.y-${f(middle)})*${slant},p.y);float d=100.0;
        ${lines.join('\n        ')}
        float edge=max(fwidth(d),.04),core=1.0-smoothstep(-edge,edge,d),glow=exp(-max(d,0.0)*1.5)*.34;
        float alpha=max(core,glow);if(alpha<.004)discard;
        gl_FragColor=vec4(mix(vec3(1.0,.36,.0),vec3(1.0,.63,.08),core),alpha);
      }`;
  }
  setEnabled(on){
    this.mesh.visible=on;
    for(const {object,poweredIntensity}of this.cavityLights)object.intensity=on?poweredIntensity:0;
    for(const {material}of this.lampMaterials){material.emissive.setRGB(...(on?[1,.96,.90]:[0,0,0]));material.emissiveIntensity=on?12:0;}
    if(this.glow)this.glow.visible=on;
    this.scene.queueRender();
  }
  dispose(){
    this.mesh.removeFromParent();this.geometry.dispose();this.material.dispose();
    for(const {object,intensity}of this.cavityLights)object.intensity=intensity;
    for(const {object,original,material}of this.lampMaterials){object.material=original;material.dispose();}
    for(const {object,original,material}of this.cavityMaterials){object.material=original;material.dispose();}
    this.cavityEnvironment?.dispose();
    this.glow?.removeFromParent();this.glowGeometry?.dispose();this.glowMaterial?.dispose();
    this.scene.queueRender();
  }
};
