// Animate the controller indicators and concealed front lighting without editing the GLB.
window.NavienRabPower=class {
  // Front: a white diffuser under the controller carrier, following its sloped bottom
  // (y .006 at z .222 down to y .0023 at z .240), its top flush with that surface. As in the
  // product photo it sits toward the back (z .223-.232), one strip width behind the touch face.
  // Rear: a frosted diffuser on the flat underside of the rear stainless return
  // (y .030, z -.2582 to -.2058). It spans the filters only (x ±.361): the side
  // air-curtain panels start there and run to the rear edge, as in the product photo.
  // In the photo the band reads ~31% stainless, ~42% diffuser, ~25% stainless lip, so the
  // diffuser is 22mm wide, 16mm in from the filter side. It stays white when the power is off.
  static lamps=[
    {x:0,y:.0037,z:.2275,width:.18,depth:.009,tilt:Math.atan(.22),thickness:.0012},
    {x:0,y:.0288,z:-.2328,width:.722,depth:.022,tilt:0,thickness:.0012}
  ];
  // Warm white, matching the product photo of the lit hood.
  static lightColor=[1,.87,.62];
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
    this.diffusers=[];
    const base=this.indicators.cyan[0];
    for(const source of this.constructor.lamps){
      if(source.thickness){
        const material=base.clone();
        for(const key of ['map','emissiveMap','normalMap','roughnessMap','metalnessMap','aoMap','alphaMap'])if(key in material)material[key]=null;
        Object.assign(material,{name:'RAB frosted LED diffuser',side:2,metalness:0,roughness:.55,transparent:false,opacity:1,toneMapped:true});
        material.needsUpdate=true;
        const geometry=this.box(T,source.width,source.thickness,source.depth),mesh=new T.Mesh(geometry,material);
        mesh.name='RAB LED diffuser';mesh.userData.noHit=true;
        mesh.rotation.x=source.tilt;mesh.position.set(source.x,source.y+source.thickness/2,source.z);this.scene.target.add(mesh);
        this.diffusers.push({mesh,material});this.resources.push(geometry,material);continue;
      }
      const lamp=addGlow(new T.PlaneGeometry(source.width,source.depth),`
        varying vec2 glowUV;void main(){
          vec2 p=abs((glowUV-.5)*2.0);
          float alpha=(1.0-smoothstep(.9,1.0,p.x))*(1.0-smoothstep(.55,1.0,p.y))*.95;
          if(alpha<.002)discard;gl_FragColor=vec4(1.0,.93,.76,alpha);
        }`);
      lamp.rotation.x=-Math.PI/2+source.tilt;lamp.position.set(source.x,source.y,source.z);
    }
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
    for(const {material} of this.diffusers){
      material.color.setRGB(...(on?[1,.95,.86]:[.88,.9,.96]));
      material.emissive.setRGB(...(on?this.constructor.lightColor:[0,0,0]));material.emissiveIntensity=on?1.5:0;
    }
    for(const {object,visible} of this.displayObjects)object.visible=on&&visible;
    if(this.root)this.root.visible=on;this.scene.queueRender();
  }
  // A closed box with flat normals: the diffuser is seen from below and from the side.
  box(T,width,height,depth){
    const x=width/2,y=height/2,z=depth/2,positions=[],normals=[];
    const face=(normal,corners)=>{for(const i of [0,1,2,0,2,3]){positions.push(...corners[i]);normals.push(...normal);}};
    face([0,-1,0],[[-x,-y,-z],[x,-y,-z],[x,-y,z],[-x,-y,z]]);face([0,1,0],[[-x,y,z],[x,y,z],[x,y,-z],[-x,y,-z]]);
    face([0,0,1],[[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]]);face([0,0,-1],[[x,-y,-z],[-x,-y,-z],[-x,y,-z],[x,y,-z]]);
    face([1,0,0],[[x,-y,z],[x,-y,-z],[x,y,-z],[x,y,z]]);face([-1,0,0],[[-x,-y,-z],[-x,-y,z],[-x,y,z],[-x,y,-z]]);
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
    return geometry;
  }
  dispose(){
    for(const {object,original} of this.assignments)object.material=original;
    for(const {object,visible} of this.displayObjects)object.visible=visible;
    for(const {mesh} of this.diffusers||[])mesh.removeFromParent();
    this.root?.removeFromParent();for(const resource of this.resources)resource.dispose?.();this.scene.queueRender();
  }
};
