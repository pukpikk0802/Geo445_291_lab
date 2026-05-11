var wms_layers = [];

var format_Intersection_0 = new ol.format.GeoJSON();
var features_Intersection_0 = format_Intersection_0.readFeatures(json_Intersection_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Intersection_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Intersection_0.addFeatures(features_Intersection_0);
var lyr_Intersection_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Intersection_0, 
                style: style_Intersection_0,
                popuplayertitle: 'Intersection',
                interactive: true,
                title: '<img src="styles/legend/Intersection_0.png" /> พื้นที่Overlay'
            });
var format_Fixedgeometries_1 = new ol.format.GeoJSON();
var features_Fixedgeometries_1 = format_Fixedgeometries_1.readFeatures(json_Fixedgeometries_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fixedgeometries_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fixedgeometries_1.addFeatures(features_Fixedgeometries_1);
var lyr_Fixedgeometries_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fixedgeometries_1, 
                style: style_Fixedgeometries_1,
                popuplayertitle: 'Fixed geometries',
                interactive: true,
    title: 'การใช้ประโยชน์ที่ดิน <br>\
    <img src="styles/legend/Fixedgeometries_1_0.png" /> A<br />\
    <img src="styles/legend/Fixedgeometries_1_1.png" /> F<br />\
    <img src="styles/legend/Fixedgeometries_1_2.png" /> M<br />\
    <img src="styles/legend/Fixedgeometries_1_3.png" /> U<br />\
    <img src="styles/legend/Fixedgeometries_1_4.png" /> W<br />\
    <img src="styles/legend/Fixedgeometries_1_5.png" /> <br />' });
var format_mrt_station_2 = new ol.format.GeoJSON();
var features_mrt_station_2 = format_mrt_station_2.readFeatures(json_mrt_station_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mrt_station_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mrt_station_2.addFeatures(features_mrt_station_2);
var lyr_mrt_station_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mrt_station_2, 
                style: style_mrt_station_2,
                popuplayertitle: 'mrt_station',
                interactive: true,
                title: '<img src="styles/legend/mrt_station_2.png" /> mrt_station'
            });
var format_mrt_line_3 = new ol.format.GeoJSON();
var features_mrt_line_3 = format_mrt_line_3.readFeatures(json_mrt_line_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mrt_line_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mrt_line_3.addFeatures(features_mrt_line_3);
var lyr_mrt_line_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mrt_line_3, 
                style: style_mrt_line_3,
                popuplayertitle: 'mrt_line',
                interactive: true,
                title: '<img src="styles/legend/mrt_line_3.png" /> mrt_line'
            });
var format_THA_roads_4 = new ol.format.GeoJSON();
var features_THA_roads_4 = format_THA_roads_4.readFeatures(json_THA_roads_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_THA_roads_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_THA_roads_4.addFeatures(features_THA_roads_4);
var lyr_THA_roads_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_THA_roads_4, 
                style: style_THA_roads_4,
                popuplayertitle: 'THA_roads',
                interactive: true,
                title: '<img src="styles/legend/THA_roads_4.png" /> เส้นถนน'
            });
var format_Buffered_5 = new ol.format.GeoJSON();
var features_Buffered_5 = format_Buffered_5.readFeatures(json_Buffered_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Buffered_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Buffered_5.addFeatures(features_Buffered_5);
var lyr_Buffered_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Buffered_5, 
                style: style_Buffered_5,
                popuplayertitle: 'Buffered',
                interactive: true,
                title: '<img src="styles/legend/Buffered_5.png" /> Buffered500เมตร'
            });

lyr_Intersection_0.setVisible(true);lyr_Fixedgeometries_1.setVisible(true);lyr_mrt_station_2.setVisible(true);lyr_mrt_line_3.setVisible(true);lyr_THA_roads_4.setVisible(true);lyr_Buffered_5.setVisible(true);
var layersList = [lyr_Intersection_0,lyr_Fixedgeometries_1,lyr_mrt_station_2,lyr_mrt_line_3,lyr_THA_roads_4,lyr_Buffered_5];
lyr_Intersection_0.set('fieldAliases', {'LU_DES': 'LU_DES', 'LU_ID_L1': 'LU_ID_L1', 'LU_ID_L2': 'LU_ID_L2', 'LU_ID_L3': 'LU_ID_L3', 'LU_CODE': 'LU_CODE', 'LU_DES_TH': 'LU_DES_TH', 'LU_DES_EN': 'LU_DES_EN', 'LUL1_CODE': 'LUL1_CODE', 'LUL2_CODE': 'LUL2_CODE', 'Shape_Area': 'Shape_Area', 'Area_Sqm': 'Area_Sqm', 'Area_Rai': 'Area_Rai', 'name': 'name', 'location': 'location', 'dcode': 'dcode', 'id_mrtline': 'id_mrtline', 'id_station': 'id_station', 'station_co': 'station_co', });
lyr_Fixedgeometries_1.set('fieldAliases', {'LU_DES': 'LU_DES', 'LU_ID_L1': 'LU_ID_L1', 'LU_ID_L2': 'LU_ID_L2', 'LU_ID_L3': 'LU_ID_L3', 'LU_CODE': 'LU_CODE', 'LU_DES_TH': 'LU_DES_TH', 'LU_DES_EN': 'LU_DES_EN', 'LUL1_CODE': 'LUL1_CODE', 'LUL2_CODE': 'LUL2_CODE', 'Shape_Area': 'Shape_Area', 'Area_Sqm': 'Area_Sqm', 'Area_Rai': 'Area_Rai', });
lyr_mrt_station_2.set('fieldAliases', {'name': 'name', 'location': 'location', 'dcode': 'dcode', 'id_mrtline': 'id_mrtline', 'id_station': 'id_station', 'station_co': 'station_co', });
lyr_mrt_line_3.set('fieldAliases', {'name': 'name', 'num_sta': 'num_sta', 'id_mrtline': 'id_mrtline', });
lyr_THA_roads_4.set('fieldAliases', {'MED_DESCRI': 'MED_DESCRI', 'RTT_DESCRI': 'RTT_DESCRI', 'F_CODE_DES': 'F_CODE_DES', 'ISO': 'ISO', 'ISOCOUNTRY': 'ISOCOUNTRY', });
lyr_Buffered_5.set('fieldAliases', {'name': 'name', 'location': 'location', 'dcode': 'dcode', 'id_mrtline': 'id_mrtline', 'id_station': 'id_station', 'station_co': 'station_co', });
lyr_Intersection_0.set('fieldImages', {'LU_DES': '', 'LU_ID_L1': '', 'LU_ID_L2': '', 'LU_ID_L3': '', 'LU_CODE': '', 'LU_DES_TH': '', 'LU_DES_EN': '', 'LUL1_CODE': '', 'LUL2_CODE': '', 'Shape_Area': '', 'Area_Sqm': '', 'Area_Rai': '', 'name': '', 'location': '', 'dcode': '', 'id_mrtline': '', 'id_station': '', 'station_co': '', });
lyr_Fixedgeometries_1.set('fieldImages', {'LU_DES': 'TextEdit', 'LU_ID_L1': 'TextEdit', 'LU_ID_L2': 'TextEdit', 'LU_ID_L3': 'TextEdit', 'LU_CODE': 'TextEdit', 'LU_DES_TH': 'TextEdit', 'LU_DES_EN': 'TextEdit', 'LUL1_CODE': 'TextEdit', 'LUL2_CODE': 'TextEdit', 'Shape_Area': 'TextEdit', 'Area_Sqm': 'TextEdit', 'Area_Rai': 'TextEdit', });
lyr_mrt_station_2.set('fieldImages', {'name': '', 'location': '', 'dcode': '', 'id_mrtline': '', 'id_station': '', 'station_co': '', });
lyr_mrt_line_3.set('fieldImages', {'name': '', 'num_sta': '', 'id_mrtline': '', });
lyr_THA_roads_4.set('fieldImages', {'MED_DESCRI': '', 'RTT_DESCRI': '', 'F_CODE_DES': '', 'ISO': '', 'ISOCOUNTRY': '', });
lyr_Buffered_5.set('fieldImages', {'name': 'TextEdit', 'location': 'TextEdit', 'dcode': 'TextEdit', 'id_mrtline': 'TextEdit', 'id_station': 'TextEdit', 'station_co': 'TextEdit', });
lyr_Intersection_0.set('fieldLabels', {'LU_DES': 'no label', 'LU_ID_L1': 'no label', 'LU_ID_L2': 'no label', 'LU_ID_L3': 'no label', 'LU_CODE': 'no label', 'LU_DES_TH': 'no label', 'LU_DES_EN': 'no label', 'LUL1_CODE': 'no label', 'LUL2_CODE': 'no label', 'Shape_Area': 'no label', 'Area_Sqm': 'no label', 'Area_Rai': 'no label', 'name': 'no label', 'location': 'no label', 'dcode': 'no label', 'id_mrtline': 'no label', 'id_station': 'no label', 'station_co': 'no label', });
lyr_Fixedgeometries_1.set('fieldLabels', {'LU_DES': 'no label', 'LU_ID_L1': 'no label', 'LU_ID_L2': 'no label', 'LU_ID_L3': 'no label', 'LU_CODE': 'no label', 'LU_DES_TH': 'no label', 'LU_DES_EN': 'no label', 'LUL1_CODE': 'no label', 'LUL2_CODE': 'no label', 'Shape_Area': 'no label', 'Area_Sqm': 'no label', 'Area_Rai': 'no label', });
lyr_mrt_station_2.set('fieldLabels', {'name': 'no label', 'location': 'no label', 'dcode': 'no label', 'id_mrtline': 'no label', 'id_station': 'no label', 'station_co': 'no label', });
lyr_mrt_line_3.set('fieldLabels', {'name': 'no label', 'num_sta': 'no label', 'id_mrtline': 'no label', });
lyr_THA_roads_4.set('fieldLabels', {'MED_DESCRI': 'no label', 'RTT_DESCRI': 'no label', 'F_CODE_DES': 'no label', 'ISO': 'no label', 'ISOCOUNTRY': 'no label', });
lyr_Buffered_5.set('fieldLabels', {'name': 'no label', 'location': 'no label', 'dcode': 'no label', 'id_mrtline': 'no label', 'id_station': 'no label', 'station_co': 'no label', });
lyr_Buffered_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});