const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  const category = button.dataset.filter;
  projects.forEach(project => { project.hidden = category !== 'all' && !project.dataset.categories.split(' ').includes(category); });
  const count = [...projects].filter(p => !p.hidden).length;
  const status = document.querySelector('#project-count');
  if(status) status.textContent = `${count} projects`;
}));
