const main = document.querySelector('main');
const openDesign = document.querySelector('#open');
const tabs = Array.from(document.querySelectorAll('nav a'));
const compare = document.querySelector('.compare');
const descriptions = [
  "Retrato en blanco y negro y tipografía clásica.",
  "Globo interactivo y conexiones animadas.",
  "Ilustraciones y fichas que se abren al pulsar.",
  "Una columna, enlaces directos y detalles desplegables."
];
const devices = document.querySelectorAll('.device button');
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';

function preview(tab) {
  const frame = document.createElement('iframe');
  frame.src = tab.hash.slice(1) + '/';
  frame.title = 'Portafolio · ' + tab.textContent;
  return frame;
}

// Keep the actual desktop or phone viewport inside each scaled thumbnail.
const size = new ResizeObserver(entries => {
  for (const entry of entries) {
    const frame = entry.target.firstElementChild;
    const {width, height} = entry.contentRect;
    const viewport = height > width ? 390 : 1280;
    if (!width || !height) continue;
    frame.style.width = viewport + 'px';
    frame.style.height = Math.ceil(height * viewport / width) + 'px';
    frame.style.transform = 'scale(' + width / viewport + ')';
  }
});

function card(tab, index) {
  const link = document.createElement('a');
  link.href = tab.hash;
  link.className = 'card';
  const title = document.createElement('span');
  title.className = 'label';
  title.innerHTML = `<small>0${index+1}</small><i></i>${tab.textContent}${arrow}`;
  const box = document.createElement('span');
  box.className = 'thumbnail';
  const frame = preview(tab);
  frame.inert = true;
  box.append(frame);
  const caption = document.createElement('span');
  caption.className = 'caption';
  caption.textContent = descriptions[index];
  link.append(title, box, caption);
  size.observe(box);
  return link;
}

function show() {
  const selected = [...tabs, compare].find(tab => location.hash === tab.hash) || compare;
  size.disconnect();
  document.querySelector('[aria-current]')?.removeAttribute('aria-current');
  selected.setAttribute('aria-current', 'page');
  openDesign.hidden = selected === compare;
  if (selected === compare) {
    main.className = 'gallery';
    main.replaceChildren(...tabs.map(card));
  } else {
    main.className = 'single';
    const frame = preview(selected);
    openDesign.href = frame.src;
    main.replaceChildren(frame);
  }
  main.scrollTop = 0;
}
devices.forEach(button => button.addEventListener('click', () => {
  document.body.classList.toggle('mobile', button.id === 'mobile');
  devices.forEach(other => other.setAttribute('aria-pressed', String(button === other)));
}));
window.addEventListener('hashchange', show);
show();
