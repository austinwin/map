window.App = window.App || {};
App.uiUploads = {
  async add(GeoJSONLayer){
    const s = App.state;
    const ok = document.getElementById('uploadOk');
    const err = document.getElementById('uploadError');
    ok.style.display='none'; ok.textContent=''; err.style.display='none'; err.textContent='';

    const input = document.getElementById('shpInput');
    if (!input.files?.length){ err.textContent='Choose a .zip shapefile first.'; err.style.display='block'; return; }
    const file = input.files[0];
    if (!file.name.toLowerCase().endsWith('.zip')){ err.textContent='File must be a .zip (shp, shx, dbf, prj).'; err.style.display='block'; return; }

    try {
      await App.utils.loadShpSafe();
      const buffer = await file.arrayBuffer();
      const gj = App.utils.normalizeGeoJSON(await window.shp(buffer));
      const url = URL.createObjectURL(new Blob([JSON.stringify(gj)], { type:'application/json' }));
      const title = App.utils.deriveLayerName(file.name);

      const layer = new GeoJSONLayer({ url, title, popupEnabled:true });
      s.map.add(layer);
      s.uploadedLayers.push(layer);
      s.allLayers.push(layer);
      App.layers.populateLayerSelect(title);

      layer.when(()=> s.view.goTo(layer.fullExtent).catch(()=>{}));
      input.value='';
      ok.textContent = `Added: ${title} (${gj.features.length} features)`; ok.style.display='block';
    } catch(e){
      console.error(e); err.textContent='Failed to add shapefile: ' + (e.message||e); err.style.display='block';
    }
  },
  clear(){
    const s = App.state;
    s.uploadedLayers.forEach(l=>{ try{ l.destroy && l.destroy(); }catch(_){ } s.map.remove(l); });
    s.uploadedLayers = [];
    s.allLayers = s.allLayers.filter(l => l===s.linesLayer || l===s.pointsLayer);
    App.layers.populateLayerSelect();
    document.getElementById('uploadOk').style.display='none';
    document.getElementById('uploadError').style.display='none';
  }
};
