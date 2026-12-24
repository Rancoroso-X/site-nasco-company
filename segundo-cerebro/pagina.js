// Segundo Cérebro by NASCO: menu do celular e formulário de pedido.

const ENDERECO_DA_GRAVACAO = 'https://script.google.com/macros/s/AKfycbxCbGIABpx8KpddpUFuAv7101S5bAbkrQzX1fuC3bwaEdTnZo9UwF8xVwDWz_IjqsHvVw/exec';
const NUMERO_DO_WHATSAPP = '5573999369600';
const TEMPO_MAXIMO_DA_GRAVACAO = 6000;

const CAMINHOS = {
  manual: { nome: 'Faça você mesmo', versao: 'pagina-manual', titulo: 'Comprar o manual' },
  feito: { nome: 'Feito com você', versao: 'pagina-feito-com-voce', titulo: 'Quero o meu' },
  empresa: { nome: 'Cérebro da empresa', versao: 'pagina-empresa', titulo: 'Falar sobre a minha empresa' },
};

/* ===== contagem de acessos (Umami): só o plano, nunca nome, telefone ou e-mail ===== */

function contarAcao(acao, caminho) {
  window.umami?.track(acao, { plano: (CAMINHOS[caminho] || CAMINHOS.feito).nome });
}

/* ===== movimento: preferências ===== */

window.__movimentoPronto = true;
const raiz = document.documentElement;
const comMovimento = raiz.classList.contains('com-movimento');
const CURVA_RAPIDA = 'cubic-bezier(.23, 1, .32, 1)';

function animar(elemento, quadros, opcoes) {
  if (!elemento.animate) return null;
  return elemento.animate(quadros, opcoes);
}

/* ===== menu do celular ===== */

const botaoAbrirMenu = document.querySelector('.botao-abrir-menu');
const folhaDoMenu = document.getElementById('folha-do-menu');
const veuDoMenu = document.querySelector('.veu-do-menu');
let menuAberto = false;

function abrirMenu() {
  menuAberto = true;
  folhaDoMenu.getAnimations?.().forEach((a) => a.cancel());
  veuDoMenu.getAnimations?.().forEach((a) => a.cancel());
  folhaDoMenu.hidden = false;
  veuDoMenu.hidden = false;
  botaoAbrirMenu.setAttribute('aria-expanded', 'true');
  botaoAbrirMenu.setAttribute('aria-label', 'Fechar menu');
  if (comMovimento) {
    folhaDoMenu.style.transformOrigin = 'top center';
    animar(folhaDoMenu, [{ opacity: 0, transform: 'translateY(-6px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: CURVA_RAPIDA });
    animar(veuDoMenu, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: CURVA_RAPIDA });
  }
}

function fecharMenu() {
  if (!menuAberto) return;
  menuAberto = false;
  botaoAbrirMenu.setAttribute('aria-expanded', 'false');
  botaoAbrirMenu.setAttribute('aria-label', 'Abrir menu');
  if (!comMovimento || !folhaDoMenu.animate) {
    folhaDoMenu.hidden = true;
    veuDoMenu.hidden = true;
    return;
  }
  const saida = animar(folhaDoMenu, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-4px)' }], { duration: 150, easing: 'cubic-bezier(.4, 0, 1, 1)', fill: 'forwards' });
  animar(veuDoMenu, [{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: 'linear', fill: 'forwards' });
  saida.onfinish = () => {
    if (menuAberto) return;
    folhaDoMenu.hidden = true;
    veuDoMenu.hidden = true;
    folhaDoMenu.getAnimations().forEach((a) => a.cancel());
    veuDoMenu.getAnimations().forEach((a) => a.cancel());
  };
}

botaoAbrirMenu.addEventListener('click', () => {
  if (menuAberto) fecharMenu();
  else abrirMenu();
});

folhaDoMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', fecharMenu));

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && menuAberto) {
    fecharMenu();
    botaoAbrirMenu.focus();
  }
});

document.addEventListener('click', (evento) => {
  if (!menuAberto) return;
  if (folhaDoMenu.contains(evento.target) || botaoAbrirMenu.contains(evento.target)) return;
  fecharMenu();
});

/* a pílula do menu ganha um pouco mais de fundo depois que a página rola */
const menuSuspenso = document.querySelector('.menu-suspenso');
function conferirRolagem() {
  menuSuspenso.classList.toggle('menu-rolado', window.scrollY > 40);
}
window.addEventListener('scroll', conferirRolagem, { passive: true });
conferirRolagem();

/* ===== formulário de pedido ===== */

const dialogo = document.getElementById('formulario-de-pedido');
const formulario = dialogo.querySelector('.campos-do-pedido');
const tituloDoFormulario = document.getElementById('titulo-do-formulario');
const confirmacao = dialogo.querySelector('.confirmacao-do-pedido');
const linkDoWhatsapp = dialogo.querySelector('.link-do-whatsapp');
const botaoEnviar = formulario.querySelector('.enviar-pedido');
let elementoQueAbriu = null;

function abrirFormularioDePedido(caminho, origem) {
  elementoQueAbriu = origem || null;
  contarAcao('Abriu o pedido', caminho);
  formulario.hidden = false;
  confirmacao.hidden = true;
  const escolha = formulario.querySelector(`input[name="caminho"][value="${caminho}"]`);
  if (escolha) escolha.checked = true;
  tituloDoFormulario.textContent = (CAMINHOS[caminho] || CAMINHOS.feito).titulo;
  fecharMenu();
  dialogo.getAnimations?.().forEach((a) => a.cancel());
  dialogo.showModal();
  formulario.querySelector('#campo-nome').focus();
  if (comMovimento) {
    animar(dialogo, [{ opacity: 0, transform: 'translateY(8px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: CURVA_RAPIDA });
    try {
      dialogo.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'linear', pseudoElement: '::backdrop' });
    } catch (erro) { /* navegador sem animação de ::backdrop: o fundo aparece direto */ }
  }
}

let fechandoDialogo = false;
function fecharFormularioDePedido() {
  if (!dialogo.open || fechandoDialogo) return;
  if (!comMovimento || !dialogo.animate) {
    dialogo.close();
    return;
  }
  fechandoDialogo = true;
  const saida = dialogo.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(4px) scale(.99)' }], { duration: 150, easing: 'cubic-bezier(.4, 0, 1, 1)', fill: 'forwards' });
  try {
    dialogo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: 'linear', fill: 'forwards', pseudoElement: '::backdrop' });
  } catch (erro) { /* idem */ }
  saida.onfinish = () => {
    dialogo.close();
    dialogo.getAnimations().forEach((a) => a.cancel());
    fechandoDialogo = false;
  };
}

// o Esc passa pela mesma saída animada
dialogo.addEventListener('cancel', (evento) => {
  evento.preventDefault();
  fecharFormularioDePedido();
});

dialogo.addEventListener('close', () => {
  if (elementoQueAbriu) elementoQueAbriu.focus();
});

document.querySelectorAll('.abrir-formulario-de-pedido').forEach((botao) => {
  botao.addEventListener('click', (evento) => {
    evento.preventDefault();
    abrirFormularioDePedido(botao.dataset.caminho || 'feito', botao);
  });
});

dialogo.querySelector('.fechar-formulario').addEventListener('click', fecharFormularioDePedido);

// toque fora da caixa (no fundo escurecido) fecha
dialogo.addEventListener('click', (evento) => {
  if (evento.target !== dialogo) return;
  const caixa = dialogo.getBoundingClientRect();
  const dentro = evento.clientX >= caixa.left && evento.clientX <= caixa.right && evento.clientY >= caixa.top && evento.clientY <= caixa.bottom;
  if (!dentro) fecharFormularioDePedido();
});

// foco preso dentro do diálogo
dialogo.addEventListener('keydown', (evento) => {
  if (evento.key !== 'Tab') return;
  const focaveis = [...dialogo.querySelectorAll('button, a[href], input')].filter((elemento) => elemento.offsetParent !== null && !elemento.disabled);
  if (!focaveis.length) return;
  const primeiro = focaveis[0];
  const ultimo = focaveis[focaveis.length - 1];
  if (evento.shiftKey && document.activeElement === primeiro) {
    evento.preventDefault();
    ultimo.focus();
  } else if (!evento.shiftKey && document.activeElement === ultimo) {
    evento.preventDefault();
    primeiro.focus();
  }
});

function somenteDigitos(texto) {
  return texto.replace(/\D/g, '');
}

function validarCampos(dados) {
  const erros = {};
  if (dados.nome.replace(/[^A-Za-zÀ-ÿ]/g, '').length < 2) erros.nome = 'Escreva o seu nome, com pelo menos 2 letras.';
  const digitos = somenteDigitos(dados.telefone);
  if (digitos.length < 10 || digitos.length > 13) erros.telefone = 'Coloque o WhatsApp com DDD, só números: de 10 a 13 dígitos.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(dados.email)) erros.email = 'Confira o e-mail: ele precisa ter o formato nome@dominio.com.';
  return erros;
}

function mostrarErros(erros) {
  ['nome', 'telefone', 'email'].forEach((campo) => {
    const entrada = formulario.querySelector(`[name="${campo}"]`);
    const mensagem = document.getElementById(`erro-${campo}`);
    if (erros[campo]) {
      entrada.setAttribute('aria-invalid', 'true');
      mensagem.textContent = erros[campo];
    } else {
      entrada.removeAttribute('aria-invalid');
      mensagem.textContent = '';
    }
  });
}

function montarLinkDoWhatsapp(nome, caminho) {
  const nomeDoCaminho = (CAMINHOS[caminho] || CAMINHOS.feito).nome;
  const mensagem = `Oi! Vim pela página do Segundo Cérebro. Meu nome é ${nome} e tenho interesse em: ${nomeDoCaminho}. Quero saber mais.`;
  return `https://wa.me/${NUMERO_DO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
}

function gravarNaPlanilha(dados, caminho) {
  const corpo = new URLSearchParams({
    ...window.origemDoLead(),
    site: 'Segundo Cérebro',
    interesse: (CAMINHOS[caminho] || CAMINHOS.feito).nome,
    site_da_empresa: formulario.site_da_empresa.value,
    nome: dados.nome,
    email: dados.email,
    telefone: somenteDigitos(dados.telefone),
    versao: (CAMINHOS[caminho] || CAMINHOS.feito).versao,
  });
  const gravacao = fetch(ENDERECO_DA_GRAVACAO, { method: 'POST', mode: 'no-cors', body: corpo });
  const limite = new Promise((resolver) => setTimeout(resolver, TEMPO_MAXIMO_DA_GRAVACAO));
  return Promise.race([gravacao, limite]).catch(() => null);
}

function lerDados() {
  return {
    nome: formulario.nome.value.trim(),
    telefone: formulario.telefone.value.trim(),
    email: formulario.email.value.trim(),
  };
}

['nome', 'telefone', 'email'].forEach((campo) => {
  formulario[campo].addEventListener('input', () => {
    if (formulario[campo].getAttribute('aria-invalid') !== 'true') return;
    const erros = validarCampos(lerDados());
    mostrarErros(Object.fromEntries(Object.entries(erros).filter(([nome]) => nome === campo || formulario[nome].getAttribute('aria-invalid') === 'true')));
  });
});

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const dados = lerDados();
  const erros = validarCampos(dados);
  mostrarErros(erros);
  const primeiroErro = ['nome', 'telefone', 'email'].find((campo) => erros[campo]);
  if (primeiroErro) {
    formulario[primeiroErro].focus();
    return;
  }

  const caminho = formulario.querySelector('input[name="caminho"]:checked')?.value || 'feito';
  const link = montarLinkDoWhatsapp(dados.nome, caminho);

  // abre a aba já no clique, para o navegador não bloquear; o endereço entra depois da gravação
  const janelaDoWhatsapp = window.open('', '_blank');
  botaoEnviar.disabled = true;
  botaoEnviar.textContent = 'Enviando...';

  await gravarNaPlanilha(dados, caminho);
  contarAcao('Enviou o pedido', caminho);

  if (janelaDoWhatsapp && !janelaDoWhatsapp.closed) {
    janelaDoWhatsapp.opener = null;
    janelaDoWhatsapp.location.href = link;
  }

  linkDoWhatsapp.href = link;
  formulario.hidden = true;
  confirmacao.hidden = false;
  botaoEnviar.disabled = false;
  botaoEnviar.textContent = 'Enviar pedido';
  formulario.reset();
  linkDoWhatsapp.focus();
});

/* ===== movimento da página ===== */

// 1. momento focal: a consulta encenada na abertura, uma vez, ao carregar
const pecaDaAbertura = document.querySelector('.peca-da-abertura');
// a pergunta aparece já na carga; o resto da consulta espera a janela ficar à vista
let instanteDaPergunta = performance.now();
function encenarPergunta() {
  instanteDaPergunta = performance.now();
  requestAnimationFrame(() => requestAnimationFrame(() => pecaDaAbertura.classList.add('pergunta-encenada')));
}
function encenarConsulta() {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (performance.now() - instanteDaPergunta > 550) pecaDaAbertura.classList.add('consulta-tardia');
    pecaDaAbertura.classList.add('consulta-encenada');
  }));
}
// a consulta começa quando a janela está quase toda à vista (no celular ela nasce perto da dobra)
function encenarQuandoAJanelaAparecer() {
  const janelaDaAbertura = document.querySelector('.janela-da-abertura');
  if (!('IntersectionObserver' in window) || !janelaDaAbertura) {
    encenarConsulta();
    return;
  }
  const observadorDaJanela = new IntersectionObserver((entradas) => {
    if (!entradas.some((entrada) => entrada.isIntersecting)) return;
    observadorDaJanela.disconnect();
    encenarConsulta();
  }, { threshold: 0.85 });
  observadorDaJanela.observe(janelaDaAbertura);
}
// ?captura-do-movimento serve só à ferramenta de conferência: a sequência espera o primeiro clique
if (new URLSearchParams(location.search).has('captura-do-movimento')) {
  document.addEventListener('click', () => {
    encenarPergunta();
    encenarQuandoAJanelaAparecer();
  }, { once: true });
} else {
  encenarPergunta();
  encenarQuandoAJanelaAparecer();
}

// 2. continuidade: cada sequência roda uma vez, quando a seção entra na tela
if (comMovimento && 'IntersectionObserver' in window) {
  // o grafo grande desenha as linhas: cada traço começa escondido pelo próprio comprimento
  const grafoGrande = document.querySelector('.figura-do-grafo-grande');
  const linhasDoGrafo = [...grafoGrande.querySelectorAll('svg:not([style*="display: none"]) line')].filter((linha) => linha.getClientRects().length);
  const menorX = Math.min(...linhasDoGrafo.map((linha) => Math.min(linha.x1.baseVal.value, linha.x2.baseVal.value)));
  const maiorX = Math.max(...linhasDoGrafo.map((linha) => Math.max(linha.x1.baseVal.value, linha.x2.baseVal.value)));
  linhasDoGrafo.forEach((linha) => {
    const comprimento = Math.ceil(linha.getTotalLength()) + 1;
    const posicao = (Math.min(linha.x1.baseVal.value, linha.x2.baseVal.value) - menorX) / Math.max(1, maiorX - menorX);
    linha.style.strokeDasharray = `${comprimento}`;
    linha.style.strokeDashoffset = `${comprimento}`;
    linha.style.transitionDelay = `${Math.round(posicao * 400)}ms`;
  });

  const aoEntrar = {
    '.chat-que-esquece': (elemento) => elemento.classList.add('encenada'),
    '.linha-do-tempo': (elemento) => elemento.classList.add('encenada'),
    '.cena-da-resposta': (elemento) => elemento.classList.add('encenada'),
    '.tres-momentos': (elemento) => elemento.classList.add('encenada'),
    '.figura-do-grafo-grande': (elemento) => {
      elemento.classList.add('encenada');
      requestAnimationFrame(() => linhasDoGrafo.forEach((linha) => { linha.style.strokeDashoffset = '0'; }));
      setTimeout(() => linhasDoGrafo.forEach((linha) => {
        linha.style.strokeDasharray = '';
        linha.style.strokeDashoffset = '';
        linha.style.transitionDelay = '';
      }), 1300);
    },
  };

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      const seletor = Object.keys(aoEntrar).find((chave) => entrada.target.matches(chave));
      aoEntrar[seletor](entrada.target);
      observador.unobserve(entrada.target);
    });
  }, { threshold: 0.3 });

  Object.keys(aoEntrar).forEach((seletor) => document.querySelectorAll(seletor).forEach((elemento) => observador.observe(elemento)));
}
