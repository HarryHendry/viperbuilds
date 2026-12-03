const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}

const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project-card');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => {
    const active = filter === button;
    filter.classList.toggle('active', active);
    filter.setAttribute('aria-pressed', String(active));
  });
  const selected = button.dataset.filter;
  projects.forEach(project => {
    project.hidden = selected !== 'all' && project.dataset.category !== selected;
  });
}));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in-view'));
}

const backTop = document.querySelector('.back-top');
if (backTop) {
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const enquiryForm = document.querySelector('#enquiry-form');
if (enquiryForm) {
  const serviceSelect = document.querySelector('#enquiry-service');
  const enquiryStatus = document.querySelector('#enquiry-status');

  document.querySelectorAll('.service-select').forEach(link => {
    link.addEventListener('click', () => {
      if (serviceSelect && link.dataset.service) {
        serviceSelect.value = link.dataset.service;
      }
    });
  });

  enquiryForm.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(enquiryForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const service = String(formData.get('service') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const subject = `CreatewithHarry enquiry: ${service}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service}`,
      '',
      message
    ].join('\n');

    if (enquiryStatus) {
      enquiryStatus.textContent = 'Opening an email draft to harry@createwithharry.com. Nothing is sent until you send it.';
    }

    window.location.href = `mailto:harry@createwithharry.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
