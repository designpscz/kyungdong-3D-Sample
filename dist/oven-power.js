// Light the amber LED display of the oven without editing the GLB, whose display is switched off.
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
    let display=null;
    this.scene.model.traverse(object=>{if(object.isMesh&&object.material?.name==='Black glass display | powered off')display=object;});
    if(!display)throw new Error('The oven display was not found');
    display.geometry.computeBoundingBox();
    const {min,max}=display.geometry.boundingBox,width=max.x-min.x,height=max.y-min.y;
    this.geometry=new T.PlaneGeometry(width,height);
    this.material=new T.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
      vertexShader:'varying vec2 ledUV;void main(){ledUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader:this.shader(width*1000,height*1000)});
    this.mesh=new T.Mesh(this.geometry,this.material);this.mesh.name='Oven LED digits';this.mesh.userData.noHit=true;
    this.mesh.position.set((min.x+max.x)/2,(min.y+max.y)/2,max.z+.0002);
    display.add(this.mesh);this.setEnabled(false);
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
  setEnabled(on){this.mesh.visible=on;this.scene.queueRender();}
  dispose(){this.mesh.removeFromParent();this.geometry.dispose();this.material.dispose();this.scene.queueRender();}
};
