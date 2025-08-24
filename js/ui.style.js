window.App = window.App || {};
App.uiStyle = {
  apply(){
    const lyr = App.layers.getSelectedLayer(); if (!lyr) return;
    const u = App.utils;
    const color   = u.hexToRGBA(document.getElementById('symColor').value, 1);
    const outline = u.hexToRGBA(document.getElementById('symOutline').value, 1);
    const size  = Number(document.getElementById('symSize').value || 8);
    const width = Number(document.getElementById('lineWidth').value || 2);
    const preset = document.getElementById('stylePreset').value;
    const g = (lyr.geometryType||'').toLowerCase();

    if (g.includes('point')) {
      const symbol = preset==='pointHollow'
        ? { type:'simple-marker', style:'circle', color:[0,0,0,0], size, outline:{ color: outline, width:1.5 } }
        : { type:'simple-marker', style:'circle', color, size, outline:{ color: outline, width:0.5 } };
      lyr.renderer = { type:'simple', symbol };
    } else if (g.includes('line')) {
      const style = preset==='lineDashed' ? 'dash' : 'solid';
      lyr.renderer = { type:'simple', symbol:{ type:'simple-line', color, width, style } };
    } else if (g.includes('polygon')) {
      const symbol = preset==='polygonHatched'
        ? { type:'simple-fill', color:[0,0,0,0], outline:{ color, width:1.25 } }
        : { type:'simple-fill', color:[color[0],color[1],color[2],0.3], outline:{ color: outline, width:1 } };
      lyr.renderer = { type:'simple', symbol };
    }
  },
  reset(){ const lyr = App.layers.getSelectedLayer(); if (lyr) lyr.renderer = null; }
};
