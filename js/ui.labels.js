window.App = window.App || {};
App.uiLabels = {
  apply(){
    const lyr = App.layers.getSelectedLayer(); if (!lyr) return;
    const field   = document.getElementById('labelField').value.trim();
    const arcade  = document.getElementById('labelArcade').value.trim();
    const size    = Number(document.getElementById('labelSize').value || 10);
    const color   = App.utils.hexToRGBA(document.getElementById('labelColor').value, 1);
    const haloSize  = Number(document.getElementById('labelHaloSize').value || 1);
    const haloColor = App.utils.hexToRGBA(document.getElementById('labelHaloColor').value, 1);
    const placementSel = document.getElementById('labelPlacement').value;

    const g = (lyr.geometryType||'').toLowerCase();
const placement = placementSel || 
  (g.includes('point') ? 'center-center' : 
  g.includes('line') ? 'center-along' : 
  'center-center'); // Use valid placement values
    let expr = null;
    if (arcade) expr = arcade;
    else if (field) expr = `$feature.${field}`;
    else { alert('Pick a field or provide an Arcade expression.'); return; }

    const labelClass = {
      labelExpressionInfo: { expression: expr },
      symbol: { 
  type: 'text', 
  color, 
  font: { 
    size, 
    family: 'Arial', // Use a more universally supported font stack
    weight: 'normal' 
  }, 
  haloColor, 
  haloSize 
},
      labelPlacement: placement
    };
    lyr.labelsVisible = true; lyr.labelingInfo = [labelClass];
  },
  clear(){ const l=App.layers.getSelectedLayer(); if(!l) return; l.labelsVisible=false; l.labelingInfo=null; }
};
