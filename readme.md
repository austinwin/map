map.boot.js owns ArcGIS require + View.

map.layers.js owns base layers + select helpers.

ui.*.js modules do one thing each: style, labels, filter, uploads.

ui.bindings.js wires DOM → functions.

app.utils.js holds tricky bits like shp.js sandbox and color utils.

Easy to extend: add ui.measurements.js, ui.export.js, etc., and just include the script + wire buttons