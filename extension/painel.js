'use strict';
const el = id => document.getElementById(id);
const msg = (key, ...values) => chrome.i18n.getMessage(key, values.map(String));
document.documentElement.lang = chrome.i18n.getUILanguage();
for (const key of ['outras','atual','protecao','aviso']) el(key).textContent = msg(key);
const estado = el('estado');
function erro() { estado.textContent = msg('erro'); }
async function abrir() {
  const {id:windowId} = await chrome.windows.getCurrent();
  const enviar = (acao, dados={}) => chrome.runtime.sendMessage({acao,windowId,...dados});
  const situacao = await enviar('estado');
  if (situacao.ocupado) {
    estado.textContent = msg('aguarde');
    setTimeout(() => abrir().catch(erro), 400);
    return;
  }
  const r = situacao.ultimo;
  estado.textContent = r ? msg('resultado',r.total,r.falhas,r.ignoradas,r.pendentes) : '';
  const abas = await chrome.tabs.query({windowId});
  const ativa = abas.find(t => t.active);
  const outras = abas.filter(t => !t.active && !t.discarded);
  const ids = outras.filter(t => !protegida(t, ativa)).map(t => t.id);
  el('quantidade').textContent = msg('quantidade',ids.length,outras.length-ids.length);
  el('outras').disabled = !ids.length;
  el('atual').disabled = !ativa;
  for (const acao of ['outras','atual']) el(acao).onclick = async () => {
    el('outras').disabled = el('atual').disabled = true;
    estado.textContent = msg('aguarde');
    try {
      const resposta = await enviar(acao, acao === 'atual' ? {id:ativa.id} : {ids});
      if (!resposta || resposta.erro) throw new Error();
      await abrir();
    } catch { erro(); }
  };
}
abrir().catch(erro);
