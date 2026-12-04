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

document.addEventListener('DOMContentLoaded', () => {
  const htmlEl = document.documentElement;

  // =========================================================
  // 1. MODAL DE AMPLIAÇÃO DE IMAGEM
  // =========================================================
  const modalImagem = document.getElementById('modalImagem');
  if (modalImagem) {
    modalImagem.addEventListener('show.bs.modal', (event) => {
      const botao = event.relatedTarget;
      if (!botao) return;

      const src = botao.getAttribute('data-img-src');
      const titulo = botao.getAttribute('data-img-titulo');
      const legenda = botao.getAttribute('data-img-legenda');

      const modalTitulo = document.getElementById('modalImagemTitulo');
      const modalFoto = document.getElementById('modalImagemFoto');
      const modalLegenda = document.getElementById('modalImagemLegenda');

      if (modalTitulo) modalTitulo.textContent = titulo || 'Documento Histórico';
      if (modalFoto) {
        modalFoto.src = src || '';
        modalFoto.alt = titulo || 'Imagem ampliada do acervo';
      }
      if (modalLegenda) modalLegenda.textContent = legenda || '';
    });
  }

  // =========================================================
  // 2. TEMAS DE LEITURA & ALTO CONTRASTE (WCAG)
  // =========================================================
  const btnTemaClaro = document.getElementById('btnTemaClaro');
  const btnTemaEscuro = document.getElementById('btnTemaEscuro');
  const switchAltoContraste = document.getElementById('switchAltoContraste');

  // Recupera preferências salvas
  let temaBase = localStorage.getItem('bt_tema_base') || 'claro';
  let altoContrasteAtivo = localStorage.getItem('bt_alto_contraste') === 'true';

  function aplicarVisualTema() {
    // Atualiza estado visual dos botões Claro / Escuro
    if (btnTemaClaro && btnTemaEscuro) {
      const isClaro = temaBase === 'claro';
      btnTemaClaro.classList.toggle('active', isClaro);
      btnTemaClaro.setAttribute('aria-pressed', String(isClaro));

      btnTemaEscuro.classList.toggle('active', !isClaro);
      btnTemaEscuro.setAttribute('aria-pressed', String(!isClaro));
    }

    if (switchAltoContraste) {
      switchAltoContraste.checked = altoContrasteAtivo;
    }

    // Alto contraste tem prioridade sobre claro/escuro
    if (altoContrasteAtivo) {
      htmlEl.setAttribute('data-tema', 'alto-contraste');
    } else if (temaBase === 'escuro') {
      htmlEl.setAttribute('data-tema', 'escuro');
    } else {
      htmlEl.removeAttribute('data-tema');
    }
  }

  if (btnTemaClaro) {
    btnTemaClaro.addEventListener('click', () => {
      temaBase = 'claro';
      altoContrasteAtivo = false; // Desativa alto contraste ao escolher tema normal
      localStorage.setItem('bt_tema_base', temaBase);
      localStorage.setItem('bt_alto_contraste', 'false');
      aplicarVisualTema();
    });
  }

  if (btnTemaEscuro) {
    btnTemaEscuro.addEventListener('click', () => {
      temaBase = 'escuro';
      altoContrasteAtivo = false;
      localStorage.setItem('bt_tema_base', temaBase);
      localStorage.setItem('bt_alto_contraste', 'false');
      aplicarVisualTema();
    });
  }

  if (switchAltoContraste) {
    switchAltoContraste.addEventListener('change', (e) => {
      altoContrasteAtivo = e.target.checked;
      localStorage.setItem('bt_alto_contraste', String(altoContrasteAtivo));
      aplicarVisualTema();
    });
  }

  // =========================================================
  // 3. CONTROLE DE TAMANHO DA FONTE (85% a 130%)
  // =========================================================
  const btnDiminuir = document.getElementById('btnFonteDiminuir');
  const btnPadrao = document.getElementById('btnFontePadrao');
  const btnAumentar = document.getElementById('btnFonteAumentar');
  const indicadorFonte = document.getElementById('indicadorFonte');

  let escalaFonte = parseInt(localStorage.getItem('bt_escala_fonte'), 10) || 100;
  const MIN_FONTE = 85;
  const MAX_FONTE = 130;
  const PASSO_FONTE = 5;

  function aplicarTamanhoFonte() {
    htmlEl.style.fontSize = `${escalaFonte}%`;
    if (indicadorFonte) {
      indicadorFonte.textContent = `${escalaFonte}%`;
    }
    localStorage.setItem('bt_escala_fonte', String(escalaFonte));

    // Desabilita botões nos limites para feedback acessível
    if (btnDiminuir) btnDiminuir.disabled = escalaFonte <= MIN_FONTE;
    if (btnAumentar) btnAumentar.disabled = escalaFonte >= MAX_FONTE;
  }

  if (btnDiminuir) {
    btnDiminuir.addEventListener('click', () => {
      if (escalaFonte > MIN_FONTE) {
        escalaFonte -= PASSO_FONTE;
        aplicarTamanhoFonte();
      }
    });
  }

  if (btnPadrao) {
    btnPadrao.addEventListener('click', () => {
      escalaFonte = 100;
      aplicarTamanhoFonte();
    });
  }

  if (btnAumentar) {
    btnAumentar.addEventListener('click', () => {
      if (escalaFonte < MAX_FONTE) {
        escalaFonte += PASSO_FONTE;
        aplicarTamanhoFonte();
      }
    });
  }

  // Inicializa tudo ao carregar a página
  aplicarVisualTema();
  aplicarTamanhoFonte();
});