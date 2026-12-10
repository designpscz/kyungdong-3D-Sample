// Animate the existing pull-down hinge; no second model or continuous render loop.
window.NavienOvenDoor=class {
  constructor(viewer,onUpdate){
    this.viewer=viewer;this.scene=window.NavienThree.getScene(viewer);this.model=this.scene.model;
    this.model.traverse(object=>{if(/Door.hinge.*closed.position/i.test(object.name))this.hinge=object;});
    if(!this.hinge)throw new Error('The oven door hinge was not found');
    this.baseAngle=this.hinge.rotation.x;this.progress=0;this.moving=false;this.onUpdate=onUpdate;
    this.model.updateWorldMatrix(true,true);
    this.closedInverse=this.model.matrixWorld.clone().invert().multiply(this.hinge.matrixWorld).invert();
  }
  setOpen(open,animate=true){
    cancelAnimationFrame(this.animationFrame);
    const start=this.progress,end=open?1:0;
    const duration=650*Math.abs(end-start);
    this.moving=animate&&duration>1&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
    const apply=progress=>{this.progress=progress;this.hinge.rotation.x=this.baseAngle+progress*Math.PI/2;this.scene.queueRender();};
    if(!this.moving){apply(end);this.scene.queueShadowRender();this.onUpdate?.();return;}
    this.onUpdate?.();
    const began=performance.now();
    const tick=now=>{
      if(this.disposed)return;
      const time=Math.min(1,(now-began)/duration),ease=time*time*(3-2*time);
      apply(start+(end-start)*ease);
      if(time<1){this.onUpdate?.();this.animationFrame=requestAnimationFrame(tick);}
      else{this.moving=false;this.scene.queueShadowRender();this.onUpdate?.();}
    };
    this.animationFrame=requestAnimationFrame(tick);
  }
  transformDoorPoint(position){
    this.model.updateWorldMatrix(true,true);
    const transform=this.model.matrixWorld.clone().invert().multiply(this.hinge.matrixWorld);
    return new window.NavienThree.Vector3(...position).applyMatrix4(this.closedInverse).applyMatrix4(transform).toArray();
  }
  dispose(){
    this.disposed=true;cancelAnimationFrame(this.animationFrame);
    this.hinge.rotation.x=this.baseAngle;this.scene.queueRender();
  }
};
