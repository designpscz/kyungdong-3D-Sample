// Animate the existing pull-down hinge; no second model or continuous render loop.
// Only the door moves, so the still oven body is drawn once per motion and reused as a picture with depth.
// Each frame then costs the door alone, which stays smooth on PCs without graphics acceleration.
window.NavienOvenDoor=class {
  static duration=650;
  // A slow PC advances at most this far per frame: the door takes a little longer instead of skipping ahead.
  static maxStep=33;
  static doorLayer=1;
  constructor(viewer,onUpdate){
    this.viewer=viewer;this.scene=window.NavienThree.getScene(viewer);this.model=this.scene.model;
    this.model.traverse(object=>{if(/Door.hinge.*closed.position/i.test(object.name))this.hinge=object;});
    if(!this.hinge)throw new Error('The oven door hinge was not found');
    this.baseAngle=this.hinge.rotation.x;this.progress=0;this.moving=false;this.onUpdate=onUpdate;
    this.model.updateWorldMatrix(true,true);
    this.closedInverse=this.model.matrixWorld.clone().invert().multiply(this.hinge.matrixWorld).invert();
  }
  // The visitor starts this motion with a button, so it also plays when the system asks for reduced motion.
  setOpen(open,animate=true){
    cancelAnimationFrame(this.animationFrame);
    const {duration:full,maxStep}=this.constructor;
    const start=this.progress,end=open?1:0,duration=full*Math.abs(end-start);
    this.moving=animate&&duration>1;
    const apply=progress=>{this.progress=progress;this.hinge.rotation.x=this.baseAngle+progress*Math.PI/2;this.scene.queueRender();};
    if(!this.moving){this.showBody();apply(end);this.scene.queueShadowRender();this.onUpdate?.();return;}
    this.onUpdate?.();
    let elapsed=0,last=null;
    const tick=now=>{
      if(this.disposed)return;
      // The first frame only prepares the still body, so its cost never eats into the motion.
      if(last===null)this.holdBody();
      else{
        elapsed+=Math.min(maxStep,now-last);
        if(this.held&&this.held!==this.viewKey())this.showBody();
      }
      last=now;
      const time=Math.min(1,elapsed/duration),ease=time*time*(3-2*time);
      apply(start+(end-start)*ease);
      if(time<1){this.onUpdate?.();this.animationFrame=requestAnimationFrame(tick);}
      else{this.moving=false;this.showBody();this.scene.queueShadowRender();this.onUpdate?.();}
    };
    this.animationFrame=requestAnimationFrame(tick);
  }
  // Anything that changes the picture of the body: the view, the zoom or the canvas size.
  viewKey(){
    const {camera,width,height}=this.scene;
    return [width,height,...camera.matrixWorld.elements,...camera.projectionMatrix.elements,...this.scene.target.matrixWorld.elements].join();
  }
  holdBody(){
    this.showBody();
    if(this.holdFailed||!window.NavienThree.getRenderer)return;
    const T=window.NavienThree,{scene}=this,{camera}=scene,host=T.getRenderer(),renderer=host.threeRenderer;
    const {width,height}=host.sceneSize(scene),y=host.canvas3D.height-height,layer=this.constructor.doorLayer;
    const hidden=[];
    const draw=()=>{renderer.setRenderTarget(null);renderer.setViewport(0,y,width,height);renderer.autoClear=true;renderer.toneMapping=scene.toneMapping;renderer.render(scene,camera);};
    try{
      this.layered=[];
      const move=(object,mask)=>{this.layered.push([object,object.layers.mask]);object.layers.mask=mask;};
      this.hinge.traverse(object=>{if(!object.isLight)move(object,1<<layer);});
      scene.traverse(object=>{if(object.isLight)move(object,object.layers.mask|1<<layer);});
      this.prepareHold(T,width,height);
      // 1. The body without its door, in its final colours.
      draw();renderer.copyFramebufferToTexture({x:0,y},this.bodyColor);
      // 2. Its depth, so the door still passes behind or in front of the body. See-through parts hide nothing.
      scene.traverse(object=>{if(object.isMesh&&object.visible&&[].concat(object.material).some(m=>m.transparent)){hidden.push(object);object.visible=false;}});
      scene.overrideMaterial=this.depthMaterial;
      renderer.setRenderTarget(this.bodyDepth);renderer.render(scene,camera);
      scene.overrideMaterial=null;hidden.splice(0).forEach(object=>object.visible=true);
      // 3. From here the viewer draws the picture and the door only. Draw once now so no doorless frame is shown.
      scene.add(this.bodyPicture);
      this.cameraMask=camera.layers.mask;camera.layers.set(layer);
      this.held=this.viewKey();draw();
    }catch(error){
      scene.overrideMaterial=null;hidden.forEach(object=>object.visible=true);renderer.setRenderTarget(null);
      this.holdFailed=true;this.showBody();
      console.warn('Oven door falls back to full rendering:',error.message);
    }
  }
  prepareHold(T,width,height){
    if(this.bodyDepth?.width===width&&this.bodyDepth.height===height)return;
    this.releaseHold();
    const nearest=1003;
    this.bodyColor=new T.Texture({width,height});this.bodyColor.isFramebufferTexture=true;this.bodyColor.generateMipmaps=false;
    this.bodyColor.minFilter=this.bodyColor.magFilter=1006;this.bodyColor.needsUpdate=true;
    this.bodyDepth=new T.WebGLRenderTarget(width,height,{minFilter:nearest,magFilter:nearest,depthTexture:new T.DepthTexture(width,height)});
    this.depthMaterial=new T.ShaderMaterial({side:2,colorWrite:false,vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'void main(){gl_FragColor=vec4(0.0);}'});
    this.pictureMaterial=new T.ShaderMaterial({uniforms:{color:{value:this.bodyColor},depth:{value:this.bodyDepth.depthTexture}},
      blending:0,depthFunc:1,toneMapped:false,
      vertexShader:'varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy*2.0,0.0,1.0);}',
      fragmentShader:'uniform sampler2D color;uniform highp sampler2D depth;varying vec2 at;void main(){gl_FragColor=texture2D(color,at);gl_FragDepth=texture2D(depth,at).r;}'});
    this.bodyPicture=new T.Mesh(this.pictureGeometry||=new T.PlaneGeometry(1,1),this.pictureMaterial);
    this.bodyPicture.name='Oven body still picture';this.bodyPicture.userData.noHit=true;
    this.bodyPicture.frustumCulled=false;this.bodyPicture.renderOrder=-1e6;this.bodyPicture.layers.set(this.constructor.doorLayer);
  }
  // Return to normal rendering of the whole oven.
  showBody(){
    this.held=null;
    if(!this.layered)return;
    this.layered.forEach(([object,mask])=>object.layers.mask=mask);this.layered=null;
    if(this.cameraMask!==undefined){this.scene.camera.layers.mask=this.cameraMask;this.cameraMask=undefined;}
    this.bodyPicture?.removeFromParent();this.scene.queueRender();
  }
  releaseHold(){
    this.bodyColor?.dispose();this.bodyDepth?.depthTexture?.dispose();this.bodyDepth?.dispose();this.depthMaterial?.dispose();this.pictureMaterial?.dispose();
    this.bodyDepth=null;
  }
  transformDoorPoint(position){
    this.model.updateWorldMatrix(true,true);
    const transform=this.model.matrixWorld.clone().invert().multiply(this.hinge.matrixWorld);
    return new window.NavienThree.Vector3(...position).applyMatrix4(this.closedInverse).applyMatrix4(transform).toArray();
  }
  dispose(){
    this.disposed=true;cancelAnimationFrame(this.animationFrame);
    this.showBody();this.releaseHold();this.pictureGeometry?.dispose();
    this.hinge.rotation.x=this.baseAngle;this.scene.queueRender();
  }
};
