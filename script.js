// Background video on every page
document.querySelector('.hero video')?.remove();
const video = document.createElement('video');
video.className = 'back';
video.src = 'bg.mp4';
video.muted = video.loop = video.playsInline = true;
document.body.prepend(video);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});

// Floating lights
for (let i = 0; i < 25; i++) {
  const dot = document.createElement('span');
  dot.className = 'dot';
  const size = 3 + Math.random() * 7 + 'px';
  dot.style.cssText = `left:${Math.random() * 100}%;width:${size};height:${size};animation-duration:${10 + Math.random() * 15}s;animation-delay:-${Math.random() * 20}s`;
  document.body.append(dot);
}

// Slide in while scrolling
const watcher = new IntersectionObserver(items => items.forEach(i => {
  if (i.isIntersecting) i.target.classList.remove('hide');
}));
document.querySelectorAll('h2, .big, .me, .story, .stats div, .card, .work, li, form').forEach(el => {
  el.classList.add('reveal', 'hide');
  watcher.observe(el);
});

// Dark at the top, new colour as you scroll: green, blue, purple, teal, plum
const shades = ['#0d120f', '#0c2148', '#2b1255', '#053b3d', '#3d1242'];
const blocks = [...document.querySelectorAll('main > header, main > section, footer')];
function swap() {
  let current = 0;
  blocks.forEach((block, i) => {
    if (scrollY > 50 && block.getBoundingClientRect().top < innerHeight / 2) current = i;
  });
  document.documentElement.style.backgroundColor = shades[current % shades.length];
  video.style.opacity = current === 0 ? .4 : .15;
}
addEventListener('scroll', swap);
swap();

const me = document.querySelector('.me');
if (me) {
  const photos = ['photo.jpg'];
  ['photo2.jpg', 'photo3.jpg'].forEach(name => {
    const test = new Image();
    test.onload = () => photos.push(name);
    test.src = name;
  });
  let n = 0;
  setInterval(() => {
    if (photos.length < 2) return;
    me.classList.add('fade');
    setTimeout(() => {
      n = (n + 1) % photos.length;
      me.src = photos[n];
      me.classList.remove('fade');
    }, 600);
  }, 4000);
}