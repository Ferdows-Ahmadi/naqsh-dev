// A stack of bevelled metal plates follows the arch of Naqsh’s first letter.
// Render only when the angle or canvas dimensions change.
const vertex = `attribute vec2 point;
void main() { gl_Position = vec4(point, 0., 1.); }`
const fragment = `precision highp float;
uniform vec2 size;
uniform float angle;
mat2 rotation(float a) {return mat2(cos(a),-sin(a),sin(a),cos(a));}
vec3 model(vec3 p) {
  p.xy = rotation(.26) * p.xy;
  p.yz = rotation(.31) * p.yz;
  p.xz = rotation(angle) * p.xz;
  return p;
}
float plate(vec3 p) {
  float k = clamp(floor(p.z/.093+.5),-9.,9.);
  vec2 xy = rotation(k*.004) * (p.xy - vec2(k*.009,k*.004));
  float arch = abs(length(vec2(xy.x,max(xy.y,0.)))-.99)-.24;
  arch=max(arch,-xy.y-1.);
  vec2 d = vec2(arch,abs(p.z-k*.093)-.021);
  return length(max(d,0.))+min(max(d.x,d.y),0.)-.015;
}
float scene(vec3 p) { return plate(model(p)); }
vec3 normal(vec3 p) {
  vec2 d=vec2(.0015,0.);
  return normalize(vec3(scene(p+d.xyy)-scene(p-d.xyy),scene(p+d.yxy)-scene(p-d.yxy),scene(p+d.yyx)-scene(p-d.yyx)));
}
float lightBox(vec3 r,vec3 l,float width,float height) {
  l=normalize(l); vec3 right=normalize(cross(vec3(0.,1.,0.),l)), up=cross(l,right);
  float z=dot(r,l);vec2 plane=vec2(dot(r,right),dot(r,up))/max(.02,z);
  vec2 mask=1.-smoothstep(vec2(width,height)*.75,vec2(width,height)*1.25,abs(plane));
  return step(.05,z)*mask.x*mask.y;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*size)/size.y*3.4;
  vec3 ro=vec3(uv.x,uv.y+.07,5.);vec3 rd=vec3(0.,0.,-1.);
  float t=2.5; bool hit=false;
  for(int i=0;i<105;i++){float h=scene(ro+rd*t);if(h<.0019){hit=true;break;}t+=max(.0008,h*.86);if(t>7.2)break;}
  if(!hit){gl_FragColor=vec4(0.);return;}
  vec3 p=ro+rd*t,n=normal(p),r=normalize(reflect(rd,n)+.30*vec3(p.x,p.y,-.15*p.z));
  float k=floor(model(p).z/.093+.5);
  bool chrome=(k>=-6. && k<=-5.) || (k>=1. && k<=2.) || k==7.;
  vec3 base=chrome?vec3(.54,.58,.66):vec3(.82,.003,.068);
  float diff=.19+.56*max(dot(n,normalize(vec3(-.6,.9,.75))),0.);
  float sky=.13+.42*max(r.y,0.)+.05*cos(r.x*6.);
  vec3 reflection=vec3(sky*.88,sky*.89,sky);
  reflection+=vec3(1.6,1.52,1.5)*lightBox(r,vec3(-.7,.95,.8),.75,.7);
  reflection+=vec3(2.3,1.9,2.)*lightBox(r,vec3(.8,.45,.6),.105,1.15);
  reflection+=vec3(.95,.32,.55)*lightBox(r,vec3(.95,-.45,-.12),.33,.9);
  reflection+=vec3(.65,.73,1.)*lightBox(r,vec3(-.86,-.2,.6),.2,.95);
  float fres=pow(1.-max(n.z,0.),4.);
  float ao=clamp(.62+2.1*scene(p+n*.14),.55,1.);
  vec3 col=ao*(base*diff+reflection*mix(base,vec3(.98),.04+.57*fres));
  float diagonal=p.x*.82+p.y*.55;
  float band=(diagonal+.38)*3.0;
  float stripe=exp(-band*band);
  float shade=.61+.54*clamp(.52-p.x*.37+p.y*.26,0.,1.);
  col=col*shade+vec3(1.,.53,.69)*stripe*.28*max(n.z,0.)*ao;
  col=pow(col/(col+.72),vec3(.455));
  gl_FragColor=vec4(col,1.);
}`

function makeRenderer(canvas) {
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,powerPreference:'low-power'})
  if (!gl) return null
  const program=gl.createProgram()
  for (const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
    const shader=gl.createShader(type)
    gl.shaderSource(shader,source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) return null
    gl.attachShader(program,shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return null
  gl.useProgram(program)
  const buffer=gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  const location=gl.getAttribLocation(program,'point')
  gl.enableVertexAttribArray(location)
  gl.vertexAttribPointer(location,2,gl.FLOAT,false,0,0)
  const size=gl.getUniformLocation(program,'size'), angle=gl.getUniformLocation(program,'angle')
  return function draw(value) {
    gl.viewport(0,0,canvas.width,canvas.height)
    gl.uniform2f(size,canvas.width,canvas.height)
    gl.uniform1f(angle,(value+34)*Math.PI/180)
    gl.drawArrays(gl.TRIANGLES,0,3)
  }
}

// A vector drawing of the same laminated arch keeps the object interactive
// on devices without WebGL. All layers are drawn from back to front.
function flatRenderer(canvas) {
  const ctx=canvas.getContext('2d')
  if(!ctx) return null
  const arch=new Path2D('M-1.23 1V0a1.23 1.23 0 0 1 2.46 0V1H.75V0a.75.75 0 0 0-1.5 0V1Z')
  return function draw(value) {
    const yaw=(value+34)*Math.PI/180, c=Math.cos(yaw),s=Math.sin(yaw),unit=canvas.height*.27
    ctx.clearRect(0,0,canvas.width,canvas.height)
    ctx.save();ctx.translate(canvas.width*.5,canvas.height*.53);ctx.scale(unit,unit);ctx.rotate(-.20)
    for(let k=-9;k<=9;k++){
      const z=k*.093,chrome=[-6,-5,1,2,7].includes(k)
      ctx.save();ctx.transform(c,-.12*s,0,1,-s*z,z*.22);ctx.rotate(k*.004)
      const paint=ctx.createLinearGradient(-1.25,-1.15,1.15,.8)
      const colors=chrome?['#383644','#e5e3e7','#6e7382','#ccd4dc']:['#800d39','#ff99b6','#f52f6c','#790832']
      ;[0,.27,.58,1].forEach((stop,i)=>paint.addColorStop(stop,colors[i]))
      ctx.fillStyle=paint;ctx.fill(arch);ctx.strokeStyle=chrome?'#e3dce6':'#ff9cba';ctx.lineWidth=.012;ctx.stroke(arch);ctx.restore()
    }
    ctx.restore()
  }
}

export function mountImprint(stage,slider) {
  let canvas=stage.querySelector('canvas'), draw, pending=0, drag=null
  function chooseRenderer() {
    try { draw=makeRenderer(canvas) } catch { draw=null }
    if(!draw) {
      const fallback=canvas.cloneNode(false);canvas.replaceWith(fallback);canvas=fallback
      draw=flatRenderer(canvas)
    }
    if(!draw) { slider.disabled=true; return }
    stage.classList.add('is-ready')
    schedule()
  }
  function schedule(){
    if(pending || !draw) return
    pending=requestAnimationFrame(()=>{
      pending=0
      const width=Math.min(880,Math.round(stage.clientWidth*Math.min(devicePixelRatio||1,1.4)))
      if(!width)return
      const height=Math.round(width*.81)
      if(canvas.width!==width || canvas.height!==height){canvas.width=width;canvas.height=height}
      draw(Number(slider.value))
    })
  }
  const set=(value)=>{slider.value=String(Math.min(42,Math.max(-36,Math.round(value))));schedule()}
  slider.addEventListener('input',schedule)
  stage.addEventListener('pointerdown',e=>{
    if(e.button!==0 || !e.isPrimary)return
    drag={x:e.clientX,value:Number(slider.value)};stage.setPointerCapture(e.pointerId)
  })
  stage.addEventListener('pointermove',e=>{if(drag&&e.isPrimary)set(drag.value+(e.clientX-drag.x)*100/stage.clientWidth)})
  for(const type of ['pointerup','pointercancel','lostpointercapture']) stage.addEventListener(type,()=>{drag=null})
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();stage.classList.remove('is-ready');draw=null})
  canvas.addEventListener('webglcontextrestored',chooseRenderer)
  if('ResizeObserver' in window) new ResizeObserver(schedule).observe(stage)
  else window.addEventListener('resize',schedule)
  chooseRenderer()
}
