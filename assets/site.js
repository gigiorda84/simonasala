// Hero video: pause button, and no autoplay for people who prefer reduced motion
const video = document.querySelector('.hero video');
if (video) {
  const button = document.querySelector('.toggle');
  const draw = () => {
    button.setAttribute('aria-label', video.paused ? 'Avvia il video' : 'Metti in pausa il video');
    button.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${video.paused ? 'M4 2l10 6-10 6z' : 'M3 2h3v12H3zM10 2h3v12h-3z'}"/></svg>`;
  };
  button.hidden = false;
  button.onclick = () => (video.paused ? video.play() : video.pause());
  video.onplay = video.onpause = draw;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { video.autoplay = false; video.pause(); }
  draw();
}

// Galleries: arrows and full-screen view
const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
const box = document.createElement('dialog');
box.className = 'box';
box.setAttribute('aria-label', 'Fotografia ingrandita');
box.innerHTML = '<img alt=""><button class="p" aria-label="Foto precedente">←</button><button class="n" aria-label="Foto successiva">→</button><button class="x" aria-label="Chiudi">×</button>';
let links = [], at = 0;
const show = i => {
  at = (i + links.length) % links.length;
  const img = box.querySelector('img');
  img.src = links[at].href;
  img.alt = links[at].querySelector('img').alt;
};
document.querySelectorAll('.strip-wrap').forEach(wrap => {
  const strip = wrap.querySelector('.strip');
  const arrows = wrap.querySelector('.arrows');
  arrows.hidden = false;
  const [prev, next] = arrows.children;
  prev.onclick = () => strip.scrollBy({ left: -strip.clientWidth * .7, behavior: smooth });
  next.onclick = () => strip.scrollBy({ left: strip.clientWidth * .7, behavior: smooth });
  const all = [...strip.querySelectorAll('a')];
  all.forEach((a, i) => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); links = all; show(i); box.showModal();
  }));
});
if (document.querySelector('.strip')) {
  document.body.append(box);
  box.querySelector('.p').onclick = () => show(at - 1);
  box.querySelector('.n').onclick = () => show(at + 1);
  box.querySelector('.x').onclick = () => box.close();
  box.onclick = e => { if (e.target.matches('dialog,img')) box.close(); };
  box.onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };
}

// Only one sound at a time
const sounds = document.querySelectorAll('audio');
sounds.forEach(a => a.addEventListener('play', () => sounds.forEach(b => b !== a && b.pause())));
