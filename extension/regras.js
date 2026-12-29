function protegida(t, ativa) {
  return !ativa || t.active || t.discarded || t.pinned || t.audible ||
    t.autoDiscardable === false ||
    (t.splitViewId >= 0 && t.splitViewId === ativa.splitViewId);
}
if (typeof module !== 'undefined') module.exports = protegida;
