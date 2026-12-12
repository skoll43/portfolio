Portfolio.mount((data, { escape: esc, icon, date, form }) => {
  const { perfil, contacto, interfaz: { secciones, acciones } } = data;
  const names = perfil.nombre.split(' ');
  const first = names.slice(0,-1).join(' ');
  const outside = 'target="_blank" rel="noopener noreferrer"';
  const tags = items => `<div class="tags">${items.map(it=>`<span>${esc(it)}</span>`).join('')}</div>`;
  const socials = `<div class="social">
    <a href="${esc(contacto.github)}" ${outside}>${icon('github')} GitHub</a>
    <a href="${esc(contacto.linkedin)}" ${outside}>${icon('linkedin')} LinkedIn</a>
  </div>`;
  const paragraphs = items => items.map(it=>`<p>${esc(it)}</p>`).join('');
  const navItems = ['inicio','sobreMi','experiencia','proyectos','habilidades','contacto'];
  const section = (id, index, content, className = 'split') => `
    <section id="${id}" class="wrap ${className}">
      <div><div class="line">0${index}</div><h2>${esc(secciones[id])}</h2></div>
      <div>${content}</div>
    </section>`;
  document.title = perfil.nombre + ' · ' + perfil.titular;
  document.getElementById('app').innerHTML = `
    <header><div class="wrap">
      <a class="logo" href="#inicio">
        <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" aria-hidden="true">
          <path stroke-width="4" stroke-linejoin="round" d="M15 4 5 10v19l14 8 16-9M25 4 15 10v13l5 3 14-8"/>
          <circle cx="34" cy="18" r="3.5" fill="currentColor"/>
        </svg>
        ${esc(first)}
      </a>
      <button id="toggle" type="button" aria-controls="nav" aria-expanded="false" aria-label="Menú">${icon('menu')}</button>
      <nav id="nav">${navItems.map(id=>id==='contacto'
        ? `<a href="#contacto" class="btn">${esc(secciones.contacto)} ${icon('external')}</a>`
        : `<a href="#${id}">${esc(secciones[id].split(' ').slice(0,id==='sobreMi'?2:1).join(' '))}</a>`
      ).join('')}</nav>
    </div></header>
    <main>
      <section class="hero" id="inicio"><div class="wrap">
        <div class="copy">
          <div class="meta">${icon('location')} ${esc(perfil.ubicacion)}</div>
          <h1>${esc(first)}<br>${esc(names.at(-1))}<span>.</span></h1>
          <p class="role">${esc(perfil.titular)}</p>
          <p class="intro">${esc(perfil.presentacion)}</p>
          <div class="actions">
            <a class="btn primary" href="#proyectos">${esc(acciones.proyectos)} ${icon('arrow')}</a>
            <a class="btn" href="mailto:${esc(contacto.correo)}">${icon('mail')} ${esc(acciones.contactar)}</a>
          </div>
          ${socials}
        </div>
        <div class="space" aria-hidden="true"><canvas></canvas></div>
      </div></section>
      ${section('sobreMi',1,paragraphs(perfil.sobreMi),'split about')}
      ${section('experiencia',2,data.experiencia.map(job=>`
        <article>
          <div class="period">${esc(date(job.inicio))} – ${esc(date(job.fin))}</div>
          <h3>${esc(job.cargo)}</h3>
          <p>${esc(job.organizacion)} · ${esc(job.ubicacion)}<br>${esc(job.tipo || job.proyecto || '')}</p>
          <ul>${job.funciones.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
        </article>`).join(''))}
      ${section('proyectos',3,`<div class="projects">${data.proyectos.map(project=>`
        <a class="project" href="${esc(project.url)}" ${outside} title="${esc(acciones.repositorio)}">
          <span class="inline">${icon('github')}${icon('external')}</span>
          <h3>${esc(project.titulo)}</h3>
          <p>${esc(project.descripcion)}</p>
          ${tags(project.tecnologias)}
        </a>`).join('')}</div>`, 'portfolio')}
      ${section('habilidades',4,data.habilidades.map(group=>`
        <article><h3>${esc(group.categoria)}</h3>${tags(group.elementos)}</article>`).join(''))}
      ${section('formacion',5,data.formacion.map(item=>`
        <article><h3>${esc(item.programa)}</h3><p>${esc(item.institucion)}${item.inicio ? ' · ' + esc(item.inicio) + ' – ' + esc(item.fin) : ''}</p></article>
      `).join(''))}
      ${section('certificaciones',6,data.certificaciones.map(cert=>`
        <article>
          <div class="period">${esc(cert.emisor)} · ${esc(date(cert.fecha))}</div>
          <h3>${esc(cert.nombre)}</h3>
          <a class="inline" href="${esc(cert.url)}" ${outside}>${esc(acciones.credencial)} ${icon('external')}</a>
        </article>`).join('') + data.enPreparacion.map(item=>`
        <article>
          <div class="period">${esc(secciones.enPreparacion)}</div>
          <h3>${esc(item.nombre)}</h3>
          <p>${esc(item.descripcion)}</p>
        </article>`).join('') + `<article><a class="inline" href="${esc(contacto.credly)}" ${outside}>${esc(acciones.credly)} ${icon('external')}</a></article>`)}
      ${section('contacto',7,`
        <p>${esc(contacto.invitacion)}</p>
        <a class="btn" href="mailto:${esc(contacto.correo)}">${icon('mail')}${esc(contacto.correo)}</a>
        ${socials}
        ${form}`, 'split contact')}
    </main>
    <footer class="wrap footer">${esc(perfil.nombre)} · ${esc(data.interfaz.pie)}
      <a class="inline" href="#inicio">${esc(secciones.inicio)} ${icon('arrow')}</a>
    </footer>`;

  const button = document.getElementById('toggle');
  const setOpen = open => {
    button.setAttribute('aria-expanded', String(open));
    button.innerHTML = icon(open ? 'close' : 'menu');
  };
  button.onclick = () => setOpen(button.getAttribute('aria-expanded')==='false');
  document.addEventListener('click', event => {
    if (!button.contains(event.target)) setOpen(false);
  }, true);
  document.addEventListener('keydown', event => {
    if (event.key==='Escape' && button.getAttribute('aria-expanded')==='true') {
      setOpen(false);
      button.focus();
    }
  });
  const links = Array.from(document.querySelectorAll('nav a'));
  const sections = links.map(link=>document.querySelector(link.hash));
  function currentLink() {
    const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
    const active = end ? links.length - 1 : sections.findLastIndex(el=>el.getBoundingClientRect().top < 130);
    links.forEach((link,i)=>i===active ? link.setAttribute('aria-current','location') : link.removeAttribute('aria-current'));
  }
  window.addEventListener('scroll',currentLink,{passive:true});
  currentLink();
  globe(document.querySelector('canvas'));
});

// Orthographic view of the Americas. Coastlines are intentionally schematic.
function globe(canvas) {
  const g = canvas.getContext('2d');
  if (!g) return;
  const base = document.createElement('canvas');
  const pen = base.getContext('2d');
  const rad = Math.PI/180, tau = Math.PI*2, R = 233;
  let seed;
  const random = () => (seed = seed * 16807 % 2147483647)/2147483647;
  const map = document.createElement('canvas');
  map.width = 1080;
  map.height = 540;
  const atlas = map.getContext('2d');
  atlas.setTransform(3,0,0,-3,540,270);
  atlas.fill(new Path2D(
    'M-78 8L-74 11 -71 12 -72 10 -68 12 -63 11 -60 8 -58 7 -52 4 -50 0 -48 -2 -42 -3 -35 -6 -35 -10 -39 -16 -40 -21 -44 -23 -48 -25 -49 -29 -55 -34 -58 -35 -57 -39 -62 -41 -65 -46 -68 -50 -65 -54 -70 -55 -76 -52 -74 -47 -76 -45 -73 -41 -72 -32 -70 -24 -71 -18 -77 -12 -81 -4 -80 0 -77 4Z '+
    'M-78 8L-83 9 -84 11 -86 15 -89 16 -87 21 -91 21 -91 19 -95 18 -98 20 -98 26 -94 29 -89 29 -86 30 -83 28 -81 25 -80 27 -81 31 -76 35 -75 39 -69 42 -66 45 -60 46 -66 49 -58 52 -61 57 -65 60 -69 58 -77 62 -79 59 -78 52 -82 54 -86 55 -94 59 -89 64 -80 64 -75 69 -100 72 -125 70 -150 71 -159 62 -140 60 -132 55 -123 49 -124 43 -122 37 -117 33 -110 24 -113 30 -107 24 -105 20 -97 16 -90 14 -85 10 -82 8Z '+
    'M-52 60L-46 60 -39 65 -23 70 -19 78 -28 83 -52 82 -72 79 -59 73Z M-85 22L-80 23 -74 20 -77 20Z M-74 20L-68 19 -72 18Z M-58 48L-52 47 -56 52Z M-24 64L-18 66 -14 65 -19 63Z '+
    'M-6 35L-10 30 -16 23 -17 15 -14 10 -8 5 2 6 9 4 9 -2 13 -10 12 -18 18 -33 24 -34 33 -26 35 -18 40 -15 42 0 50 9 52 12 43 12 34 29 22 32 14 31 10 37 5 36Z '+
    'M-9 37L-9 43 -2 44 -4 48 2 51 9 54 8 58 5 60 16 68 22 71 38 69 50 60 35 42 24 39 19 43 14 45 17 40 16 38 12 42 6 44 3 42 -1 37Z M-6 50L1 51 0 54 -5 58 -7 57 -4 54Z M-10 52L-6 55 -7 52Z'
  ));
  const land = atlas.getImageData(0,0,1080,540).data;
  function project(lon,lat) {
    const a = (lon + 50) * rad, b = lat * rad;
    const x = Math.cos(b) * Math.sin(a), y = -Math.sin(b);
    return [R*(x*.974+y*.225), R*(y*.974-x*.225), Math.cos(b)*Math.cos(a)];
  }
  function dot(c,x,y,r,color) {
    c.beginPath(); c.arc(x,y,r,0,tau); c.fillStyle=color; c.fill();
  }
  function flare(c,x,y,r) {
    const shade = c.createRadialGradient(x,y,0,x,y,r);
    shade.addColorStop(0,'#e4fffe');
    shade.addColorStop(.1,'#4cffeee8');
    shade.addColorStop(.28,'#13ece47d');
    shade.addColorStop(1,'#08cdf000');
    dot(c,x,y,r,shade);
  }
  function stroke(color,width) {
    pen.lineWidth=width; pen.strokeStyle=color; pen.stroke();
  }
  const hubs = [[-73,-37],[-46,-23],[-77,-12],[-74,5],[-58,-34],[-74,41],[-118,34],[-99,19],[-80,26],[-4,40],[-1,51],[-17,15],[3,6],[18,-34],[-61,-3],[-65,10],[-96,33],[-123,49],[-70,-17],[-35,-8],[-56,48],[-8,10],[15,54],[-81,9]].map(p=>project(...p));
  const routes = [[0,1],[0,2],[0,3],[0,4],[0,6],[0,19],[0,9],[1,5],[1,11],[1,13],[1,19],[1,14],[2,8],[2,18],[2,14],[3,5],[3,7],[3,9],[3,14],[3,15],[4,12],[4,18],[5,8],[5,9],[5,10],[5,16],[5,20],[6,5],[6,7],[6,16],[6,17],[7,8],[7,23],[8,15],[9,10],[9,11],[10,20],[10,22],[11,12],[11,19],[11,21],[12,13],[14,15],[14,19],[15,21],[16,17],[17,20],[18,14],[19,13],[21,22]].map(([i,j])=>{
    const [x,y] = hubs[i], [u,v] = hubs[j], d = Math.hypot(x-u,y-v);
    const h = d*.24;
    const cx=(x+u)*.55+(v-y)/d*h, cy=(y+v)*.55+(x-u)/d*h;
    return {x,y,cx,cy,u,v,d,i};
  });
  function draw() {
    seed=28;
    const size = Math.round(Math.min(1600,canvas.clientWidth * Math.max(1.8,devicePixelRatio)));
    if (!size || size===base.width) return;
    canvas.width=canvas.height=base.width=base.height=size;
    pen.setTransform(size/700,0,0,size/700,size/2,size/2);
    const sea = pen.createRadialGradient(0,0,0,0,0,345);
    sea.addColorStop(0,'#051d30'); sea.addColorStop(.5,'#052439'); sea.addColorStop(.66,'#07516b');
    sea.addColorStop(.675,'#157591'); sea.addColorStop(.68,'#0352708a'); sea.addColorStop(1,'#021c2d00');
    dot(pen,0,0,345,sea);
    pen.globalCompositeOperation='lighter';
    for(let i=0;i<1250;i++) {
      const a = random()*tau, r = 233 + 106*random()**2;
      dot(pen,r*Math.cos(a),r*Math.sin(a),random()*1.05,`rgba(52,201,249,${random()*.7})`);
    }
    for(let i=0;i<3;i++) {
      pen.beginPath(); pen.arc(0,0,R+i*15,0,tau);
      pen.setLineDash(i===1?[1,6]:[]); stroke(['#45deebbf','#3ac8e0ba','#3ac8e02e'][i],i===1?2:.7);
    }
    for(let i=0;i<2;i++) {
      pen.beginPath(); pen.ellipse(0,0,322-i*25,147+i*46,-.36+i*1.06,0,tau); stroke('#32e5f457',.8);
      const a=i===0?2.63:-.45, t=-.36+i*1.06;
      const x=(322-i*25)*Math.cos(a), y=(147+i*46)*Math.sin(a);
      flare(pen,x*Math.cos(t)-y*Math.sin(t),y*Math.cos(t)+x*Math.sin(t),10);
    }
    for(let i=-75;i<90;i+=15) {
      for(let meridian=0;meridian<2;meridian++) {
        pen.beginPath();
        for(let j=-90;j<=90;j+=2) {
          const [x,y]=project((meridian?i:j)-50,meridian?j:i);
          pen.lineTo(x,y);
        }
        stroke('#50dcff30',.58);
      }
    }
    for(let lat=-89;lat<89;lat+=.82) {
      const step=.82/Math.cos(lat*rad);
      for(let lon=-140+random()*step;lon<40;lon+=step) {
        const [x,y,z]=project(lon,lat);
        const index=Math.floor((90-lat)*3)*1080+Math.floor((lon+180)*3);
        if (land[4*index+3]>90) {
          dot(pen,x,y,(.86+random()*.57)*(.42+.58*Math.sqrt(z)),`rgba(37,218,238,${.34+random()*.56})`);
        } else if (random()<.32) dot(pen,x,y,.55,'#1ecef051');
      }
    }
    for(const {x,y,cx,cy,u,v,i} of routes) {
      pen.beginPath(); pen.moveTo(x,y); pen.quadraticCurveTo(cx,cy,u,v);
      stroke(i===0?'#67ffe5cf':'#47def38c',i===0?1.15:.89);
    }
    hubs.forEach(([x,y],i)=>{
      flare(pen,x,y,i===0?35:13+random()*9);
      dot(pen,x,y,i===0?4:2.3,'white');
      if(i===0) {
        pen.beginPath(); pen.arc(x,y,12,0,tau); stroke('#7effea',1.2);
        pen.beginPath(); pen.arc(x,y,19,0,tau); stroke('#7effea99',.7);
      }
    });
    paint(0);
  }
  function paint(time) {
    g.resetTransform();
    g.clearRect(0,0,canvas.width,canvas.height);
    g.drawImage(base,0,0);
    g.setTransform(canvas.width/700,0,0,canvas.height/700,canvas.width/2,canvas.height/2);
    routes.forEach(({x,y,cx,cy,u,v,d},i)=>{
      if(i%3) return;
      const t=(i*.157+time/(3000+d*8))%1, s=1-t;
      flare(g,s*s*x+2*s*t*cx+t*t*u,s*s*y+2*s*t*cy+t*t*v,6);
    });
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false, frame, previous = 0;
  function animate(time) {
    if(time - previous > 45) { paint(time); previous=time }
    frame=requestAnimationFrame(animate);
  }
  function update() {
    cancelAnimationFrame(frame);
    if (visible && !reduced.matches) frame=requestAnimationFrame(animate);
  }
  draw();
  new ResizeObserver(draw).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(canvas);
  reduced.addEventListener('change',update);
  canvas.addEventListener('pointermove', event=>{
    if (reduced.matches || event.pointerType!=='mouse') return;
    const x=event.offsetX/canvas.clientWidth-.5, y=event.offsetY/canvas.clientHeight-.5;
    canvas.style.transform=`perspective(950px) rotateX(${-y*12}deg) rotateY(${x*12}deg)`;
  });
  canvas.addEventListener('pointerleave',()=>{canvas.style.transform=''});
}
