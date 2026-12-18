// Local wall clock, with an override for the current page only.
window.deskDaylight = (() => {
 const button=document.getElementById('daySwitch');
 const morning=new Image();
 let manual=false, day=false, loaded=false, renderer, pending, cache, cachedFrame=-1;
 let mix=0, transition=null;
 const backdrop=document.createElement('div');
 backdrop.id='sunBackdrop';
 backdrop.setAttribute('aria-hidden','true');
 document.querySelector('main').prepend(backdrop);
 function loadPlate(){
  if(!pending){
   morning.src='morning.webp';
   pending=morning.decode().then(()=>{loaded=true;cachedFrame=-1}).catch(()=>{pending=null});
  }
  return pending
 }
 function advance(now){
  if(!transition)return;
  const u=smooth(0,transition.duration,now-transition.start);
  mix=transition.from+(transition.to-transition.from)*u;
  backdrop.style.opacity=mix;
  if(u===1){transition=null;cache=null;cachedFrame=-1}
  refresh()
 }
 function localDay(){
  const h=new Date().getHours();
  return h>=6 && h<18
 }
 async function setMode(next,initial=false){
  day=next;
  const label=day?'Switch to night':'Switch to day';
  button.title=label;
  button.setAttribute('aria-label',label);
  if(day){
   backdrop.style.backgroundImage="url('morning.webp')";
   await loadPlate();
   if(!day)return
  }
  document.documentElement.classList.toggle('sunlit',day);
  if(initial || !window.ready){
   transition=null;
   mix=Number(day);backdrop.style.opacity=mix;return
  }
  transition={from:mix,to:Number(day),start:performance.now(),duration:still?320:1150};
  refresh()
 }
 function refresh(){previous=-1;dirty=true}
 function update(){
  if(!manual && localDay()!==day){setMode(localDay());refresh()}
 }
 setMode(localDay(),true);
 setInterval(update,30000);
 document.addEventListener('visibilitychange',update);
 window.addEventListener('pageshow',update);
 button.onclick=()=>{manual=true;setMode(!day);refresh()};
 // Moon centres and radii sampled in the 1916 x 1080 camera plane.
 const sunTrack=[[1426,209,42],[1427,208,42],[1429,208,42],[1429,207,43],[1430,205,43],[1431,204,43],[1433,203,43],[1434,202,43],[1436,201,43],[1437,200,43],[1438,199,43],[1439,198,44],[1440,198,43],[1441,197,44],[1443,195,44],[1444,194,44],[1446,194,44],[1447,193,44],[1448,192,44],[1449,191,44],[1451,190,44],[1452,190,44],[1453,189,45],[1454,188,45],[1456,188,45],[1457,187,45],[1458,186,45],[1459,186,45],[1461,185,45],[1462,185,45],[1463,184,45],[1465,184,45],[1466,184,46],[1467,184,46],[1469,184,46],[1470,184,46],[1471,184,46],[1474,184,47],[1474,185,46],[1476,186,46],[1477,187,47],[1478,187,47],[1480,189,47],[1481,190,47],[1483,191,47],[1484,192,47],[1486,194,47],[1488,196,47],[1489,198,47],[1491,200,48],[1493,202,47],[1495,204,48],[1496,207,48],[1498,210,48],[1500,213,47],[1502,216,48],[1504,219,48],[1506,222,48],[1508,225,49],[1510,229,49],[1512,234,49],[1514,238,49],[1517,242,49],[1519,247,49],[1521,252,49],[1522,256,49],[1525,261,49],[1528,267,49],[1529,271,49],[1532,277,49],[1534,283,49],[1536,289,49],[1538,295,49],[1540,302,49],[1541,308,49],[1544,315,50],[1546,322,50],[1549,328,50],[1550,335,50],[1552,343,49],[1553,351,49],[1555,358,50],[1557,366,50],[1558,374,51],[1560,382,50],[1561,390,50],[1563,399,51],[1565,408,51],[1566,417,51],[1567,425,51],[1568,434,52],[1570,443,52],[1571,452,52],[1573,460,52],[1574,469,52],[1575,476,52],[1577,484,52],[1577,489,53],[1578,495,53],[1579,499,53],[1580,503,53],[1580,505,53],[1581,507,53],[1581,508,52],[1594,514,37],[1523,597,28],[1524,582,38],[1524,563,38],[1522,543,38],[1521,519,38],[1518,499,37],[1518,475,38],[1514,453,37],[1511,428,38],[1509,403,37],[1510,379,36],[1507,355,36],[1505,334,37],[1505,329,37],[1504,337,39],[1502,315,39],[1501,297,39],[1502,279,38],[1502,258,38],[1501,249,39],[1501,231,39],[1502,223,39],[1502,207,39],[1501,199,38],[1499,194,39],[1499,182,39],[1500,170,39],[1499,167,39],[1499,160,39],[1500,155,39],[1498,159,40],[1499,153,39],[1500,157,40],[1499,152,39],[1497,153,39],[1497,150,39],[1499,152,39],[1498,153,39],[1496,150,39],[1495,149,39],[1494,152,39],[1494,152,39],[1493,152,39],[1492,158,39],[1489,161,39],[1491,153,39],[1492,152,39],[1490,158,39],[1490,157,39],[1489,160,39],[1490,156,39],[1493,151,39],[1492,152,39],[1492,152,39],[1491,152,39],[1491,153,39],[1492,152,38],[1490,152,38],[1490,152,38],[1490,152,38],[1491,150,38],[1490,152,38],[1490,151,38],[1489,153,38],[1489,151,38],[1489,149,38],[1488,149,38],[1488,148,38],[1488,148,38],[1488,149,38],[1488,150,38],[1488,151,38],[1487,150,38],[1488,148,38],[1488,151,38],[1488,146,38],[1487,147,38],[1487,149,38],[1487,151,38],[1487,150,38],[1487,150,38],[1487,152,38],[1487,156,39],[1487,158,39],[1488,156,38],[1488,155,38],[1488,154,38],[1488,160,39],[1488,158,38],[1488,158,38],[1490,159,39],[1490,156,39],[1490,157,39],[1490,155,38],[1490,155,38],[1491,154,38],[1491,155,38],[1491,155,38],[1491,154,38],[1491,151,38],[1491,148,38],[1492,148,38],[1491,153,38],[1491,151,38],[1491,151,38],[1491,149,38],[1491,151,38],[1491,150,38],[1491,154,38],[1492,156,39],[1491,157,39],[1492,156,38],[1492,157,38],[1492,156,38],[1493,157,39],[1493,156,38],[1493,158,39],[1493,158,39],[1493,159,39],[1493,156,39],[1493,161,39],[1493,159,39],[1493,157,39],[1493,158,39],[1494,157,39],[1494,156,39],[1494,157,39],[1494,156,39],[1494,156,39],[1494,155,39],[1495,156,39],[1496,157,39]];
 function createRenderer(){
  const canvas=document.createElement('canvas');
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false});
  if(!gl)return null;
  const program=gl.createProgram();
  function shader(type,source){
   const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
   gl.attachShader(program,s);gl.deleteShader(s)
  }
  shader(gl.VERTEX_SHADER,`#version 300 es
  out vec2 uv;
  void main(){
   vec2 p=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
   uv=vec2(p.x,1.-p.y);
   gl_Position=vec4(2.*p-1.,0.,1.);
  }`);
  shader(gl.FRAGMENT_SHADER,`#version 300 es
  precision highp float;
  uniform sampler2D src;
  uniform vec3 sun;
  uniform vec2 levels;
  uniform vec3 folders[3];
  in vec2 uv;
  out vec4 frag;
  void main(){
   vec3 c=texture(src,uv).rgb;
   vec2 p=uv*vec2(1916.,1080.);
   // Remove isolated star highlights on the sky without softening cloud edges.
   if(p.y<levels.x && c.r>.12){
    vec2 stepX=vec2(.0032,0.);
    vec3 left=texture(src,uv-stepX).rgb, right=texture(src,uv+stepX).rgb;
    vec3 nearSky=(left+right)*.5;
    if(min(left.b-left.r,right.b-right.r)>.18 && max(left.r,right.r)<.28)
     c=mix(c,nearSky,smoothstep(.06,.22,c.r-nearSky.r));
   }
   float blue=smoothstep(.055,.2,c.b-c.r)*smoothstep(.06,.25,c.b);
   float green=smoothstep(.02,.14,c.g-c.r)*smoothstep(-.1,.075,c.g-c.b);
   float horizon=1.-smoothstep(levels.x-42.,levels.x+54.,p.y);
   float hill=smoothstep(levels.y-66.,levels.y+65.,p.y);
   float l=dot(c,vec3(.24,.61,.15));
   vec3 warm=c*vec3(1.14,1.14,1.11)+vec3(.016,.016,.02);
   vec3 turf=mix(vec3(.022,.155,.09),vec3(.7,.95,.185),smoothstep(.05,.64,l));
   turf+=max(0.,l-.51)*vec3(1.,.68,1.);
   vec3 ridge=vec3(.07,.18,.185)+c*vec3(1.36,1.18,1.07);
   ridge=mix(ridge,turf,green*.78);
   vec3 sky=mix(vec3(.015,.48,.93),vec3(.78,.94,1.),smoothstep(.0,.55,l));
   sky+=vec3(.31,.18,.055)*smoothstep(.28,.56,l);
   vec3 landscape=mix(ridge,sky,horizon*smoothstep(.035,.23,c.b-c.g));
   landscape=mix(landscape,turf,max(hill*green,green*(.5+.5*horizon)));
   vec3 col=mix(warm,landscape,max(blue,green));
   for(int i=0;i<3;i++){
    vec2 offset=p-folders[i].xy;
    offset.y+=.17*offset.x;
    float distanceToFile=length(offset*vec2(1.,2.25))/folders[i].z;
    col=mix(col,warm,1.-smoothstep(.70,.85,distanceToFile));
   }
   vec2 d=(p-sun.xy)/sun.z;
   float r=length(d);
   float angle=atan(d.y,d.x);
   float ray=pow(abs(cos(angle*6.)),20.)+.45*pow(abs(sin(angle*11.)),17.);
   col=mix(col,vec3(1.,.91,.65),exp(-r*.55)*(.87+.43*ray));
   col+=vec3(.39,.25,.1)*exp(-r*.34);
   col=mix(col,vec3(1.,1.,1.),1.-smoothstep(.78,1.27,r));
   frag=vec4(col,1.);
  }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const files=gl.getUniformLocation(program,'folders[0]');
  const sun=gl.getUniformLocation(program,'sun'),levels=gl.getUniformLocation(program,'levels');
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  return (frame,im,n)=>{
   if(gl.isContextLost())return false;
   if(canvas.width!==im.naturalWidth){
    canvas.width=im.naturalWidth;canvas.height=im.naturalHeight;
    gl.viewport(0,0,canvas.width,canvas.height)
   }
   const [x,y,r]=sunTrack[n-52];
   const horizon=y+(n<157?275+smooth(70,145,n)*70:94+smooth(160,202,n)*49);
   const hill=n<157?809+380*smooth(70,135,n):y+282+92*smooth(197,260,n);
   gl.uniform3fv(files,regions[n]?regions[n].flatMap(f=>f.slice(0,3)):[-1,-1,.01,-1,-1,.01,-1,-1,.01]);
   gl.uniform3f(sun,x,y,r+9);gl.uniform2f(levels,horizon,hill);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
   gl.drawArrays(gl.TRIANGLES,0,3);
   frame.drawImage(canvas,0,0,1916,1080);
   return true
  }
 }
 // Crossfade at the current camera position, even while the visitor scrolls.
 function paint(im,n){
  if(mix<=0){frame.drawImage(im,0,0,1916,1080);return}
  if(mix>=1){renderDay(frame,im,n);return}
  if(!cache)cache=surface(1916,1080);
  if(cachedFrame!==n){
   renderDay(cache.getContext('2d'),im,n);
   cachedFrame=n
  }
  frame.drawImage(im,0,0,1916,1080);
  frame.save();frame.globalAlpha=mix;frame.drawImage(cache,0,0);frame.restore()
 }
 function renderDay(frame,im,n){
  const blend=loaded?smooth(281,288,n):0;
  if(blend<1){
   if(renderer===undefined){
    try{renderer=createRenderer()}catch(e){console.warn(e);renderer=null}
   }
   if(!renderer || !renderer(frame,im,n)){
    frame.save();frame.filter='brightness(185%) saturate(125%)';frame.drawImage(im,0,0,1916,1080);frame.restore()
   }
  }
  if(blend){
   const [x,y]=eyes[n],scale=1+.004*(1-blend);
   frame.save();frame.globalAlpha=blend;
   frame.drawImage(morning,x-698*scale,y-253*scale,1916*scale,1080*scale);
   frame.restore()
  }
 }
 function birds(n,t){
  if(!mix||still)return;
  const a=smooth(56,76,n)*(1-smooth(121,142,n))+smooth(218,250,n);
  if(!a)return;
  const desk=n>200;
  const u=(t*.047+.21)%1;
  const x=desk?1850-u*720:1840-u*890;
  const y=desk?105:175;
  ink.save();
  ink.globalAlpha=mix*a*.72*smooth(0,.12,u)*(1-smooth(.84,1,u));
  ink.fillStyle='#183854';
  for(const [i,dx,dy,s] of [[0,0,0,1],[1,48,-19,.74],[2,81,12,.86],[3,127,-24,.62],[4,147,3,.67]]){
   const phase=t*4.2+i*1.7;
   const h=4.4*Math.sin(phase)+2.2;
   ink.save();ink.translate(x+dx,y+dy+11*Math.sin(t*.48+i*.33)+1.6*Math.sin(phase));ink.scale(s,s);
   ink.beginPath();ink.moveTo(-13,-h);ink.quadraticCurveTo(-6,-h-3,0,0);
   ink.quadraticCurveTo(6,-h-3,13,-h);ink.quadraticCurveTo(5,1-h*.7,0,3);
   ink.quadraticCurveTo(-6,1-h*.7,-13,-h);ink.fill();ink.restore()
  }
  ink.restore()
 }
 return {get amount(){return mix},advance,paint,birds,ready:()=>day?loadPlate():Promise.resolve()}
})();
