// All paths are relative to this script, even when deployed under /portfolio/.
(() => {
  const base = new URL('../', document.currentScript.src);
  const entities = {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'};
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => entities[c]);
  const month = new Intl.DateTimeFormat('es-CL', {month:'short', year:'numeric'});
  function date(value) {
    if (!value) return 'Actualidad';
    const [y, m] = value.split('-');
    return m ? month.format(new Date(+y, +m - 1, 1)).replaceAll('.', '') : y;
  }
  const paths = {
    arrow: 'M4 12h16m-7-7 7 7-7 7',
    external: 'M5 19 19 5M6 5h13v13',
    close: 'M5 5l14 14M5 19 19 5',
    check: 'M4 12l5 5L20 6',
    chevron: 'M5 9l7 7 7-7',
    menu: 'M3 6h18M3 12h18M3 18h18',
    mail: 'M4 4.5h16q2 0 2 2v11q0 2-2 2H4q-2 0-2-2v-11q0-2 2-2Zm-2 2L12 13l10-6.5',
    location: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
    download:'M12 2v13M6 9l6 6 6-6M3 15v6h18v-6',
    print: 'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17.5 11h.5',
    sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
    moon:'M21 13A9 9 0 0 1 11 3a9.1 9.1 0 1 0 10 10Z',
    linkedin:'M4.3 2A2.3 2.3 0 1 0 4.3 6.6 2.3 2.3 0 1 0 4.3 2ZM2.3 8.4h4V22h-4ZM9 8.4h3.9v1.85c.54-1 1.9-2.2 4.06-2.2 4.2 0 5.04 2.57 5.04 6.18V22h-4.1v-6.95c0-1.66-.06-3.65-2.31-3.65-2.32 0-2.5 1.74-2.5 3.55V22H9Z',
    github:'M12 .9a11.4 11.4 0 0 0-3.6 22.21c.57.1.78-.24.78-.55v-2.14c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.7.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.54-.29-5.21-1.27-5.21-5.65 0-1.25.44-2.27 1.18-3.08-.12-.3-.51-1.46.11-3.04 0 0 .96-.31 3.14 1.17a10.89 10.89 0 0 1 5.72 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.58.23 2.74.11 3.04.74.81 1.18 1.83 1.18 3.08 0 4.39-2.68 5.35-5.23 5.64.41.35.78 1.05.78 2.12v3.15c0 .31.21.66.79.55A11.4 11.4 0 0 0 12 .9Z'
  };
  function icon(name) {
    const paint = ['github','linkedin'].includes(name) ? 'fill="currentColor" stroke="none"' :
      'fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" ${paint}><path d="${paths[name] || ''}"/></svg>`;
  }

  // Use the visitor's mail client. No form data is sent to a server.
  function contactForm(data) {
    const labels = data.interfaz.formulario;
    return `<form class="message-form" aria-label="${escape(labels.titulo)}">
      <div class="form-title">${escape(labels.titulo)}</div>
      <label class="short">${escape(labels.nombre)}<input name="nombre" autocomplete="name" maxlength="100" required></label>
      <label class="short">${escape(labels.correo)}<input name="correo" type="email" autocomplete="email" maxlength="200" required></label>
      <label>${escape(labels.empresa)}<input name="empresa" autocomplete="organization" maxlength="120"></label>
      <label>${escape(labels.mensaje)}<textarea name="mensaje" rows="4" maxlength="1200" required></textarea></label>
      <small>${escape(labels.aviso)}</small>
      <button type="submit">${escape(labels.enviar)}</button>
    </form>`;
  }

  function draft(event, data) {
    if (!event.target.matches('.message-form')) return;
    event.preventDefault();
    const values = new FormData(event.target);
    const name = values.get('nombre').trim();
    const subject = data.interfaz.secciones.contacto + ' · ' + name;
    const body = [values.get('mensaje').trim(), '', name, values.get('correo')];
    if (values.get('empresa').trim()) body.push(values.get('empresa').trim());
    location.href = 'mailto:' + data.contacto.correo + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(body.join('\r\n'));
  }

  function about({sobreMi, enlacesSobreMi = []}) {
    return sobreMi.map(text => {
      let remaining = text;
      let html = '';
      const links = enlacesSobreMi.filter(link => link.texto && link.url.startsWith('https://'))
        .sort((a, b) => text.indexOf(a.texto) - text.indexOf(b.texto));
      for (const {texto, url} of links) {
        const index = remaining.indexOf(texto);
        if (index < 0) continue;
        html += escape(remaining.slice(0, index)) +
          `<a class="about-link" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(texto)}</a>`;
        remaining = remaining.slice(index + texto.length);
      }
      return `<p>${html}${escape(remaining)}</p>`;
    }).join('');
  }

  async function mount(render) {
    try {
      const response = await fetch(new URL('data/portfolio.es.json', base));
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      const photo = new URL(data.perfil.foto.ruta, base).href;
      document.documentElement.lang = data.idioma;
      document.title = data.perfil.nombre + ' — ' + data.perfil.titular;
      document.addEventListener('submit', event => draft(event, data));
      await render(data, {escape, date, icon, photo, form: contactForm(data), about: about(data.perfil)});
      document.documentElement.dataset.ready = 'true';
    } catch (err) {
      console.error(err);
      const message = document.createElement('p');
      message.setAttribute('role', 'alert');
      message.style.cssText = 'padding:2rem;font:18px system-ui;color:#222;background:#fff';
      message.textContent = 'No se pudo cargar el portafolio. ';
      const retry = document.createElement('a');
      retry.href = location.href;
      retry.textContent = 'Volver a intentar';
      message.append(retry);
      document.body.replaceChildren(message);
    }
  }
  window.Portfolio = {mount};
})();
