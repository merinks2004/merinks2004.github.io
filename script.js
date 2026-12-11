addEventListener('pointermove', e => {
  document.body.style.setProperty('--x', e.clientX + 'px');
  document.body.style.setProperty('--y', e.clientY + 'px');
});
const watcher = new IntersectionObserver(items => items.forEach(i => {
  if (i.isIntersecting) i.target.classList.remove('hide');
}));
document.querySelectorAll('.reveal').forEach(el => { el.classList.add('hide'); watcher.observe(el); });
const form = document.getElementById('f');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('n').value;
  const msg = document.getElementById('m').value;
  location.href = 'mailto:merinbt85@gmail.com?subject=' + encodeURIComponent('Project enquiry from ' + name) + '&body=' + encodeURIComponent(msg);
});
