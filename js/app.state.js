// Global state container (no modules; file:// safe)
window.App = window.App || {};
App.state = {
  view: null,
  map: null,
  linesLayer: null,
  pointsLayer: null,
  allLayers: [],
  uploadedLayers: []
};
