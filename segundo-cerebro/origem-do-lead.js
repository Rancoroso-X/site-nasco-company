// Guarda de onde a pessoa veio (campanha, anúncio, parceiro ou site) enquanto a aba está aberta.
// Uso: origemDoLead() no envio do formulário e linkDoWhatsappComOrigem(numero, mensagem) nos botões.
// Site de saúde: não usar linkDoWhatsappComOrigem nem guardar gclid e fbclid.
(() => {
  const CAMPOS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'gclid', 'fbclid'];
  const CHAVE = 'origem-do-lead';

  function lerDaVisita() {
    const parametros = new URLSearchParams(location.search);
    const origem = { pagina_de_entrada: location.pathname };
    CAMPOS.forEach((campo) => { origem[campo] = (parametros.get(campo) || '').slice(0, 300); });
    const anterior = document.referrer ? new URL(document.referrer).hostname : '';
    origem.site_anterior = anterior === location.hostname ? '' : anterior;
    return origem;
  }

  let origem;
  try {
    origem = JSON.parse(sessionStorage.getItem(CHAVE));
    if (!origem) sessionStorage.setItem(CHAVE, JSON.stringify(origem = lerDaVisita()));
  } catch (erro) { origem = lerDaVisita(); }

  window.origemDoLead = () => ({ ...origem });
  window.linkDoWhatsappComOrigem = (numero, mensagem) => {
    const nome = [origem.utm_source || origem.site_anterior, origem.utm_campaign].filter(Boolean).join(', ');
    return `https://wa.me/${numero}?text=${encodeURIComponent(nome ? `${mensagem} (origem: ${nome})` : mensagem)}`;
  };
})();
