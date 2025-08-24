// DOM event wiring → call into modules
window.App = window.App || {};
App.uiBindings = {
  attach(map, view, widgets){
    const s = App.state;

    // basemap
    document.getElementById('basemapSel').addEventListener('change', e => map.basemap = e.target.value);

    // toggles
    document.getElementById('toggleLines').addEventListener('change', e => s.linesLayer.visible = e.target.checked);
    document.getElementById('togglePoints').addEventListener('change', e => s.pointsLayer.visible = e.target.checked);

    // active layer
    document.getElementById('layerSelect').addEventListener('change', () => App.layers.refreshLabelFieldList());

    // style
    document.getElementById('btnApplyStyle').addEventListener('click', () => App.uiStyle.apply());
    document.getElementById('btnResetStyle').addEventListener('click', () => App.uiStyle.reset());

    // labels
    document.getElementById('btnApplyLabel').addEventListener('click', () => App.uiLabels.apply());
    document.getElementById('btnClearLabel').addEventListener('click', () => App.uiLabels.clear());

    // filter
    document.getElementById('btnApplyFilter').addEventListener('click', () => App.uiFilter.apply());
    document.getElementById('btnClearFilter').addEventListener('click', () => App.uiFilter.clear());

    // uploads
    document.getElementById('btnAddShp').addEventListener('click', () => App.uiUploads.add(widgets.GeoJSONLayer));
    document.getElementById('btnClearUploads').addEventListener('click', () => App.uiUploads.clear());
  }
};
