// Soft volumetric light below the LEDs, with no wall, worktop, or backing board.
// All effects live outside the product model and do not change its dimensions.
window.NavienLightRig=class {
  constructor(viewer,productId,size,center){
    this.viewer=viewer;
    this.api=window.NavienThree;this.scene=this.api.getScene(viewer);
    // RGI starts at 135% of the default framing, so undo that to keep the same overview distance.
    this.overviewRadius=viewer.getCameraOrbit().radius*2.1/(productId==='RGI350-03TAAC'?1.35:1);
    const T=this.api,{x:w,y:h,z:d}=size,c=center,minY=c.y-h/2;
    this.gap=w*(productId==='RAB552-09TCAC'?.65:1.45);
    this.floorY=minY-this.gap;this.height=h+this.gap;this.center=c;
    this.root=new T.Object3D();this.root.name='Navien soft light';
    this.root.visible=false;this.scene.target.add(this.root);
    this.resources=[];this.shown=false;this.enabled=false;
    const rab=productId==='RAB552-09TCAC';
    // RAB lamps are strips of known size; RGI has two point-like lamps at its sides.
    const lamps=rab?window.NavienRabPower.lamps:[-1,1].map(sign=>({x:c.x+sign*w*.43,y:minY-h*.003,z:c.z}));
    const lightColor=new T.Vector3(...(rab?window.NavienRabPower.lightColor:[1,.95,.84]));
    for(const lamp of lamps){
      const spreadX=rab?Math.max(this.gap*.85,lamp.width*.75):this.gap*.58,spreadZ=this.gap*(rab?.5:.58);
      const sourceRadius=new T.Vector3(rab?lamp.width/(2*spreadX):.05,0,rab?lamp.depth/(2*spreadZ):.05);
      const geometry=this.makeCone(T,sourceRadius.x,sourceRadius.z);this.resources.push(geometry);
      const camera=new T.Vector3();
      const material=new T.ShaderMaterial({
        uniforms:{localCamera:{value:camera},lightColor:{value:lightColor},sourceRadius:{value:sourceRadius}},
        transparent:true,depthWrite:false,side:1,toneMapped:false,
        vertexShader:'varying vec3 localPoint; void main(){localPoint=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
        fragmentShader:`
          varying vec3 localPoint;
          uniform vec3 localCamera;
          uniform vec3 lightColor;
          uniform vec3 sourceRadius;
          void main(){
            vec3 ray=normalize(localPoint-localCamera);
            // Intersect a unit bounding box first, avoiding empty-space samples.
            vec3 inverseRay=1.0/(ray+vec3(0.000001));
            vec3 nearBox=(vec3(-1.0,-1.0,-1.0)-localCamera)*inverseRay;
            vec3 farBox=(vec3(1.0,0.0,1.0)-localCamera)*inverseRay;
            vec3 nearAxis=min(nearBox,farBox),farAxis=max(nearBox,farBox);
            float startDistance=max(0.0,max(nearAxis.x,max(nearAxis.y,nearAxis.z)));
            float endDistance=min(length(localPoint-localCamera),min(farAxis.x,min(farAxis.y,farAxis.z)));
            float stepSize=max(0.0,endDistance-startDistance)/16.0;
            float density=0.0;
            for(int i=0;i<16;i++){
              vec3 p=localCamera+ray*(startDistance+(float(i)+0.5)*stepSize);
              float height=-p.y;
              if(height>0.0&&height<1.0){
                vec2 radius=mix(sourceRadius.xz,vec2(1.0),height);
                float radial=length(p.xz/radius);
                float edge=1.0-smoothstep(0.05,1.0,radial);
                float fade=smoothstep(0.0,0.07,height)*(1.0-smoothstep(0.5,1.0,height));
                density+=edge*edge*fade*stepSize;
              }
            }
            float opacity=1.0-exp(-density*2.1);
            if(opacity<0.002)discard;
            gl_FragColor=vec4(lightColor,opacity);
          }`
      });
      const beam=new T.Mesh(geometry,material);
      beam.position.set(lamp.x,lamp.y,lamp.z);
      beam.scale.set(spreadX,this.gap,spreadZ);
      beam.userData.noHit=true;
      beam.onBeforeRender=(renderer,scene,cameraObject)=>{cameraObject.getWorldPosition(camera);beam.worldToLocal(camera);};
      this.root.add(beam);this.resources.push(material);
      const poolGeometry=new T.PlaneGeometry(rab?spreadX*2:this.gap*1.2,rab?spreadZ*2:this.gap*1.2);
      const poolMaterial=new T.ShaderMaterial({
        uniforms:{lightColor:{value:lightColor}},
        transparent:true,depthWrite:false,side:2,toneMapped:false,
        vertexShader:'varying vec2 lightUV; void main(){lightUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
        fragmentShader:'uniform vec3 lightColor;varying vec2 lightUV; void main(){float r=length((lightUV-.5)*2.0);float alpha=exp(-r*r*5.0)*(1.0-smoothstep(.55,1.0,r))*.21;if(alpha<.002)discard;gl_FragColor=vec4(lightColor,alpha);}'
      });
      const pool=new T.Mesh(poolGeometry,poolMaterial);pool.rotation.x=-Math.PI/2;
      pool.position.set(lamp.x,lamp.y-this.gap,lamp.z);pool.userData.noHit=true;
      this.root.add(pool);this.resources.push(poolGeometry,poolMaterial);
    }
  }
  makeCone(T,topRadiusX=.05,topRadiusZ=topRadiusX){
    const geometry=new T.BufferGeometry(),vertices=[];
    const point=(angle,y,radiusX,radiusZ=radiusX)=>[Math.cos(angle)*radiusX,y,Math.sin(angle)*radiusZ];
    for(let i=0;i<32;i++){
      const a=i/32*Math.PI*2,b=(i+1)/32*Math.PI*2;
      const topA=point(a,0,topRadiusX,topRadiusZ),topB=point(b,0,topRadiusX,topRadiusZ),bottomA=point(a,-1,1),bottomB=point(b,-1,1);
      vertices.push(...topA,...topB,...bottomA,...topB,...bottomB,...bottomA);
      vertices.push(0,0,0,...topB,...topA,0,-1,0,...bottomA,...bottomB);
    }
    geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    geometry.computeVertexNormals();return geometry;
  }
  setEnabled(on){
    this.enabled=on;this.shown=this.shown||on;this.root.visible=on;this.scene.queueRender();
  }
  zoomToLight(){
    const orbit=this.viewer.getCameraOrbit(),radius=Math.max(orbit.radius,this.overviewRadius);
    // This explicit action only zooms out. Never move the orbit center or change angles.
    this.viewer.maxCameraOrbit=`auto 175deg ${radius*2}m`;
    this.viewer.cameraOrbit=`${orbit.theta*180/Math.PI}deg ${orbit.phi*180/Math.PI}deg ${radius}m`;
  }
  showContext(visible){this.root.visible=this.enabled&&visible;this.scene.queueRender();}
  dispose(){
    this.disposed=true;this.root.removeFromParent();
    for(const resource of this.resources)resource.dispose?.();
    this.scene.queueRender();
  }
};
