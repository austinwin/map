// Single AMD entry point: create Map & View, widgets; delegate to modules
(function(){
  const s = App.state;

  require([
    "esri/Map",
    "esri/views/MapView",
    "esri/layers/FeatureLayer",
    "esri/layers/GeoJSONLayer",
    "esri/widgets/LayerList",
    "esri/widgets/Legend",
    "esri/widgets/BasemapGallery",
    "esri/widgets/Expand",
    "esri/widgets/Search",
    "esri/widgets/Print",
    "esri/widgets/Measurement",
    "esri/widgets/Compass",
    "esri/widgets/ScaleBar",
    "esri/widgets/Fullscreen",
    "esri/widgets/Home"
  ], function(EsriMap, MapView, FeatureLayer, GeoJSONLayer,
              LayerList, Legend, BasemapGallery, Expand, Search, Print, Measurement,
              Compass, ScaleBar, Fullscreen, Home){

    // Map/View
    s.map = new EsriMap({ basemap: "streets" });
    s.view = new MapView({
      container:"viewDiv", map:s.map, center:[-95.3698,29.7604], zoom:11,
      constraints:{ snapToZoom:false }
    });

    // Base layers
    App.layers.addBaseLayers(FeatureLayer, s.map);

    // Widgets
    const widgets = {
      GeoJSONLayer,
      search: new Search({ view:s.view }),
      layerList: new LayerList({ view:s.view }),
      legend: new Legend({ view:s.view }),
      basemaps: new BasemapGallery({ view:s.view }),
      print: new Print({ view:s.view }),
      measure: new Measurement({ view:s.view, activeTool:null }),
      compass: new Compass({ view:s.view }),
      scaleBar: new ScaleBar({ view:s.view, style:"line" }),
      fullscreen: new Fullscreen({ view:s.view }),
      home: new Home({ view:s.view })
    };

    s.view.ui.add(widgets.search, "top-right");
    s.view.ui.add(new Expand({ view:s.view, content:widgets.basemaps, expandIconClass:"esri-icon-basemap" }), "top-right");
    s.view.ui.add(new Expand({ view:s.view, content:widgets.layerList, expanded:true, expandIconClass:"esri-icon-layers" }), "top-right");
    s.view.ui.add(new Expand({ view:s.view, content:widgets.legend, expandIconClass:"esri-icon-legend" }), "top-right");
    s.view.ui.add(new Expand({ view:s.view, content:widgets.print, expandIconClass:"esri-icon-printer" }), "top-right");
    s.view.ui.add(new Expand({ view:s.view, content:widgets.measure, expandIconClass:"esri-icon-measure-line" }), "top-right");
    s.view.ui.components = s.view.ui.components.filter(component => component !== "zoom");
    // Wire UI
    App.uiBindings.attach(s.map, s.view, widgets);

    // Initial extent
    s.view.when(async () => {
      try {
        await Promise.all([s.linesLayer.load(), s.pointsLayer.load()]);
        const exts = [s.linesLayer.fullExtent, s.pointsLayer.fullExtent].filter(Boolean);
        if (exts.length) {
          const union = exts.reduce((acc,e)=>acc?acc.union(e):e, null);
          if (union) await s.view.goTo(union.expand(1.1));
        }
      } catch(_) {}
    });
  });
})();
