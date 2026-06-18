console.log("JavaScript is connected");
const hireButton = document.getElementById('hire-btn');
const contactSection = document.getElementById('contact');

hireButton.addEventListener('click', () => {
  contactSection.scrollIntoView({behavior:'smooth'}); 
});

const navLinks = document.querySelectorAll('nav a');

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();

    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    targetSection.scrollIntoView({ behavior: 'smooth' });
  });
});

const projects = [
  {
    title: 'Task Manager App',
    description: 'A React app for organizing daily tasks with drag-and-drop.'
  },
  {
    title: 'Weather Dashboard',
    description: 'Fetches live weather data from a public API.'
  },
  {
    title: 'Personal Blog',
    description: 'A Next.js blog with Markdown-powered posts.'
  }
];

const projectGrid = document.querySelector('.projects-grid');

projectGrid.innerHTML = projects
  .map((project) => `
    <div class="projects-card">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
    </div>
  `)
  .join('');