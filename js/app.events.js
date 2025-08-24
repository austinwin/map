// Tiny pub/sub to decouple files
window.App = window.App || {};
(() => {
  const bus = new EventTarget();
  App.events = {
    on(type, fn){ bus.addEventListener(type, fn); return () => bus.removeEventListener(type, fn); },
    emit(type, detail){ bus.dispatchEvent(new CustomEvent(type, { detail })); }
  };
})();
