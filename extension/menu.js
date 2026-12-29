importScripts('regras.js');
const menuId = "desativar-aba";

chrome.runtime.onInstalled.addListener(() => {
  const base = {id:menuId,title:chrome.i18n.getMessage("menu")};
  function alternativo() {
    chrome.contextMenus.create({...base,contexts:["action"]},()=>{
      if(chrome.runtime.lastError) console.warn(chrome.runtime.lastError.message);
    });
  }
  try {
    chrome.contextMenus.create({...base,contexts:["tab"]},()=>{
      if(chrome.runtime.lastError) alternativo();
    });
  } catch { alternativo(); }
});

async function solicitar(aba, lote) {
  // Sem ID, discard() escolheria outra aba por conta própria.
  if (!Number.isInteger(aba?.id) || aba.id < 0 || aba.discarded) return;
  const alvo = await chrome.tabs.get(aba.id);
  if (alvo.windowId !== aba.windowId || alvo.discarded || alvo.active !== aba.active) return;

  if (lote && alvo.active) return;
  if (alvo.active) {
    // O navegador só descarrega abas em segundo plano.
    const outras = await chrome.tabs.query({ windowId: alvo.windowId, active: false });
    const anterior = outras
      .filter(t => !t.discarded && t.id >= 0 && !(alvo.splitViewId >= 0 && alvo.splitViewId === t.splitViewId))
      .sort((a, b) => b.lastAccessed - a.lastAccessed)[0];
    if (anterior) {
      await chrome.tabs.update(anterior.id, { active: true });
    } else {
      await chrome.tabs.create({ windowId: alvo.windowId, active: true, url: "about:blank" });
    }
  }

  const [ativa] = await chrome.tabs.query({windowId:aba.windowId,active:true});
  const atual = await chrome.tabs.get(aba.id);
  if (lote && protegida(atual, ativa)) return;
  if (!ativa || (atual.splitViewId >= 0 && atual.splitViewId === ativa.splitViewId)) return;
  if (atual.active || atual.discarded || atual.windowId !== aba.windowId) return;
  try {
    const resposta = await chrome.tabs.discard(aba.id);
    return {id:valido(resposta?.id) ? resposta.id : aba.id, original:aba.id};
  } catch(e) {
    return {id:aba.id, original:aba.id, erro:String(e.message || e)};
  }
}

const ocupadas = new Set();
const recentes = new Map();
chrome.windows.onRemoved.addListener(id=>recentes.delete(id));

async function executar(windowId, individual, ids) {
  if (ocupadas.has(windowId)) return {ocupado:true};
  ocupadas.add(windowId);
  const mudancas=new Map();
  const substituir=(novo,antigo)=>mudancas.set(antigo,novo);
  chrome.tabs.onReplaced.addListener(substituir);
  try {
    const abas = individual ? [individual] : [...new Set(ids)].map(id => ({id, windowId, active:false}));
    const pedidos=[];
    let falhas=0, ignoradas=0, total=0;
    for (const aba of abas) {
      try {
        const pedido=await solicitar(aba, !individual);
        if (pedido) pedidos.push(pedido);
        else ignoradas++;
      } catch(e) { falhas++; console.warn("Aba indisponível",e.message); }
    }
    for (const ms of [0,100,400,1000,1500]) {
      if (!pedidos.length) break;
      if (ms) await new Promise(resolve=>setTimeout(resolve,ms));
      const atuais=await chrome.tabs.query({windowId});
      const descartadas=new Set(atuais.filter(t=>t.discarded && !t.active).map(t=>t.id));
      total=0;
      for(const p of pedidos) {
        const id=mudancas.get(p.id) ?? mudancas.get(p.original) ?? p.id;
        p.ok=descartadas.delete(id) || descartadas.delete(p.original);
        if(p.ok) total++;
      }
      if (total===pedidos.length) break;
    }
    falhas+=pedidos.filter(p=>!p.ok && p.erro).length;
    const resultado={total,falhas,ignoradas,pendentes:abas.length-total-falhas-ignoradas,restantes:abas.length-total,
      novosIds:pedidos.filter(p=>p.original!==p.id).length,
      errosApi:pedidos.filter(p=>p.erro).length};
    recentes.set(windowId,{resultado,quando:Date.now()});
    return resultado;
  } finally { chrome.tabs.onReplaced.removeListener(substituir); ocupadas.delete(windowId); }
}

const valido=id=>Number.isInteger(id) && id>=0;
chrome.contextMenus.onClicked.addListener((info,aba)=>{
  if (info.menuItemId===menuId && valido(aba?.id) && valido(aba.windowId))
    executar(aba.windowId,aba).catch(e=>console.warn(e.message));
});

chrome.runtime.onMessage.addListener((msg,sender,responder)=>{
  if (sender.id!==chrome.runtime.id || sender.url!==chrome.runtime.getURL("painel.html") ||
      !valido(msg?.windowId)) return;
  const {windowId,acao}=msg;
  if (acao==="estado") {
    const ultimo=recentes.get(windowId);
    responder({ocupado:ocupadas.has(windowId),ultimo:ultimo && Date.now()-ultimo.quando<30000 ? ultimo.resultado : null});
    return;
  }
  if (acao==="outras" && (!Array.isArray(msg.ids) || !msg.ids.every(valido))) return;
  if (acao!=="outras" && !(acao==="atual" && valido(msg.id))) return;
  const alvo=acao==="atual" ? {windowId,id:msg.id,active:true} : null;
  executar(windowId,alvo,msg.ids).then(responder,()=>responder({erro:true}));
  return true;
});
