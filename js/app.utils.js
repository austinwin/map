window.App = window.App || {};
App.utils = {
  hexToRGBA(hex, a=1){
    const h = hex.replace('#','');
    const n = parseInt(h,16);
    if (h.length===3){ const r=((n>>8)&0xF)*17, g=((n>>4)&0xF)*17, b=(n&0xF)*17; return [r,g,b,a]; }
    const r=(n>>16)&255, g=(n>>8)&255, b=n&255; return [r,g,b,a];
  },
  deriveLayerName(fn){ return fn.replace(/\.[^/.]+$/,'').slice(0,60); },
  async loadShpSafe(){
    if (window.shp) return;
    await new Promise((res, rej) => {
      const orig = window.define;
      try { Object.defineProperty(window,'define',{value:undefined,configurable:true}); } catch(_) { window.define = undefined; }
      const s=document.createElement('script');
      s.src='https://cdn.jsdelivr.net/npm/shpjs@latest/dist/shp.min.js';
      s.onload=()=>{ try { Object.defineProperty(window,'define',{value:orig,configurable:true}); } catch(_) { window.define = orig; } window.shp?res():rej(new Error('shp.js missing')); };
      s.onerror=()=>{ try { Object.defineProperty(window,'define',{value:orig,configurable:true}); } catch(_) { window.define = orig; } rej(new Error('shp.js load failed')); };
      document.head.appendChild(s);
    });
  },
  normalizeGeoJSON(gj){
    if (Array.isArray(gj)) return { type:'FeatureCollection', features: gj.flatMap(fc => fc?.features || []) };
    if (gj?.type==='FeatureCollection') return gj;
    if (gj && typeof gj==='object') return { type:'FeatureCollection', features: Object.values(gj).flatMap(fc => fc?.features||[]) };
    throw new Error('Unsupported GeoJSON from shapefile.');
  }
};
