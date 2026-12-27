var wms_layers = [];


        var lyr_ESRIShadedRelief_0 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_PenggunaanLahan_1 = new ol.format.GeoJSON();
var features_PenggunaanLahan_1 = format_PenggunaanLahan_1.readFeatures(json_PenggunaanLahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PenggunaanLahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PenggunaanLahan_1.addFeatures(features_PenggunaanLahan_1);
var lyr_PenggunaanLahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PenggunaanLahan_1, 
                style: style_PenggunaanLahan_1,
                popuplayertitle: 'Penggunaan Lahan ',
                interactive: true,
    title: 'Penggunaan Lahan <br />\
    <img src="styles/legend/PenggunaanLahan_1_0.png" /> <br />\
    <img src="styles/legend/PenggunaanLahan_1_1.png" /> <br />\
    <img src="styles/legend/PenggunaanLahan_1_2.png" /> <br />\
    <img src="styles/legend/PenggunaanLahan_1_3.png" /> <br />\
    <img src="styles/legend/PenggunaanLahan_1_4.png" /> <br />\
    <img src="styles/legend/PenggunaanLahan_1_5.png" /> <br />\
    <img src="styles/legend/PenggunaanLahan_1_6.png" /> <br />' });

lyr_ESRIShadedRelief_0.setVisible(true);lyr_PenggunaanLahan_1.setVisible(true);
var layersList = [lyr_ESRIShadedRelief_0,lyr_PenggunaanLahan_1];
lyr_PenggunaanLahan_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'tutupan la': 'tutupan la', 'nilai CP': 'nilai CP', });
lyr_PenggunaanLahan_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'tutupan la': 'TextEdit', 'nilai CP': 'TextEdit', });
lyr_PenggunaanLahan_1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'tutupan la': 'inline label - always visible', 'nilai CP': 'no label', });
lyr_PenggunaanLahan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});