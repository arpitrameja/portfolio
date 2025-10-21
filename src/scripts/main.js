// Main JS for loading components and projects
async function fetchText(path){
  const res = await fetch(path);
  return await res.text();
}

async function init(){
  // load components
  document.getElementById('header-placeholder').innerHTML = await fetchText('components/header.html');
  document.getElementById('footer-placeholder').innerHTML = await fetchText('components/footer.html');
  document.getElementById('hero').innerHTML = await fetchText('components/hero.html');
  document.getElementById('projects').innerHTML = await fetchText('components/projects.html');

  // load projects data
  try{
    const res = await fetch('data/projects.json');
    const projects = await res.json();
    const container = document.getElementById('projects-container');
    if(!projects || projects.length===0){
      container.innerHTML = '<div class="project-card"><p>No projects yet — I\'m learning and will add projects soon.</p></div>';
      return;
    }
    container.innerHTML = '';
    projects.forEach(p => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.innerHTML = `
        <h4>${p.title}</h4>
        <p class="lead">${p.description}</p>
        <p class="muted">Tech: ${p.technologies.join(', ')}</p>
        ${p.link?`<p><a href="${p.link}" target="_blank">Repo</a></p>`:''}
      `;
      container.appendChild(card);
    });
  }catch(e){
    console.warn('Could not load projects.json', e);
  }
}

document.addEventListener('DOMContentLoaded',init);
