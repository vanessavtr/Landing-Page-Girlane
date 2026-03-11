
function faleConosco() {
    window.location.href = 'https://wa.me/5512992439269';
}

function toggleFAQ(element) {
    const resposta = element.querySelector('.faq-resposta');
    resposta.style.display = resposta.style.display === 'block' ? 'none' : 'block';
}
