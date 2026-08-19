const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('show'));
}
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('show'));
});

document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name');
  const phone = data.get('phone');
  const service = data.get('service');
  const message = data.get('message') || 'لا توجد تفاصيل إضافية';
  const text =
`مرحباً EyeSecure، أريد طلب عرض سعر.
الاسم: ${name}
الهاتف: ${phone}
الخدمة: ${service}
التفاصيل: ${message}`;
  const url = `https://wa.me/249999510745?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, {threshold: .08});

document.querySelectorAll('.service-card,.solution,.project-card,.contact-form,.about-box').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  observer.observe(el);
});
