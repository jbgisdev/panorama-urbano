export const getConstants = async () => {
  console.log("************** GET CONSTANS **************");
  const response = await fetch(
    `${import.meta.env.VITE_REACT_APP_API_URL_ALT}/consulta/constantes`
  );
  const data = await response.json();
  console.log("************** GET CONSTANS **************");
  console.log(data);

  // Convertir propiedades que parecen arrays serializados en objetos reales
  Object.keys(data).forEach((key) => {
    if (
      typeof data[key] === "string" &&
      data[key].startsWith("[") &&
      data[key].endsWith("]")
    ) {
      try {
        data[key] = JSON.parse(data[key]);
      } catch (e) {
        console.warn(`No se pudo parsear la propiedad ${key}:`, e);
      }
    }
  });
  data.ID_WEBMAP = import.meta.env.VITE_PUBLIC_WEBMAP;
  data.thumbnailUrl = import.meta.env.VITE_THUMBNAIL_URL;
  constans = data;

  return data;
};

export let constans = {
  //ID_WEBMAP: '12e1af19d42c42fe83a785414e87ee1b',
  //ID_WEBMAP: "e3b486ea5aee4230a14be1d679bcedb3",
  //ID_WEBMAP: "cde058c729e0401cb4dbf817a042363d",
  // Opciones Consulta
  /*  ID_WEBMAP: "d2af7ac624fe413ca6f14cbbe2b0183d",
  OPCION_REFERENCIA: "Referencia Catastral",
  OPCION_DIRECCION: "Dirección Predial",
  OPCION_MATRICULA: "Matrícula Inmobiliaria",
  OPCION_BARRIO: "Barrio",
  NOMBRE_CAPA_TERRENO: "TERRENO",
  NOMBRE_CAMPO_ACTIVIDADES: "poligtipo", //Polig_Tipo
  IMG_DEFAULT:
  "data:image/png;base64, iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAXDIBKE0DHxgljNBAAO9TXL0Y4OHwAAAABJRU5ErkJggg==",
  PREDIOS_SERVICE: ["e_U_TERRENO"],
  CAPA_USOS: ["ACTIVIDADUSOS_"], //["ACTIVIDAD USOS URBANOS _ Actividades"],
  DIRECCIONES_SERVICE: ["Direccion"], //["Gestion_Catastral/Nomenclatura"],
  BARRIOS_SERVICE: ["LIM_Barrio"],
  EDIFICABILIDAD_SERVICE: ["TRATAMIENTOS URBANISTICOS - Tipo"],
  TRATAMIENTOS_SERVICE: ["TRATAMIENTOS URBANISTICOS"],
  ALINEAMIENTO_SERVICE: ["Alineamiento"], //["ALINEAMIENTO2024"],
  ARCILLAS_CAPAS: ["Arcillolitas_laminadas_Perdices"],
  ESTRATIFICACION_SERVICE: ["ESTRATO_1994"],
  NOMENCLATURA_SERVICE: ["Direccion"], // 'Gestion_Catastral/Nomenclatura',
  INSTRUMENTOS_SERVICE: ["IPT_TipoInstrumentoPlanificacion"],
  CLASIFICACION_SUELO_SERVICE: ["UAB_ClasificacionSuelo"],
  INUNDACION_SERVICE: ["Inundación2024"],
  REMOCION_SERVICE: ["Remoción2024"],
  PROTECCION_SERVICE: ["SUELOS DE PROTECCIÓN_2024"],
  RIESGO_REMOCION_SERVICE: ["RiesgoRemocion"],
  NIVEL_INTERVENCION_SERVICE: ["UAB_TratamientoUrbanistico"] */
  //NOMBRE_CAPA_BARRIOS: "BARRIOS",
  //NOMBRE_CAPA_USOS: "ACTIVIDADUSOS_",
  //NOMBRE_CAPA_USOS: "ACTIVIDAD USOS URBANOS _ Tipo Poligono",
  //NOMBRE_CAPA_USOS: "ACTIVIDAD USOS URBANOS -  Actividad",
  //NOMBRE_CAPA_USOS: "ACTIVIDAD USOS URBANOS _ Actividades",
  /*  //? NOMBRE CAPAS
  NOMBRE_PREDIOS_SERVICE: "GGG_e U TERRENO",
  NOMBRE_CAPA_USOS: "ACTIVIDAD USOS URBANOS _ Actividades",
  NOMBRE_DIRECCIONES_SERVICE: "Gestion_Catastral/Nomenclatura",
  NOMBRE_CAPA_BARRIOS: "LIM_Barrio",
  NOMBRE_EDIFICABILIDAD_SERVICE: "TRATAMIENTOS URBANISTICOS - Tipo",
  NOMBRE_TRATAMIENTOS_SERVICE: "TRATAMIENTOS URBANISTICOS",
  NOMBRE_ALINEAMIENTO_SERVICE: "ALINEAMIENTO2024",
  NOMBRE_ARCILLAS_CAPAS: "Arcillolitas_laminadas_Perdices",
  NOMBRE_ESTRATIFICACION_SERVICE: "ESTRATO_1994",
  NOMBRE_NOMENCLATURA_SERVICE: "Direccion", // 'Gestion_Catastral/Nomenclatura',
  NOMBRE_INSTRUMENTOS_SERVICE: "IPT_TipoInstrumentoPlanificacion",
  NOMBRE_CLASIFICACION_SUELO_SERVICE: "UAB_ClasificacionSuelo",
  NOMBRE_INUNDACION_SERVICE: "Inundación2024",
  NOMBRE_REMOCION_SERVICE: "Remoción2024",
  NOMBRE_PROTECCION_SERVICE: "SUELOS DE PROTECCIÓN_2024",
  NOMBRE_RIESGO_REMOCION_SERVICE: "RiesgoRemocion",

  PREDIOS_SERVICE:
    "https://ortoimagen.barranquilla.gov.co/image/rest/services/panorama/PanoramaUrbanoWb/MapServer/3",
  USOS_SERVICE:
    //  "https://services3.arcgis.com/oGYAc07w6wsvgUYr/arcgis/rest/services/ACTIVIDAD_USOS_URBANOS___Actividades/FeatureServer/0",
    "https://services3.arcgis.com/oGYAc07w6wsvgUYr/arcgis/rest/services/ACTIVIDAD_USOS_URBANOS___Tipo_Poligono/FeatureServer/0",
  //'https://services3.arcgis.com/oGYAc07w6wsvgUYr/ArcGIS/rest/services/Actividad_Usos_Urbanos___Actividad/FeatureServer/0',`
  //"https://services3.arcgis.com/oGYAc07w6wsvgUYr/arcgis/rest/services/ACTIVIDAD_USOS_URBANOS___Actividades/FeatureServer/0",

  //!No usada
  VIAS_SERVICE:
    "https://services3.arcgis.com/oGYAc07w6wsvgUYr/ArcGIS/rest/services/MapPanoramaV2_WFL1/FeatureServer/4",

  //!No usada
  MANZANAS_SERVICE:
    "https://services3.arcgis.com/oGYAc07w6wsvgUYr/ArcGIS/rest/services/MapPanoramaV2_WFL1/FeatureServer/2",

  //* Hecha
  DIRECCIONES_SERVICE:
    "https://ortoimagen.barranquilla.gov.co/image/rest/services/Gestion_Catastral/Nomenclatura/MapServer/0",

  //* Hecha
  BARRIOS_SERVICE:
    //"https://services3.arcgis.com/oGYAc07w6wsvgUYr/ArcGIS/rest/services/Barrios_OK/FeatureServer/0",
    "https://ortoimagen.barranquilla.gov.co/image/rest/services/panorama/PanoramaUrbanoWb/MapServer/1",

  //! No se encuentra
  NIVEL_INTERVENCION_SERVICE:
    "https://ortoimagen.barranquilla.gov.co/image/rest/services/panorama/PanoramaUrbanoWb/MapServer/7", //7

  //* Hecha
  EDIFICABILIDAD_SERVICE:
    "https://ortoimagen.barranquilla.gov.co/image/rest/services/panorama/PanoramaUrbanoWb/MapServer/8",

  //* Hecha
  TRATAMIENTOS_SERVICE:
    "https://services3.arcgis.com/oGYAc07w6wsvgUYr/ArcGIS/rest/services/TRATAMIENTOS_URBANISTICOS_2024/FeatureServer/0",

  //* Hecha
  ALINEAMIENTO_SERVICE:
    "https://ortoimagen.barranquilla.gov.co/image/rest/services/panorama/PanoramaUrbanoWb/MapServer/5",

  //* Hecha
  ARCILLAS_CAPAS:
    "https://services3.arcgis.com/oGYAc07w6wsvgUYr/arcgis/rest/services/Arcillolitas_laminadas_Perdices/FeatureServer/0",

  //* Hecha
  ESTRATIFICACION_SERVICE:
    //  "https://ortoimagen.barranquilla.gov.co/image/rest/services/panorama/PanoramaUrbanoWb/MapServer/0",
    "https://services3.arcgis.com/oGYAc07w6wsvgUYr/arcgis/rest/services/ESTRATO_1994/FeatureServer/0",

  //* Hecha
  NOMENCLATURA_SERVICE:
    "https://ortoimagen.barranquilla.gov.co/image/rest/services/Gestion_Catastral/Nomenclatura/MapServer/0",

  //* Hecha
  INSTRUMENTOS_SERVICE:
    "https://ortoimagen.barranquilla.gov.co/image/rest/services/panorama/PanoramaUrbanoWb/MapServer/11",

  //* Hecha
  CLASIFICACION_SUELO_SERVICE:
    "https://ortoimagen.barranquilla.gov.co/image/rest/services/panorama/PanoramaUrbanoWb/MapServer/18",

  //* Hecha
  INUNDACION_SERVICE:
    //"https://services3.arcgis.com/oGYAc07w6wsvgUYr/arcgis/rest/services/INUNDACI%C3%93N_/FeatureServer/0",
    "https://services3.arcgis.com/oGYAc07w6wsvgUYr/arcgis/rest/services/Inundación2024/FeatureServer/0",

  //* Hecha
  REMOCION_SERVICE:
    //"https://services3.arcgis.com/oGYAc07w6wsvgUYr/arcgis/rest/services/REMOCIÓN_crucefinal/FeatureServer/0",
    "https://services3.arcgis.com/oGYAc07w6wsvgUYr/arcgis/rest/services/Remoción2024/FeatureServer/0",

  //! No se encuentra
  PROTECCION_SERVICE:
    //"https://services3.arcgis.com/oGYAc07w6wsvgUYr/ArcGIS/rest/services/SUELOS_DE_PROTECCIÓN_2024/FeatureServer/0",
    "https://services3.arcgis.com/oGYAc07w6wsvgUYr/arcgis/rest/services/SUELOS_DE_PROTECCI%C3%93N_2024/FeatureServer/0",

  //* Hecha
  RIESGO_REMOCION_SERVICE:
    "https://services3.arcgis.com/oGYAc07w6wsvgUYr/ArcGIS/rest/services/RiesgoRemoción/FeatureServer/0",
 */
};
//080010103000001380906900000627
