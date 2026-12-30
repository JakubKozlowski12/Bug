var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatelliteHybrid_1 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Rnica19402002_2 = new ol.format.GeoJSON();
var features_Rnica19402002_2 = format_Rnica19402002_2.readFeatures(json_Rnica19402002_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rnica19402002_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rnica19402002_2.addFeatures(features_Rnica19402002_2);
var lyr_Rnica19402002_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rnica19402002_2, 
                style: style_Rnica19402002_2,
                popuplayertitle: 'Różnica 1940-2002',
                interactive: true,
    title: 'Różnica 1940-2002<br />\
    <img src="styles/legend/Rnica19402002_2_0.png" /> -100 - -71,6<br />\
    <img src="styles/legend/Rnica19402002_2_1.png" /> -71,6 - -42,7<br />\
    <img src="styles/legend/Rnica19402002_2_2.png" /> -42,7 - -24,2<br />\
    <img src="styles/legend/Rnica19402002_2_3.png" /> -24,2 - -11,7<br />\
    <img src="styles/legend/Rnica19402002_2_4.png" /> -11,7 - -3,4<br />\
    <img src="styles/legend/Rnica19402002_2_5.png" /> -3,4 - 4,9<br />\
    <img src="styles/legend/Rnica19402002_2_6.png" /> 4,9 - 14,9<br />\
    <img src="styles/legend/Rnica19402002_2_7.png" /> 14,9 - 28<br />\
    <img src="styles/legend/Rnica19402002_2_8.png" /> 28 - 47,4<br />\
    <img src="styles/legend/Rnica19402002_2_9.png" /> 47,4 - 77,2<br />' });
var format_historyczne_1940_3 = new ol.format.GeoJSON();
var features_historyczne_1940_3 = format_historyczne_1940_3.readFeatures(json_historyczne_1940_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_historyczne_1940_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_historyczne_1940_3.addFeatures(features_historyczne_1940_3);
var lyr_historyczne_1940_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_historyczne_1940_3, 
                style: style_historyczne_1940_3,
                popuplayertitle: 'historyczne_1940',
                interactive: false,
                title: '<img src="styles/legend/historyczne_1940_3.png" /> historyczne_1940'
            });
var format_Vmap_2002_4 = new ol.format.GeoJSON();
var features_Vmap_2002_4 = format_Vmap_2002_4.readFeatures(json_Vmap_2002_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Vmap_2002_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vmap_2002_4.addFeatures(features_Vmap_2002_4);
var lyr_Vmap_2002_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vmap_2002_4, 
                style: style_Vmap_2002_4,
                popuplayertitle: 'Vmap_2002',
                interactive: false,
                title: '<img src="styles/legend/Vmap_2002_4.png" /> Vmap_2002'
            });
var format_Sentinel_2026_5 = new ol.format.GeoJSON();
var features_Sentinel_2026_5 = format_Sentinel_2026_5.readFeatures(json_Sentinel_2026_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sentinel_2026_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sentinel_2026_5.addFeatures(features_Sentinel_2026_5);
var lyr_Sentinel_2026_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sentinel_2026_5, 
                style: style_Sentinel_2026_5,
                popuplayertitle: 'Sentinel_2026',
                interactive: false,
                title: '<img src="styles/legend/Sentinel_2026_5.png" /> Sentinel_2026'
            });

lyr_OpenStreetMap_0.setVisible(false);lyr_GoogleSatelliteHybrid_1.setVisible(true);lyr_Rnica19402002_2.setVisible(true);lyr_historyczne_1940_3.setVisible(true);lyr_Vmap_2002_4.setVisible(true);lyr_Sentinel_2026_5.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleSatelliteHybrid_1,lyr_Rnica19402002_2,lyr_historyczne_1940_3,lyr_Vmap_2002_4,lyr_Sentinel_2026_5];
lyr_Rnica19402002_2.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'GRID_ID': 'GRID_ID', 'proc_hist_': 'proc_hist_', 'proc_vmap_': 'proc_vmap_', 'proc_sent_': 'proc_sent_', 'roznica_AB': 'roznica_AB', 'roznica_BC': 'roznica_BC', 'GenerateTe': 'GenerateTe', });
lyr_historyczne_1940_3.set('fieldAliases', {'Id': 'Id', 'pow': 'pow', 'obwod': 'obwod', 'skz_zw': 'skz_zw', });
lyr_Vmap_2002_4.set('fieldAliases', {'FID_HYDRO_': 'FID_HYDRO_', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID': 'ID', 'FID_obszar': 'FID_obszar', 'Id_1': 'Id_1', 'pow': 'pow', 'obwod': 'obwod', 'skz_zw': 'skz_zw', });
lyr_Sentinel_2026_5.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'InPoly_FID': 'InPoly_FID', 'pow': 'pow', 'obwod': 'obwod', 'skz_zw': 'skz_zw', });
lyr_Rnica19402002_2.set('fieldImages', {'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'GRID_ID': 'TextEdit', 'proc_hist_': 'TextEdit', 'proc_vmap_': 'TextEdit', 'proc_sent_': 'TextEdit', 'roznica_AB': 'TextEdit', 'roznica_BC': 'TextEdit', 'GenerateTe': 'TextEdit', });
lyr_historyczne_1940_3.set('fieldImages', {'Id': 'Range', 'pow': 'TextEdit', 'obwod': 'TextEdit', 'skz_zw': 'TextEdit', });
lyr_Vmap_2002_4.set('fieldImages', {'FID_HYDRO_': 'TextEdit', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID': 'TextEdit', 'FID_obszar': 'TextEdit', 'Id_1': 'Range', 'pow': 'TextEdit', 'obwod': 'TextEdit', 'skz_zw': 'TextEdit', });
lyr_Sentinel_2026_5.set('fieldImages', {'Id': 'TextEdit', 'gridcode': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'InPoly_FID': 'TextEdit', 'pow': 'TextEdit', 'obwod': 'TextEdit', 'skz_zw': 'TextEdit', });
lyr_Rnica19402002_2.set('fieldLabels', {'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', 'GRID_ID': 'hidden field', 'proc_hist_': 'inline label - visible with data', 'proc_vmap_': 'inline label - visible with data', 'proc_sent_': 'hidden field', 'roznica_AB': 'inline label - visible with data', 'roznica_BC': 'hidden field', 'GenerateTe': 'hidden field', });
lyr_historyczne_1940_3.set('fieldLabels', {'Id': 'no label', 'pow': 'no label', 'obwod': 'no label', 'skz_zw': 'no label', });
lyr_Vmap_2002_4.set('fieldLabels', {'FID_HYDRO_': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID': 'no label', 'FID_obszar': 'no label', 'Id_1': 'no label', 'pow': 'no label', 'obwod': 'no label', 'skz_zw': 'no label', });
lyr_Sentinel_2026_5.set('fieldLabels', {'Id': 'no label', 'gridcode': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'InPoly_FID': 'no label', 'pow': 'no label', 'obwod': 'no label', 'skz_zw': 'no label', });
lyr_Sentinel_2026_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});