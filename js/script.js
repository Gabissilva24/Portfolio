// script.js - minimal DOM interactions requested by the assignment

document.addEventListener('DOMContentLoaded', function(){
  // Theme toggle (light / dark)
  const btn = document.getElementById('themeToggle');
  btn.addEventListener('click', function(){
    document.body.classList.toggle('dark');
    btn.textContent = document.body.classList.contains('dark') ? 'Modo claro' : 'Modo escuro';
  });

  // Project modal - populate content dynamically
  const projectModal = document.getElementById('projectModal');
  const projectTitle = document.getElementById('projectTitle');
  const projectDesc = document.getElementById('projectDesc');
  const projectTech = document.getElementById('projectTech');

  document.querySelectorAll('.view-project').forEach(function(btn){
    btn.addEventListener('click', function(e){
      const card = e.target.closest('.project-card');
      const title = card.dataset.title;
      const desc = card.dataset.desc;
      const tech = card.dataset.tech;
      projectTitle.textContent = title;
      projectDesc.textContent = desc;
      projectTech.textContent = tech;
    });
  });

  // Simple contact form handler - minimal DOM manipulation
  const form = document.getElementById('contactForm');
  const alertBox = document.getElementById('formAlert');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    // Simple validation
    if(!name || !email || !message){
      showAlert('Preencha todos os campos', 'danger');
      return;
    }
    // Emulate sending
    showAlert('Mensagem enviada com sucesso — obrigado, ' + name + '!', 'success');
    form.reset();
  });

  function showAlert(text, type){
    alertBox.style.display = 'block';
    alertBox.className = 'alert alert-' + type;
    alertBox.textContent = text;
    setTimeout(()=>{ alertBox.style.display='none'; }, 4500);
  }
});
