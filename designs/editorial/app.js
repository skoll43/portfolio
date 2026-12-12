Portfolio.mount((data, { escape: e, icon, photo, date, form }) => {
  const { perfil: person, interfaz: ui, contacto: contact } = data;
  const { secciones: labels, acciones: actions } = ui;
  const parts = person.nombre.trim().split(/\s+/);
  const initials = parts.map(word => word[0]).join('');
  const surname = parts.pop();
  const list = (items, template) => items.map(template).join('');
  const external = (href, label) =>
    `<a class="external" href="${e(href)}" target="_blank" rel="noopener noreferrer">${e(label)}${icon('external')}</a>`;
  const title = (key, number) =>
    `<h2><span class="small">(${String(number).padStart(2,'0')})</span>${e(labels[key])}</h2>`;
  const star = `<svg aria-hidden="true" viewBox="0 0 40 40" fill="currentColor">
    ${list(Array.from({length: 6}), (_,i) => `<rect x="17.7" width="4.6" height="40" transform="rotate(${30*i} 20 20)"/>`)}
  </svg>`;
  const globe = `<svg aria-hidden="true" class="globe" viewBox="-104 -104 208 208" fill="none">
    <g transform="rotate(29)">
      <circle r="98" fill="currentColor"/>
      <g stroke="var(--paper)" stroke-width="1.25">
        <circle r="91"/>
        ${list([29,55,75,87], r => `<ellipse rx="${r}" ry="91"/>`)}
        <path d="M0 -91V91 M-91 0H91"/>
        ${list([15,30,45,60,75], angle => {
          const phi = angle * Math.PI / 180;
          const x = 91 * Math.cos(phi), y = 91 * Math.sin(phi);
          return `<path d="M-${x} ${y}H${x} M-${x} -${y}H${x}"/>`;
        })}
      </g>
    </g>
  </svg>`;
  const logo = `<a class="logo" href="#inicio" aria-label="${e(labels.inicio)}">${star}${e(initials)}</a>`;
  const nav = ['sobreMi','experiencia','proyectos','formacion'];
  const social = `${external(contact.github, 'GitHub')}${external(contact.linkedin, 'LinkedIn')}`;

  document.title = person.nombre + ' · ' + person.titular;
  document.documentElement.lang = data.idioma;
  document.getElementById('app').innerHTML = `
    <header class="wrap" id="inicio">
      ${logo}
      <nav id="navegacion" aria-label="Principal">
        ${list(nav, key => `<a href="#${key}">${e(labels[key].split(' laboral')[0].split(' destacados')[0])}</a>`)}
      </nav>
      <a class="pill contact" href="#contacto">${e(labels.contacto)}${icon('external')}</a>
      <button type="button" aria-controls="navegacion" aria-expanded="false" aria-label="Menú">${icon('menu')}</button>
    </header>
    <main class="wrap">
      <section class="hero">
        <div class="intro">
          <span class="small location">${icon('location')}${e(person.ubicacion)}</span>
          <h1>${e(parts.join(' '))} <em>${e(surname)}</em></h1>
          <p class="role">${e(person.titular)}</p>
          <p class="intro-text">${e(person.presentacion)}</p>
          <div class="links">
            <a class="pill primary" href="#proyectos">${e(actions.proyectos)}${icon('arrow')}</a>
            ${social}
          </div>
        </div>
        <figure>
          <img src="${e(photo)}" alt="${e(person.foto.alt)}" width="734" height="980" fetchpriority="high">
          ${globe}
        </figure>
      </section>
      <section class="spread" id="sobreMi">
        ${title('sobreMi', 1)}
        <div class="story">${list(person.sobreMi, line => `<p>${e(line)}</p>`)}</div>
      </section>
      <section class="spread" id="experiencia">
        ${title('experiencia', 2)}
        <div>
          ${list(data.experiencia, entry => `
            <details>
              <summary>
                <span class="small">${e(date(entry.inicio))} — ${e(date(entry.fin))}</span>
                <span class="job">${e(entry.cargo)}</span>
                <span>${e(entry.organizacion)}</span>
              </summary>
              <p>${e(entry.tipo || entry.proyecto)} · ${e(entry.ubicacion)}</p>
              <ul>${list(entry.funciones, item => `<li>${e(item)}</li>`)}</ul>
            </details>`)}
        </div>
      </section>
      <section class="spread" id="proyectos">
        ${title('proyectos', 3)}
        <div>
          ${list(data.proyectos, project => `
            <article>
              <h3>${e(project.titulo)}</h3>
              <p>${e(project.descripcion)}</p>
              <p class="small">${e(project.tecnologias.join(' / '))}</p>
              ${external(project.url, actions.repositorio)}
            </article>`)}
        </div>
      </section>
      <section class="spread" id="habilidades">
        ${title('habilidades', 4)}
        <div class="skills">
          ${list(data.habilidades, skill => `
            <div><h3>${e(skill.categoria)}</h3><p>${e(skill.elementos.join(' · '))}</p></div>`)}
        </div>
      </section>
      <section class="spread" id="formacion">
        ${title('formacion', 5)}
        <div>
          ${list(data.formacion, study => `
            <article>
              <h3>${e(study.programa)}</h3>
              <p>${e(study.institucion)} ${study.inicio ? ' · ' + e(study.inicio) + ' – ' + e(study.fin) : ''}</p>
            </article>`)}
        </div>
      </section>
      <section class="spread" id="certificaciones">
        ${title('certificaciones', 6)}
        <div>
          ${list(data.certificaciones, cert => `
            <article>
              <span class="small">${e(cert.emisor)} · ${e(date(cert.fecha))}</span>
              <h3>${e(cert.nombre)}</h3>
              ${external(cert.url, actions.credencial)}
            </article>`)}
          ${list(data.enPreparacion, item => `
            <article>
              <span class="small">${e(labels.enPreparacion)}</span>
              <h3>${e(item.nombre)}</h3><p>${e(item.descripcion)}</p>
            </article>`)}
          ${external(contact.credly, actions.credly)}
        </div>
      </section>
    </main>
    <footer id="contacto">
      <div class="wrap">
        <div class="spread">
          ${title('contacto', 7)}
          <div>
            <p>${e(contact.invitacion)}</p>
            <a class="email" href="mailto:${e(contact.correo)}">${e(contact.correo)}${icon('external')}</a>
            <div class="links">${social}</div>
            ${form}
          </div>
        </div>
        <div class="bottom">${logo}<span>${e(ui.pie)}</span><a href="#inicio">${e(labels.inicio)} ↑</a></div>
      </div>
    </footer>`;

  const menu = document.querySelector('nav');
  const toggle = document.querySelector('header button');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML = icon(open ? 'close' : 'menu');
  }
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!event.composedPath().includes(toggle) && menu.classList.contains('open')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });
});
