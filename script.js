// ano atual no footer
document.querySelectorAll('#year').forEach(function(el) {
  el.textContent = new Date().getFullYear();
});

// menu hamburguer (mobile)
var menuToggle = document.getElementById('menuToggle');
var navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', function() {
    navLinks.classList.toggle('open');
  });

  document.addEventListener('click', function(e) {
    if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

// barras de habilidades
var bars = document.querySelectorAll('.skill-bar');
bars.forEach(function(bar) {
  var width = bar.getAttribute('data-width');
  setTimeout(function() {
    bar.style.width = width + '%';
  }, 300);
});

// validação do formulário de contato
var contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    var valid = true;

    var nome = document.getElementById('nome');
    var email = document.getElementById('email');
    var mensagem = document.getElementById('mensagem');

    // limpar erros
    document.querySelectorAll('.form-error').forEach(function(el) {
      el.textContent = '';
    });
    document.querySelectorAll('.error').forEach(function(el) {
      el.classList.remove('error');
    });

    // validar nome
    if (!nome.value.trim() || nome.value.trim().length < 2) {
      document.getElementById('erro-nome').textContent = 'Por favor, insira seu nome.';
      nome.classList.add('error');
      valid = false;
    }

    // validar email
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value)) {
      document.getElementById('erro-email').textContent = 'Por favor, insira um e-mail válido.';
      email.classList.add('error');
      valid = false;
    }

    // validar mensagem
    if (!mensagem.value.trim() || mensagem.value.trim().length < 10) {
      document.getElementById('erro-mensagem').textContent = 'A mensagem deve ter pelo menos 10 caracteres.';
      mensagem.classList.add('error');
      valid = false;
    }

    if (valid) {
      var successEl = document.getElementById('form-success');
      if (successEl) successEl.style.display = 'block';
      contactForm.reset();
      setTimeout(function() {
        if (successEl) successEl.style.display = 'none';
      }, 5000);
    }
  });

  // limpar erro ao digitar
  contactForm.querySelectorAll('input, textarea').forEach(function(el) {
    el.addEventListener('input', function() {
      el.classList.remove('error');
    });
  });
}
