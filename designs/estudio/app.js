/* The workstation and card illustrations share a three-ink palette. */
function drawing(viewBox, body, className = '') {
  return `<svg class="${className}" aria-hidden="true" viewBox="${viewBox}" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

function workstation() {
  const keys = Array.from({length: 4}, (_, row) =>
    Array.from({length: 11}, (_, col) => {
      if (row === 3 && col > 2 && col < 8) return '';
      return `<rect x="${col * 15}" y="${row * 12}" width="${row === 3 && col === 2 ? 87 : 12}" height="8" rx="1" />`;
    }).join('')
  ).join('');
  const vents = Array.from({length: 7}, (_, i) => `<path d="M${270 + i*6} ${208-i*3} v19" />`).join('');
  return drawing('0 0 430 408', `
    <g fill="currentColor">
      <path d="M33 156 Q51 154 54 129 Q56 154 74 156 Q57 159 54 181 Q52 159 33 156Z"/>
      <path d="M333 51 Q349 49 352 30 Q353 48 369 51 Q354 53 352 72 Q349 54 333 51Z"/>
    </g>
    <path d="M82 62 l-15 -21 M101 54 l-4 -22 M66 79 L45 69" stroke-width="5"/>
    <path d="M380 116h23m-11-12v23M24 272h17m-9-9v18"/>
    <path d="M103 291 Q90 291 87 281 L86 269 L268 211 L333 237 L383 253 Q395 258 381 265 L259 319 L209 304 L73 361 L7 345 L7 333 Z" fill="currentColor"/>
    <path d="M326 203C428 171 339 308 404 275C437 258 404 211 374 278C352 332 295 306 316 345" stroke-width="5"/>
    <path d="M115 227L285 218L311 239V264L241 298L115 277Z" fill="#aca79e"/>
    <path d="M123 245L244 261V298L115 277Z" fill="#fffae9"/>
    <path d="M96 82L176 53Q183 51 190 52L318 62Q331 63 331 75L332 225 Q332 233 325 236L248 275L96 114Z" fill="#bdb9ad"/>
    <path d="M96 82L176 53Q183 51 190 52L318 62Q323 62 326 65L250 96Z" fill="#fffae9"/>
    <g stroke-width="3">${vents}</g>
    <path d="M276 117l38-15m-38 23l38-16m-38 24l38-16m-38 24l38-16"/>
    <g transform="matrix(1 .105 0 1 85 80)">
      <rect width="172" height="179" rx="15" fill="#fffae9"/>
      <rect x="14" y="15" width="144" height="119" rx="14" fill="#bdb9ad"/>
      <rect x="21" y="23" width="134" height="108" rx="14" fill="currentColor"/>
      <g stroke="#fffae9" stroke-width="7">
        <path d="M65 54v15M108 54v15"/>
        <path d="M59 86q27 38 56 0"/>
      </g>
      <path d="M35 47q1-10 13-10" stroke="#fffae9"/>
      <path d="M87 153h65" stroke-width="7"/>
      <circle cx="142" cy="165" r="2" fill="currentColor"/>
      <rect x="19" y="147" width="16" height="15" rx="3" fill="var(--orange)"/>
    </g>
    <path d="M10 332L182 351L242 318V332L180 369L10 345Z" fill="#bdb9ad"/>
    <path d="M10 332L180 355V369L10 345Z" fill="#fffae9"/>
    <g transform="matrix(1 .135 -1 .56 71 297)">
      <rect width="171" height="61" rx="3" fill="#fffae9" stroke-width="4"/>
      <g transform="translate(5 8)" stroke-width="2.6" fill="#d4d1c7">${keys}</g>
    </g>
    <path d="M256 360Q263 342 304 339C329 334 345 341 338 347L294 370Q275 379 256 365Z" fill="currentColor"/>
    <path d="M256 359Q262 323 304 328Q328 332 324 348L290 368Q274 373 256 359Z" fill="#fffae9"/>
    <path d="M290 368Q286 355 301 347L321 338M275 334Q296 334 301 347M295 339L309 333"/>
  `, 'computer');
}

const accents = {
  proyectos: `<path fill="#fef9e9" d="M16 32V22Q16 18 21 18H47L56 28H104Q110 28 110 35V83H16Z"/>
    <path fill="#171715" d="M18 42L97 20L103 73L23 89Z"/>
    <path fill="#fef9e9" d="M23 41L88 13L105 65L32 88Z"/>
    <path fill="var(--purple)" d="M17 87L7 43Q6 39 12 39H90Q96 39 97 44L108 88Q109 93 104 93H24Q18 93 17 87Z"/>
    <path d="M47 58L38 66L50 75M72 58L84 66L76 75M65 53L57 79" stroke-width="4"/>`,
  experiencia: `<rect x="38" y="15" width="40" height="30" rx="7" stroke-width="8"/>
    <rect x="16" y="31" width="95" height="62" rx="8" fill="currentColor"/>
    <rect x="10" y="31" width="93" height="62" rx="8" fill="#fef9e9"/>
    <path d="M11 56Q50 74 102 55" />
    <rect x="47" y="56" width="19" height="16" rx="3" fill="var(--orange)"/>
    <path d="M26 33v27m62-27v27M26 80v12m62-12v12"/>`,
  habilidades: `<path d="M60 12L110 33L60 54L10 33Z" fill="#fef9e9"/>
    <path d="M10 33L60 54L110 33V46L60 68L10 46Z" fill="currentColor"/>
    <path d="M10 52L60 74L110 52V64L60 86L10 64Z" fill="#fef9e9"/>
    <path d="M10 71L60 93L110 71V81L60 103L10 81Z" fill="currentColor"/>
    <path d="M44 33h32M60 25v16"/>`
};

function star(sides, inside, radius) {
  const points = Array.from({length:sides*2}, (_, i) => {
    const angle = i*Math.PI/sides;
    const r = i % 2 ? inside : radius;
    return `${50 + r * Math.cos(angle)},${50 + r * Math.sin(angle)}`;
  });
  return `<polygon points="${points.join(' ')}"/>`;
}

Portfolio.mount((data, utils) => {
  const { escape: e, date, icon, photo } = utils;
  const { perfil: profile, interfaz: ui, contacto: contact } = data;
  const s = ui.secciones;
  const a = ui.acciones;
  const tags = items => `<div class="tags">${items.map(item => `<span>${e(item)}</span>`).join('')}</div>`;
  const link = (url, text) => `<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${text}${icon('external')}</a>`;
  const social = name => `<a href="${e(contact[name.toLowerCase()])}" aria-label="${name}" target="_blank" rel="noopener noreferrer">${icon(name.toLowerCase())}<span>${name}</span></a>`;
  const badge = drawing('0 0 100 100', `${star(15, 38, 47)}<path d="M40 37v9m20-9v9M33 56q17 24 34 0" stroke-width="5"/>`, 'sticker');
  const arrow = `<span class="go">${icon('external')}</span>`;
  const [first, ...rest] = profile.nombre.split(' ');
  const heroName = [first, ...rest.slice(0,-1)].join(' ');
  const tiles = [
    ['proyectos', data.proyectos[0]?.titulo],
    ['experiencia', data.experiencia[0]?.organizacion],
    ['habilidades', data.habilidades.map(group => group.categoria).filter(label => label.length < 14).slice(0,3).join(' · ')]
  ];
  const articles = (items, render) => items.map(item => `<article>${render(item)}</article>`).join('');
  const panels = {
    sobreMi: `<p>${e(profile.presentacion)}</p>${profile.sobreMi.map(text => `<p>${e(text)}</p>`).join('')}`,
    proyectos: articles(data.proyectos, p => `<h3>${e(p.titulo)}</h3><p>${e(p.descripcion)}</p>${tags(p.tecnologias)}${link(p.url, e(a.repositorio))}`),
    experiencia: articles(data.experiencia, job => `
      <small>${date(job.inicio)} – ${date(job.fin)} · ${e(job.ubicacion)}</small>
      <h3>${e(job.cargo)}</h3><b>${e(job.organizacion)}</b>
      <p>${e(job.tipo || job.proyecto || '')}</p>
      <ul>${job.funciones.map(f => `<li>${e(f)}</li>`).join('')}</ul>`),
    habilidades: articles(data.habilidades, group => `<h3>${e(group.categoria)}</h3>${tags(group.elementos)}`),
    formacion: articles(data.formacion, f => `<h3>${e(f.programa)}</h3>${e(f.institucion)} ${f.inicio ? ' · '+e(f.inicio)+' – '+e(f.fin) : ''}`),
    certificaciones: articles(data.certificaciones, c => `
      <small>${e(c.emisor)} · ${date(c.fecha)}</small><h3>${e(c.nombre)}</h3>${link(c.url,e(a.credencial))}`) +
      articles(data.enPreparacion, course => `<small>${e(s.enPreparacion)}</small><h3>${e(course.nombre)}</h3><p>${e(course.descripcion)}</p>`) + link(contact.credly,e(a.credly)),
    contacto: `<p>${e(contact.invitacion)}</p><a class="email" href="mailto:${e(contact.correo)}">${icon('mail')}${e(contact.correo)}</a>${utils.form}<p><small>${e(ui.pie)}</small></p>`
  };
  document.title = `${profile.nombre} · ${profile.titular}`;
  document.getElementById('app').innerHTML = `
    <header>
      <div class="wordmark">${drawing('0 0 100 100',star(10,20,47))}${e(heroName)}</div>
      <nav aria-label="Enlaces profesionales">
        ${social('GitHub')}${social('LinkedIn')}
        <button class="contact" data-panel="contacto">${e(s.contacto)}${icon('mail')}</button>
      </nav>
    </header>
    <main>
      <section class="hero">
        <span class="place">${icon('location')}${e(profile.ubicacion)}</span>
        <h1>${e(heroName)}<br>${e(rest.at(-1))}.</h1>
        <p>${e(profile.titular)}</p>
        ${workstation()}
      </section>
      <button class="portrait" data-panel="sobreMi">
        <img src="${e(photo)}" alt="${e(profile.foto.alt)}">
        ${badge}
        <span class="heading">${e(s.sobreMi)}${arrow}</span>
      </button>
      ${tiles.map(([key, teaser]) => `<button class="tile" data-panel="${key}">
        <span class="top">${drawing('0 0 120 110',accents[key],'art')}${arrow}</span>
        <span class="title">${e(s[key].split(' ')[0])}</span>
        <span class="teaser">${e(teaser || '')}</span></button>`).join('')}
      <div class="more">
        ${['formacion','certificaciones'].map(key => `<button data-panel="${key}" class="heading">${e(s[key])}${arrow}</button>`).join('')}
      </div>
    </main>
    <footer><span>© ${new Date().getFullYear()} ${e(profile.nombre)}</span><a href="mailto:${e(contact.correo)}">${e(contact.correo)}</a></footer>
    <dialog aria-labelledby="modal-title">
      <div class="bar"><h2 id="modal-title"></h2><button class="close" aria-label="Cerrar" autofocus>${icon('close')}</button></div>
      <div class="body"></div>
    </dialog>
  `;
  const modal = document.querySelector('dialog');
  document.querySelectorAll('button[data-panel]').forEach(button => {
    button.addEventListener('click', () => {
      const panel = button.dataset.panel;
      modal.dataset.panel = panel;
      modal.querySelector('h2').textContent = s[panel];
      modal.querySelector('.body').innerHTML = panels[panel];
      modal.showModal();
      modal.scrollTop = 0;
    });
  });
  modal.querySelector('.close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
});
