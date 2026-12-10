// Animate the controller indicators and concealed front lighting without editing the GLB.
window.NavienRabPower=class {
  // Recessed into the controller underside, following the carrier's sloped bottom.
  static lamp={x:0,y:.0035,z:.232,width:.18,depth:.009,tilt:Math.atan(.21)};
  constructor(viewer){
    const T=window.NavienThree;this.scene=T.getScene(viewer);this.assignments=[];this.resources=[];
    this.indicators={cyan:[],display:[],autoKey:[],lightKey:[]};this.displayObjects=[];
    let grayKeyMaterial;
    this.scene.model.traverse(object=>{if(object.isMesh&&object.material?.name==='Lower control silk print | matte medium gray')grayKeyMaterial=object.material;});
    this.scene.model.traverse(object=>{
      if(!object.isMesh||Array.isArray(object.material))return;
      const original=object.material,name=original.name;
      if(name==='White segmented display'||name==='Controller | inactive pixel')this.displayObjects.push({object,visible:object.visible});
      const nodeName=[object.name,object.userData?.name,object.parent?.name,object.parent?.userData?.name].join(' ');
      const kind=name==='Cyan linking indicator'?'cyan':name==='White segmented display'?'display':
        name==='Lower control silk print | matte medium gray'&&/Touch.?key.*auto/i.test(nodeName)?'autoKey':
        name==='Lower control silk print | matte white'&&/Touch.?key.*light/i.test(nodeName)?'lightKey':null;
      if(kind){
        const material=original.clone();object.material=material;
        this.assignments.push({object,original});this.resources.push(material);this.indicators[kind].push(material);
      }else if(name==='Lower control silk print | matte white'&&grayKeyMaterial){
        // The timer stays gray. The bulb has its own power-linked LED above.
        const material=grayKeyMaterial.clone();object.material=material;
        this.assignments.push({object,original});this.resources.push(material);
      }
    });
    if(!this.indicators.cyan.length||!this.indicators.display.length){this.dispose();throw new Error('RAB power indicators were not found');}
    this.root=new T.Object3D();this.root.name='RAB indicator glow';this.scene.target.add(this.root);
    const addGlow=(geometry,fragmentShader)=>{
      const material=new T.ShaderMaterial({transparent:true,depthWrite:false,side:2,toneMapped:false,
        vertexShader:'varying vec2 glowUV;void main(){glowUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader});
      const mesh=new T.Mesh(geometry,material);mesh.userData.noHit=true;this.root.add(mesh);
      this.resources.push(geometry,material);return mesh;
    };
    // Match the original U-shaped indicator: top and sides, with no bottom edge.
    const border=addGlow(new T.PlaneGeometry(.238,.065),`
      varying vec2 glowUV;void main(){
        vec2 p=(glowUV-.5)*vec2(.238,.065),q=abs(p)-vec2(.1055,.0175);
        if(p.y<-.0175)discard;
        float distance=length(max(q,0.0))+min(max(q.x,q.y),0.0)-.002;
        float alpha=exp(-max(0.0,distance)*450.0)*smoothstep(-.0015,.0005,distance)*.55;
        alpha*=max(smoothstep(.101,.106,abs(p.x)),smoothstep(.01,.019,p.y));
        if(alpha<.002)discard;gl_FragColor=vec4(.24,.79,1.0,alpha);
      }`);
    border.position.set(0,.0555,.2604);
    const source=this.constructor.lamp;
    const lamp=addGlow(new T.PlaneGeometry(source.width,source.depth),`
      varying vec2 glowUV;void main(){
        vec2 p=abs((glowUV-.5)*2.0);
        float alpha=(1.0-smoothstep(.78,1.0,p.x))*exp(-p.y*p.y*5.0)*.9;
        if(alpha<.002)discard;gl_FragColor=vec4(.97,.985,1.0,alpha);
      }`);
    lamp.rotation.x=-Math.PI/2+source.tilt;lamp.position.set(source.x,source.y,source.z);
    this.setEnabled(false);
  }
  setEnabled(on){
    for(const material of this.indicators.cyan){
      material.color.setRGB(...(on?[.025,.52,1]:[.055,.065,.075]));
      material.emissive.setRGB(...(on?[.03,.62,1]:[0,0,0]));material.emissiveIntensity=on?4:0;
    }
    for(const material of this.indicators.display){
      material.color.setRGB(...(on?[.84,.9,.95]:[.065,.07,.075]));
      material.emissive.setRGB(...(on?[.884,.947,1]:[0,0,0]));material.emissiveIntensity=on?2.4:0;
    }
    for(const material of [...this.indicators.autoKey,...this.indicators.lightKey]){
      material.color.setRGB(...(on?[.8,.9,1]:[.18,.18,.18]));
      material.emissive.setRGB(...(on?[.55,.8,1]:[0,0,0]));material.emissiveIntensity=on?1.6:0;
    }
    for(const {object,visible} of this.displayObjects)object.visible=on&&visible;
    if(this.root)this.root.visible=on;this.scene.queueRender();
  }
  dispose(){
    for(const {object,original} of this.assignments)object.material=original;
    for(const {object,visible} of this.displayObjects)object.visible=visible;
    this.root?.removeFromParent();for(const resource of this.resources)resource.dispose?.();this.scene.queueRender();
  }
};
