window.App = window.App || {};
App.uiFilter = {
  apply(){
    const lyr = App.layers.getSelectedLayer(); if (!lyr) return;
    const where = document.getElementById('whereInput').value.trim();
    const err = document.getElementById('filterError');
    try { lyr.definitionExpression = where || null; err.style.display='none'; err.textContent=''; }
    catch(e){ err.textContent=String(e); err.style.display='block'; }
  },
  clear(){
    const lyr = App.layers.getSelectedLayer(); if (!lyr) return;
    lyr.definitionExpression=null;
    document.getElementById('whereInput').value='';
    const err=document.getElementById('filterError'); err.style.display='none'; err.textContent='';
  }
};
