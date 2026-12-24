const sections = document.querySelectorAll('main section');
const links = document.querySelectorAll('nav a');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) links.forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id));
    });
  }, { rootMargin: '-5% 0px -55% 0px', threshold: 0 });
  sections.forEach(section => observer.observe(section));
}
