const $ = s => document.querySelector(s);
const nav = $('#nav'), menu = $('#menu'), burger = $('#burger'), topBtn = $('#top');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

$('#year').textContent = new Date().getFullYear();

// Typing animation
const roles = ['Full Stack Python Developer', 'Web Development Enthusiast', 'Python Programmer', 'Future Software Engineer'];
let role = 0, len = 0, deleting = false;
function type() {
  len += deleting ? -1 : 1;
  $('#typed').textContent = roles[role].slice(0, len);
  let wait = deleting ? 40 : 80;
  if (!deleting && len === roles[role].length) { deleting = true; wait = 1400; }
  else if (deleting && len === 0) { deleting = false; role = (role + 1) % roles.length; wait = 300; }
  setTimeout(type, wait);
}
if (!reduced) type();

// Mobile menu
function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.matches('a')) setMenu(false); });

// Sticky nav, back to top, active link
const sections = [...document.querySelectorAll('main section')];
function onScroll() {
  nav.classList.toggle('scrolled', scrollY > 30);
  topBtn.classList.toggle('visible', scrollY > 500);
  let current = sections[0].id;
  sections.forEach(s => { if (s.getBoundingClientRect().top <= innerHeight * 0.35) current = s.id; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 5) current = 'contact';
  menu.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === '#' + current));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Scroll reveal (also starts the skill bars)
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); observer.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('show'));
}

// Hero parallax
const visual = $('#visual');
if (!reduced && matchMedia('(pointer: fine)').matches) {
  $('#home').addEventListener('mousemove', e => {
    visual.style.transform = `translate(${(e.clientX / innerWidth - 0.5) * 14}px, ${(e.clientY / innerHeight - 0.5) * 14}px)`;
  });
}

// Contact form: validate, then open the visitor's email app
const form = $('#form');
form.addEventListener('submit', e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const errors = {
    name: data.name.trim().length < 2 ? 'Enter your name.' : '',
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) ? '' : 'Enter a valid email address.',
    subject: data.subject.trim() ? '' : 'Enter a subject.',
    message: data.message.trim().length < 10 ? 'Write at least 10 characters.' : ''
  };
  for (const [key, msg] of Object.entries(errors)) {
    const label = form.elements[key].parentElement;
    label.classList.toggle('invalid', !!msg);
    label.querySelector('small').textContent = msg;
  }
  if (Object.values(errors).some(Boolean)) return;
  const body = `${data.message}\n\nFrom: ${data.name} (${data.email})`;
  location.href = `mailto:sreya27112007@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
  $('#status').textContent = 'Press send in your email app to deliver the message. If nothing opened, email sreya27112007@gmail.com.';
});
