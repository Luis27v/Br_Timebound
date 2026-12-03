const modalImagem = document.getElementById('modalImagem');

if (modalImagem) {
  modalImagem.addEventListener('show.bs.modal', (event) => {
    const botaoClicado = event.relatedTarget;
    if (!botaoClicado) return;

    const src = botaoClicado.getAttribute('data-img-src');
    const titulo = botaoClicado.getAttribute('data-img-titulo');
    const legenda = botaoClicado.getAttribute('data-img-legenda');
    const imgInterna = botaoClicado.querySelector('img');

    document.getElementById('modalImagemTitulo').textContent = titulo;
    document.getElementById('modalImagemLegenda').textContent = legenda;

    const fotoModal = document.getElementById('modalImagemFoto');
    fotoModal.src = src;
    fotoModal.alt = imgInterna ? imgInterna.alt : titulo;
  });
}