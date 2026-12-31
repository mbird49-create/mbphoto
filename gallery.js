// Opens album photos full screen. Without JavaScript, each link simply opens the image.
const shots = [...document.querySelectorAll('.shot')];
const box = document.querySelector('dialog');
const img = box.querySelector('img');
const label = box.querySelector('p');
let at = 0;

function show(i) {
  at = (i + shots.length) % shots.length;
  img.src = shots[at].href;
  img.alt = shots[at].querySelector('img').alt;
  label.textContent = `${shots[at].dataset.title}, ${at + 1} of ${shots.length}`;
}

shots.forEach((shot, i) => shot.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  show(i);
  box.showModal();
}));

box.addEventListener('click', e => {
  if (e.target.dataset.step) show(at + Number(e.target.dataset.step));
  else if (e.target !== img && !e.target.closest('.bar') || 'close' in e.target.dataset) box.close();
});
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') show(at + 1);
  if (e.key === 'ArrowLeft') show(at - 1);
});
