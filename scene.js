(() => {
  "use strict";
  const hero = document.querySelector("#grove");
  const landscape = hero.querySelector(".landscape");
  const subject = hero.querySelector(".subject");
  const amber = hero.querySelector(".amber-light");
  const play = hero.querySelector(".play-scene");
  const focus = hero.querySelector(".focus-scene");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const air = hero.querySelector(".air").getContext("2d");
  const leaves = hero.querySelector(".leaves").getContext("2d");
  const clamp = v => Math.max(-1, Math.min(v, 1));
  let width, height, request = 0, lastFrame = 0, clock = 0;
  let visible = true, paused = motion.matches, inspecting = false;
  let x = 0, y = 0, targetX = 0, targetY = 0, drag = null;
  let renderDepth = null;

  // A shallow depth field, not a full orbit: move nearby features a little
  // more than the silhouette. The unwarped PNG stays available without WebGL.
  function depthLayer() {
    const canvas = hero.querySelector(".surface");
    const img = subject.querySelector("img");
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    function shader(type, source) {
      const stage = gl.createShader(type);
      gl.shaderSource(stage, source);
      gl.compileShader(stage);
      return stage;
    }
    const program = gl.createProgram();
    const vertex = `
      attribute vec2 point;
      varying vec2 uv;
      void main(){
        uv = point;
        gl_Position = vec4(point.x*2.-1., 1.-point.y*2., 0., 1.);
      }`;
    const fragment = `
      precision highp float;
      varying vec2 uv;
      uniform sampler2D image;
      uniform vec2 turn;
      uniform float gain;
      float shape(vec2 pt, vec2 c, vec2 r) {
        vec2 p = (pt - c) / r;
        return 1. - smoothstep(.0, 1., dot(p,p));
      }
      void main(){
        float head = shape(uv,vec2(.33,.23),vec2(.37,.26));
        float beak = shape(uv,vec2(.41,.294),vec2(.086,.092));
        float wing = shape(uv,vec2(.726,.41),vec2(.32,.33));
        vec2 sampleAt = uv - turn * (.6*head + .38*beak - .42*wing) * vec2(.03,.018);
        // Move the inner optics but keep the brass lens rims fixed.
        vec2 pupils = vec2(.051,.041);
        float eyes = shape(sampleAt, vec2(.296,.268),pupils) + shape(sampleAt, vec2(.46,.21),pupils);
        vec4 texel = texture2D(image, sampleAt - eyes * vec2(.009,.006) * turn);
        float sheen = shape(uv,vec2(.49,.34)+turn*vec2(.38,.19),vec2(.28,.5));
        texel.rgb *= 1. + gain * (.13*sheen - .025);
        texel.rgb += vec3(.035,.027,.012)*gain*sheen;
        gl_FragColor = texel;
      }`;
    gl.attachShader(program, shader(gl.VERTEX_SHADER,vertex));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER,fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const points = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, points);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0,0,1,0,0,1,1,1]), gl.STATIC_DRAW);
    const point = gl.getAttribLocation(program, "point");
    gl.enableVertexAttribArray(point);
    gl.vertexAttribPointer(point,2,gl.FLOAT,false,0,0);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    const turn = gl.getUniformLocation(program, "turn");
    const gain = gl.getUniformLocation(program, "gain");
    function upload() {
      const scale = Math.min(1, 1.4 * subject.clientWidth * devicePixelRatio / img.naturalWidth);
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
      if (gl.getError() !== gl.NO_ERROR) return;
      let lastX = 10, lastY = 10;
      renderDepth = (a,b) => {
        if (Math.abs(lastX-a)+Math.abs(lastY-b) < .006) return;
        lastX = a;
        lastY = b;
        gl.uniform2f(turn, a, b);
        gl.uniform1f(gain, Math.min(1,Math.hypot(a,b)*2));
        gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      };
      renderDepth(x,y);
      subject.classList.add("has-depth");
    }
    if (img.naturalWidth) upload();
    else img.addEventListener("load",upload,{once:true});
    canvas.addEventListener("webglcontextlost", () => {
      renderDepth = null;
      subject.classList.remove("has-depth");
    });
  }

  // Draw a veined fan once. Reuse the texture at different depths and angles.
  function ginkgo() {
    const tile = document.createElement("canvas");
    tile.width = tile.height = 120;
    const c = tile.getContext("2d");
    c.translate(60,61);
    const paint = c.createRadialGradient(1,22,2,0,16,71);
    paint.addColorStop(0,"#9d5220"); paint.addColorStop(.54,"#ec9d1d"); paint.addColorStop(1,"#ffe998");
    c.strokeStyle = "#ca7d15"; c.lineWidth=1.5;
    c.beginPath(); c.moveTo(0,12); c.quadraticCurveTo(-2,41,13,53); c.stroke();
    const leaf = new Path2D("M0 18 Q-8 7 -49 -1 Q-60 -9 -51 -19 Q-50 -29 -39 -30 Q-35 -40 -24 -38 Q-12 -47 -5 -41 L0 -19 L4 -40 Q10 -46 21 -39 Q37 -39 40 -30 Q55 -26 53 -15 Q62 -2 42 1 Q19 4 0 18Z");
    c.fillStyle = paint; c.fill(leaf); c.clip(leaf);
    c.strokeStyle="#fff4ad69"; c.lineWidth=.75;
    for(let i=-12;i<=12;i++){
      c.beginPath(); c.moveTo(0,17); c.quadraticCurveTo(i*1.6,-11,i*7,-54); c.stroke();
    }
    return tile;
  }
  const leaf = ginkgo();
  const flecks = Array.from({length:82}, () => ({
    x: Math.random(), y: Math.random(), r: .65+Math.random()*1.8, shift: Math.random()*6.28
  }));
  const fans = Array.from({length:14}, (_,i) => ({
    x: ((i*37+6)%101)/100, y: ((i*63+5)%105)/100,
    scale: i<3 ? 1.8-i*.27 : .24+Math.random()*.54,
    speed: .018+Math.random()*.034, phase:i*2.22
  }));
  function drawAir() {
    air.clearRect(0,0,width,height);
    leaves.clearRect(0,0,width,height);
    air.fillStyle = "#ffe09c";
    for(const f of flecks){
      const phi = f.shift+clock*.68;
      air.globalAlpha = .33 + Math.sin(phi*1.8)*.25;
      air.beginPath();
      air.arc(f.x*width+Math.cos(phi)*12-x*10,
        ((f.y+1-clock*.011%1)%1)*height+Math.sin(phi)*9-y*7, f.r,0,Math.PI*2);
      air.fill();
    }
    for(const f of fans) {
      const near = f.scale>1;
      const ctx = near ? leaves : air;
      const t = clock*f.speed+f.y;
      const size = Math.min(54,width*.065)*f.scale;
      const phi = f.phase+clock*.55;
      const px = f.x*width + Math.sin(phi*.61)*width*.08 + x*size*.55;
      const py = (t%1)* (height+2*size)-size + y*size*.4;
      ctx.save();
      ctx.translate(px,py);
      ctx.rotate(phi*.64+Math.cos(phi)*.75);
      ctx.scale(1,.22+.78*Math.abs(Math.cos(phi*.61)));
      ctx.globalAlpha = near ? .28 : .88;
      if (near) ctx.filter = "blur(" + (size*.055).toFixed(1) + "px)";
      ctx.drawImage(leaf,-size/2,-size/2,size,size);
      ctx.restore();
    }
  }
  function resize() {
    width = hero.clientWidth; height = hero.clientHeight;
    const dpr = Math.min(devicePixelRatio,1.5);
    for (const ctx of [air,leaves]) {
      ctx.canvas.width = Math.round(width*dpr);
      ctx.canvas.height = Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    drawAir();
  }
  function pose() {
    hero.style.setProperty("--orbit-x",x.toFixed(4));
    hero.style.setProperty("--orbit-y",y.toFixed(4));
    renderDepth?.(x,y);
  }
  function animate(now) {
    request = 0;
    if (!visible || paused || document.hidden) return;
    if (now-lastFrame >= 1000/36) {
      const elapsed = Math.min(.066,(now-lastFrame)/1000);
      clock += elapsed;
      lastFrame = now;
      const ease = 1-Math.exp(-elapsed*5.5);
      const dx = (targetX + Math.sin(clock*.46)*.084 - x)*ease;
      const dy = (targetY + Math.cos(clock*.75)*.137 - y)*ease;
      x += dx; y += dy;
      pose();
      amber.style.opacity = .38 + .29*Math.cos(clock*1.75);
      drawAir();
    }
    request = requestAnimationFrame(animate);
  }
  function sync() {
    const labels = designCopy[document.body.dataset.lang];
    const label = paused ? labels.play : labels.pause;
    play.setAttribute("aria-label",label);
    play.title = label;
    hero.classList.toggle("paused",paused);
    if (!request && visible && !paused && !document.hidden) request = requestAnimationFrame(animate);
  }
  function changeView(next) {
    inspecting = next;
    focus.setAttribute("aria-pressed",String(next));
    hero.classList.toggle("inspecting",next);
    hero.querySelector(".folio").inert = next;
    targetX = targetY = 0;
    if (paused) { x = y = 0; pose(); }
    if(next && scrollY > 0) window.scrollTo({top:0,behavior:motion.matches?"instant":"smooth"});
  }
  function aim(a,b) {
    targetX=clamp(a); targetY=clamp(b);
    if(paused && inspecting) { x=targetX; y=targetY; pose(); }
  }
  hero.addEventListener("pointermove", e => {
    if (drag) aim(drag.x+(e.clientX-drag.startX)/width*2.75,drag.y+(e.clientY-drag.startY)/height*2.75);
    else if (!paused && !inspecting && e.pointerType === "mouse")
      aim(2*e.clientX/width-1,2*(e.clientY-hero.getBoundingClientRect().top)/height-1);
  });
  hero.addEventListener("pointerleave", () => { if(!inspecting) aim(0,0); });
  landscape.addEventListener("pointerdown",e => {
    if(!inspecting || !e.isPrimary) return;
    landscape.setPointerCapture(e.pointerId);
    drag = {startX:e.clientX,startY:e.clientY,x:targetX,y:targetY};
  });
  landscape.addEventListener("lostpointercapture",()=>{ drag=null; });
  focus.addEventListener("click",()=>changeView(!inspecting));
  play.addEventListener("click",()=>{paused=!paused;sync();});
  document.addEventListener("keydown", e => {
    if(!inspecting || !visible) return;
    if(e.key==="Escape") { changeView(false); focus.focus({preventScroll:true}); }
    const move = {ArrowRight:[.2,0],ArrowLeft:[-.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}[e.key];
    if(move) { e.preventDefault(); aim(targetX+move[0],targetY+move[1]); }
  });
  function scrolled(){
    document.body.classList.toggle("over-grove",scrollY < 46);
    hero.style.setProperty("--scroll",paused ? 0 : Math.min(1,scrollY/height));
    if(inspecting && scrollY>height*.55) changeView(false);
  }
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(hero);
  new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:["data-lang"]});
  motion.addEventListener("change",()=>{paused=motion.matches;sync();});
  document.addEventListener("visibilitychange",sync);
  window.addEventListener("scroll",scrolled,{passive:true});
  resize(); scrolled(); sync();
  if (location.protocol !== "file:") depthLayer();
})();
