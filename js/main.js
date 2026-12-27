document.addEventListener('DOMContentLoaded', function () {
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', function () {
      const aberto = mobileMenu.classList.toggle('hidden') === false;
      mobileMenuButton.setAttribute('aria-expanded', String(aberto));
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');
        mobileMenuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }
  let quantidade = 0;
  let total = 0;
  const cartCount = document.getElementById('cart-count');
  const toast = document.getElementById('cart-toast');
  const resumo = document.getElementById('carrinho-resumo');
  let toastTimer;
  function formatar(valor) { return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); }
  function mostrarToast(mensagem) {
    if (!toast) return;
    toast.textContent = mensagem;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.add('hidden'); }, 3000);
  }
  document.querySelectorAll('.product-card').forEach(function (card) {
    const button = card.querySelector('.buy-button') || card.querySelector('button');
    const titulo = card.querySelector('h3');
    if (button && titulo) button.setAttribute('aria-label', 'Comprar ' + titulo.textContent.trim());
    card.addEventListener('mouseenter', function () { if (button) button.classList.remove('opacity-0'); });
    card.addEventListener('mouseleave', function () { if (button) button.classList.add('opacity-0'); });
    if (!button) return;
    button.addEventListener('click', function () {
      const precos = (card.textContent.match(/R\$\s*[\d.]+,\d{2}/g) || []).map(function (p) { return parseFloat(p.replace('R$', '').trim().replace(/\./g, '').replace(',', '.')); });
      const preco = precos.length ? Math.min.apply(null, precos) : 0;
      quantidade += 1;
      total += preco;
      if (cartCount) cartCount.textContent = String(quantidade);
      mostrarToast('Produto adicionado ao carrinho');
    });
  });
  const cartButton = document.getElementById('cart-button');
  if (cartButton) {
    cartButton.addEventListener('click', function (e) {
      e.preventDefault();
      if (!resumo) return;
      resumo.innerHTML = quantidade === 0 ? '<strong>Seu carrinho está vazio.</strong><br>Clique em Comprar em um produto para adicionar.' : '<strong>Resumo do carrinho</strong><br>Quantidade: ' + quantidade + '<br>Total: ' + formatar(total);
      resumo.classList.toggle('hidden');
    });
  }
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      const mensagem = document.getElementById('newsletter-message');
      if (emailInput && emailInput.value) {
        if (mensagem) { mensagem.textContent = 'Obrigada por se cadastrar! Você receberá nossas melhores ofertas em breve.'; mensagem.classList.remove('hidden'); }
        emailInput.value = '';
      }
    });
  }
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#' || targetId === '#carrinho-resumo') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) { e.preventDefault(); window.scrollTo({ top: targetElement.offsetTop - 80, behavior: 'smooth' }); }
    });
  });
});
