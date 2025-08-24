// Base layers + layer selection helpers
window.App = window.App || {};
App.layers = {
  addBaseLayers(FeatureLayer, map){
    const s = App.state;
    s.linesLayer = new FeatureLayer({
      url: "https://houstonwatergis.org/arcgis/rest/services/INFORHW/HWWastewaterLineIPS/MapServer/3",
      title: "Wastewater Line (IPS)", outFields:["*"], popupEnabled:true
    });
    s.pointsLayer = new FeatureLayer({
      url: "https://houstonwatergis.org/arcgis/rest/services/INFORHW/HWWastewaterDeviceIPS/MapServer/4",
      title: "Wastewater Device (IPS)", outFields:["*"], popupEnabled:true
    });
    map.addMany([s.linesLayer, s.pointsLayer]);
    s.allLayers.push(s.linesLayer, s.pointsLayer);
    this.populateLayerSelect();
  },

  getSelectedLayer(){
    const id = document.getElementById('layerSelect').value;
    return App.state.allLayers.find(l => l.id === id) || null;
  },

  populateLayerSelect(selectTitle){
    const s = App.state;
    const sel = document.getElementById('layerSelect');
    sel.innerHTML = '';
    s.allLayers.forEach(lyr=>{
      const opt=document.createElement('option');
      opt.value=lyr.id; opt.textContent=lyr.title||lyr.id; sel.appendChild(opt);
    });
    if (selectTitle){
      const target=[...sel.options].find(o => o.textContent===selectTitle);
      if (target) sel.value = target.value;
    }
    this.refreshLabelFieldList();
  },

  refreshLabelFieldList(){
    const layer = this.getSelectedLayer();
    const fieldSel = document.getElementById('labelField');
    fieldSel.innerHTML = "<option value=''>— Select field —</option>";
    if (!layer) return;
    const ensure = () => {
      (layer.fields||[])
        .filter(f => ["string","oid","integer","double","small-integer","single"].includes(f.type))
        .forEach(f => {
          const opt=document.createElement('option');
          opt.value=f.name; opt.textContent=`${f.name} (${f.type})`;
          fieldSel.appendChild(opt);
        });
    };
    layer.loaded ? ensure() : layer.when(ensure);
  }
};
