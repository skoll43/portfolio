Portfolio.mount((data, {escape: e, date, icon, photo, form, about }) => {
  const {perfil, contacto, interfaz} = data;
  const {secciones, acciones} = interfaz;
  const external = (url, label) =>
    `<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)}${icon('external')}</a>`;
  const mail = 'mailto:' + e(contacto.correo);
  const section = (id, content) => `<section id="${id}">
    <h2>${e(secciones[id])}</h2>${content}
  </section>`;
  const line = (title, text, end = '') => `
    <span class="entry"><strong>${e(title)}</strong><span>${e(text)}</span></span>${end}`;
  const period = (start, end) => `<span class="dates">${e(date(start))} – ${e(date(end))}</span>`;
  const disclosure = (summary, contents) => `<details>
    <summary>${summary}${icon('chevron')}</summary>
    <div class="expanded">${contents}</div>
  </details>`;
  const jobs = data.experiencia.map(job => disclosure(
    line(job.organizacion, job.cargo, period(job.inicio, job.fin)),
    `<p>${[job.tipo, job.proyecto, job.ubicacion].filter(Boolean).map(e).join(' · ')}</p>
     <ul>${job.funciones.map(task => `<li>${e(task)}</li>`).join('')}</ul>`
  )).join('');
  const projects = data.proyectos.map(project => disclosure(
    line(project.titulo, project.tecnologias.join(' · ')),
    `<p>${e(project.descripcion)}</p>${external(project.url, acciones.repositorio)}`
  )).join('');
  const studies = data.formacion.map(study =>
    `<div class="row">${line(study.programa, study.institucion, study.anio ? `<span class="dates">${e(study.anio)}</span>` : study.inicio ? period(study.inicio, study.fin) : '')}</div>`
  ).join('');
  const certificates = data.certificaciones.map(cert =>
    `<div class="row">${external(cert.url, cert.nombre)}<span class="dates">${e(date(cert.fecha))}</span></div>`
  ).join('');
  const preparation = data.enPreparacion.map(course =>
    disclosure(line(course.nombre, secciones.enPreparacion), e(course.descripcion))
  ).join('');
  const skills = data.habilidades.map(group =>
    `<div class="row">${line(group.categoria, group.elementos.join(' · '))}</div>`
  ).join('');

  document.getElementById('app').innerHTML = `
    <header>
      <div class="identity">
        <img src="${e(photo)}" alt="${e(perfil.foto.alt)}" width="80" height="80">
        <div><h1>${e(perfil.nombre)}</h1><p>${e(perfil.titular)}</p></div>
        <button type="button" id="theme" aria-label="Modo oscuro" aria-pressed="false">${icon('moon')}</button>
      </div>
      <p class="intro">${e(perfil.presentacion)}</p>
      <nav aria-label="Contacto profesional">
        <a href="${mail}">${icon('mail')}Correo</a>
        <a href="${e(contacto.github)}" target="_blank" rel="noopener noreferrer">${icon('github')}GitHub</a>
        <a href="${e(contacto.linkedin)}" target="_blank" rel="noopener noreferrer">${icon('linkedin')}LinkedIn</a>
        <span>${icon('location')}${e(perfil.ubicacion)}</span>
      </nav>
    </header>
    <main>
      ${section('experiencia', jobs)}
      ${section('proyectos', projects)}
      ${section('habilidades', skills)}
      ${section('formacion', studies)}
      ${section('certificaciones', certificates + preparation + external(contacto.credly, acciones.credly))}
      ${section('sobreMi', about)}
      ${section('contacto', `<p>${e(contacto.invitacion)}</p>
        <a href="${mail}">${e(contacto.correo)}${icon('external')}</a>
        ${disclosure(e(interfaz.formulario.titulo), form)}`)}
    </main>
    <footer><span>${e(interfaz.pie)}</span><a href="#app">${e(secciones.inicio)} ↑</a></footer>`;

  const theme = document.querySelector('#theme');
  theme.addEventListener('click', () => {
    const dark = document.documentElement.classList.toggle('dark');
    theme.setAttribute('aria-pressed', String(dark));
    theme.innerHTML = icon(dark ? 'sun' : 'moon');
  });
});
