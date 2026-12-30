import * as T from "three";

// Loaded separately so the first image and links never depend on a WebGL context.
export function mountDust(c: HTMLCanvasElement, gl: WebGL2RenderingContext) {
  let playing = false,
    visible = false,
    frame = 0,
    lastTime = 0;
  const pointer = new T.Vector2(0, 0);
  const renderer = new T.WebGLRenderer({
    canvas: c,
    context: gl,
    alpha: true,
    premultipliedAlpha: false,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 3);
  camera.position.z = 1;
  const geo = new T.BufferGeometry();
  const n = 210,
    values = new Float32Array(n * 3);
  for (let i = 0; i < values.length; i++) values[i] = Math.random();
  geo.setAttribute("position", new T.BufferAttribute(values, 3));
  const uniforms = {
    time: { value: 0 },
    focus: { value: new T.Vector2() },
    mobile: { value: 0 },
    ratio: { value: 1 },
  };
  const mat = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: T.AdditiveBlending,
    vertexShader: `
 uniform float time, mobile, ratio;
 uniform vec2 focus;
 varying float intensity;
 void main(){
 float z=position.z;
 float t=fract(position.y+time*(.017+.021*z));
 float a=position.x*6.283+time*.12;
 float radius=.06+.235*fract(17.*z);
 float x=mix(.72,.59,mobile)+radius*cos(a+5.4*t)*(1.+mobile*.43);
 x+=.035*sin(time*.35+z*50.);
 float y=.14+t*.84;
 vec2 pos=vec2(x,y)*2.-1.+focus*(z-.6)*.19;
 gl_Position=vec4(pos,0.,1.);
 float pulse=.5+.5*sin(z*90.+time*(.7+z));
 intensity=sin(3.14159*t)*(.32+.68*pulse);
 gl_PointSize=(2.+7.*z*z+9.*step(.96,z)*pulse)*ratio;
 }`,
    fragmentShader: `
 varying float intensity;
 void main(){
 vec2 s=abs(gl_PointCoord-.5)*2.;
 float d=length(s);
 float ray=pow(max(0.,1.-min(s.x,s.y)*13.),3.)*pow(max(0.,1.-d),2.);
 float v=exp(-18.*d*d)+.25*exp(-5.*d*d)+ray;
 gl_FragColor=vec4(1.,.66,.23,v*intensity);
 }`,
  });
  const dots = new T.Points(geo, mat);
  dots.frustumCulled = false;
  scene.add(dots);
  function resize() {
    const r = Math.min(devicePixelRatio, 1.5);
    renderer.setPixelRatio(r);
    renderer.setSize(c.clientWidth, c.clientHeight, false);
    uniforms.ratio.value = r;
    uniforms.mobile.value = innerWidth <= 900 ? 1 : 0;
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(c);
  function move(e: PointerEvent) {
    pointer.set((2 * e.clientX) / innerWidth - 1, 1 - (2 * e.clientY) / innerHeight);
  }
  window.addEventListener("pointermove", move, { passive: true });
  function loop(now: number) {
    if (!playing) return;
    if (now - lastTime > 32) {
      uniforms.time.value = now * 0.001;
      lastTime = now;
      uniforms.focus.value.lerp(pointer, 0.075);
      renderer.render(scene, camera);
    }
    frame = requestAnimationFrame(loop);
  }
  function state() {
    const run = visible && !document.hidden;
    if (run === playing) return;
    playing = run;
    if (run) frame = requestAnimationFrame(loop);
    else cancelAnimationFrame(frame);
  }
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    state();
  });
  visibility.observe(c);
  document.addEventListener("visibilitychange", state);
  return () => {
    playing = false;
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", move);
    document.removeEventListener("visibilitychange", state);
    observer.disconnect();
    visibility.disconnect();
    geo.dispose();
    mat.dispose();
    renderer.dispose();
  };
}
