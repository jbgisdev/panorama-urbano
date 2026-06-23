import { constans } from "../../../global/constants/constants.js";
import axios from "axios";

export class GlobalVars {
  static viewMap;
  static polygonGraphic;
  static refPredio;
  static queryParamsPredio;
  static queryParamsDireccion;
  static queryParamsBarrio;
  static queryParamsNivel;
  static queryParamsAlineamiento;
  static queryParamsEstratificacion;
  static queryParamsNomenclatura;
  static queryParamsInstrumentos;
  //
  static queryConsultaPredio;
  static queryConsultaDireccion;
  static queryConsultaBarrio;
  static queryConsultaUsos;
  static queryConsultaNivel;
  static queryConsultaEdificabilidad;
  static queryConsultaAlineamiento;
  static queryConsultaEstratificacion;
  static queryConsultaNomenclatura;
  static queryConsultaInstrumentos;
  static queryConsultaClasificacionSuelo;
  static queryConsultaInundacion;
  static queryConsultaRemocion;
  static queryConsultaProteccion;
  static queryConsultaEstandar;

  static predioLocalizado = false;
  static featurePredio = false;
  static layerBarrios;

  static mapLoaded = false;
  static listeners = [];

  static onChange(callback) {
    this.listeners.push(callback);
  }

  static offChange(callback) {
    this.listeners = this.listeners.filter((listener) => listener !== callback);
  }

  static setMapLoaded(value) {
    this.mapLoaded = value;
    this.listeners.forEach((callback) => callback());
  }
}

const consultaCapas = (result, isBlocked, callback) => {
  const capas = [
    {
      name: constans.BARRIOS_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaBarrio.executeQueryJSON(
          constans.BARRIOS_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.DIRECCIONES_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaDireccion.executeQueryJSON(
          constans.DIRECCIONES_SERVICE[2],
          GlobalVars.queryParamsDireccion
        ),
    },
    {
      name: constans.ALINEAMIENTO_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaAlineamiento.executeQueryJSON(
          constans.ALINEAMIENTO_SERVICE[2],
          GlobalVars.queryParamsAlineamiento
        ),
    },
    {
      name: constans.ESTRATIFICACION_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaEstratificacion.executeQueryJSON(
          constans.ESTRATIFICACION_SERVICE[2],
          GlobalVars.queryParamsEstratificacion
        ),
    },
    {
      name: constans.NOMENCLATURA_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaNomenclatura.executeQueryJSON(
          constans.NOMENCLATURA_SERVICE[2],
          GlobalVars.queryParamsNomenclatura
        ),
    },
    {
      name: constans.CAPA_USOS_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaUsos.executeQueryJSON(
          constans.CAPA_USOS_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.EDIFICABILIDAD_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaEdificabilidad.executeQueryJSON(
          constans.EDIFICABILIDAD_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.INSTRUMENTOS_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaInstrumentos.executeQueryJSON(
          constans.INSTRUMENTOS_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.PLANES_PARCIALES_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaInstrumentos.executeQueryJSON(
          constans.PLANES_PARCIALES_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.TRATAMIENTOS_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaNivel.executeQueryJSON(
          constans.TRATAMIENTOS_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.CLASIFICACION_SUELO_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaClasificacionSuelo.executeQueryJSON(
          constans.CLASIFICACION_SUELO_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.NIVEL_INTERVENCION_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaNivel.executeQueryJSON(
          constans.NIVEL_INTERVENCION_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.INUNDACION_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaInundacion.executeQueryJSON(
          constans.INUNDACION_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.REMOCION_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaRemocion.executeQueryJSON(
          constans.REMOCION_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.PROTECCION_SERVICE[2] || constans.CAPA_USOS_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaProteccion.executeQueryJSON(
          constans.PROTECCION_SERVICE[2] || constans.CAPA_USOS_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.RIESGO_REMOCION_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaProteccion.executeQueryJSON(
          constans.RIESGO_REMOCION_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.ARCILLAS_CAPA_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaProteccion.executeQueryJSON(
          constans.ARCILLAS_CAPA_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.PIEZAS_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaProteccion.executeQueryJSON(
          constans.PIEZAS_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.ESPACIO_PROPUESTO_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaProteccion.executeQueryJSON(
          constans.ESPACIO_PROPUESTO_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.ESPACIO_EFECTIVO_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaProteccion.executeQueryJSON(
          constans.ESPACIO_EFECTIVO_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
    {
      name: constans.LOCALIDAD_SERVICE[1],
      fn: () =>
        GlobalVars.queryConsultaProteccion.executeQueryJSON(
          constans.LOCALIDAD_SERVICE[2],
          GlobalVars.queryParamsBarrio
        ),
    },
  ];

  Promise.allSettled(capas.map((c) => c.fn()))
    .then((results) => {
      const { safeResults, errorResults } = results.reduce(
        (acc, r, idx) => {
          if (r.status === "fulfilled") {
            acc.safeResults.push(r.value);
          } else {
            acc.safeResults.push({ features: [] });
            acc.errorResults.push({
              capa: capas[idx].name,
              error: r.reason.message,
            });
          }
          return acc;
        },
        { safeResults: [], errorResults: [] }
      );

      const warning =
        errorResults.length == 0
          ? null
          : errorResults.map((e, i) => (
            <p key={i}>
              Hay un error al momento de consultar la{" "}
              <strong>{e.capa}</strong> ({e.error})
            </p>
          ));

      const [
        resBarrios,
        resultDireccion,
        resultAlineamiento,
        resultEstratificacion,
        resultNomenclatura,
        resUsos,
        resEdificabilidad,
        resInstrumentos,
        resPlanesParciales,
        resTratamiento,
        resClasificacion,
        resNivel,
        resInundacion,
        resRemocion,
        resProteccion,
        resRiesgo,
        resArcilla,
        resPieza,
        resEspacioEfec,
        resEspacioProp,
        resLocalidad,
      ] = safeResults;

      console.log(resultDireccion);

      if (resBarrios.features.length > 0) {
        callback({
          data: [],
          mapa: GlobalVars.viewMap,
          unidad: GlobalVars.refPredio,
          predio: result,
          direccion: resultDireccion.features[0],
          barrio: resBarrios,
          usos: resUsos,
          nivel: resNivel,
          edificabilidad: resEdificabilidad,
          alineamiento: resultAlineamiento,
          estratificacion: resultEstratificacion,
          nomenclatura: resultNomenclatura,
          instrumentos: resInstrumentos,
          planesParciales: resPlanesParciales,
          clasificacion: resClasificacion,
          geometria: GlobalVars.polygonGraphic,
          inundacion: resInundacion,
          remocion: resRemocion,
          proteccion: constans.PROTECCION_SERVICE[2] ? resProteccion : {},
          riesgoRemocion: resRiesgo,
          tratamiento: resTratamiento,
          arcilla: resArcilla,
          piezaUrbana: resPieza,
          espacioPropuesto: resEspacioProp,
          espacioEfectivo: resEspacioEfec,
          localidad: resLocalidad,
          warning: !!warning,
          msg: warning ? warning : "",
          isBlocked: isBlocked,
        });
      } else {
        callback({
          data: [],
          mapa: GlobalVars.viewMap,
          unidad: GlobalVars.refPredio,
          predio: result,
          direccion: resultDireccion.features[0],
          barrio: "",
          usos: resUsos,
          nivel: resNivel,
          edificabilidad: resEdificabilidad,
          alineamiento: resultAlineamiento,
          estratificacion: resultEstratificacion,
          nomenclatura: resultNomenclatura,
          instrumentos: resInstrumentos,
          planesParciales: resPlanesParciales,
          clasificacion: resClasificacion,
          geometria: GlobalVars.polygonGraphic,
          inundacion: resInundacion,
          remocion: resRemocion,
          proteccion: constans.PROTECCION_SERVICE[2] ? resProteccion : {},
          riesgoRemocion: resRiesgo,
          tratamiento: resTratamiento,
          arcilla: resArcilla,
          piezaUrbana: resPieza,
          espacioPropuesto: resEspacioProp,
          espacioEfectivo: resEspacioEfec,
          localidad: resLocalidad,
          warning: !!warning,
          msg: warning ? warning : "",
          isBlocked: isBlocked,
        });
      }
    })
    .catch((error) => {
      console.error(error);
      callback({
        error: "error",
        msg: `Ha surgido un error. Comuniquese con el administrador e intente más tarde. ${error}`,
      });
    });
};

export function getMap(callback) {
  callback({
    mapa: GlobalVars.viewMap,
    barrios: GlobalVars.featurePredio,
    geometria: GlobalVars.polygonGraphic,
  });
}

function isReferenciaBlocked(referencia) {
  const options = {
    method: "GET",
    url: `${import.meta.env.VITE_REACT_APP_API_URL_ALT
      }/consulta/referencia-prohibida/${referencia}`,
    //url: `http://localhost:9000/PanoramaUrbano/consulta/referencia-prohibida/${referencia}`
  };

  return new Promise((resolve) => {
    axios
      .request(options)
      .then(function (response) {
        if (response.data.status === "blocked") {
          resolve(response.data);
        } else {
          resolve(false);
        }
      })
      .catch(function (error) {
        console.error(error);
        resolve(null);
      });
  });
}

export function getBarrios(callback) {
  GlobalVars.layerBarrios
    .queryFeatures({
      where: `1=1`, //`barrio <> '<NULO>'`,
      outFields: ["*"],
      orderByFields: ["barrio"],
      returnGeometry: true,
    })
    .then(function (results) {
      var result = results.features;
      callback({
        mapa: GlobalVars.viewMap,
        barrios: result,
        geometria: GlobalVars.polygonGraphic,
      });
    });
}

export async function consultarGeometriaReferencia(referencia, callback) {
  GlobalVars.viewMap.graphicsLayer.removeAll();

  let refCon = referencia.substring(16, 17);

  if (refCon == "5") {
    referencia = referencia.substring(0, 16) + "000000000";
  } else if (refCon == "9") {
    referencia = referencia.substring(0, 17) + "00000000";
  }

  //GlobalVars.queryParamsPredio.where = `CODIGO = '08001${referencia}' and ESTADOPRED = 1`; //Padre
  GlobalVars.queryParamsPredio.where = `name = '08001${referencia}'`; //Padre

  Promise.all([
    GlobalVars.queryConsultaPredio.executeQueryJSON(
      //constans.PREDIOS_SERVICE[2],
      constans.TERRENOS_SERVICE[2],
      GlobalVars.queryParamsPredio
    ),
  ])
    .then(([resultPredios]) => {
      if (resultPredios.features.length > 0) {
        let result = resultPredios.features[0];
        if (result) {
          GlobalVars.polygonGraphic.geometry = result.geometry;
          callback({
            geometria: GlobalVars.polygonGraphic,
            predio: result,
          });
        }
      } else {
        GlobalVars.viewMap.graphics.removeAll();
        callback({
          error: "error",
          msg: `Referencia Catastral 08001${referencia} no encontrada`,
        });
      }
    })
    .catch(function (errorPredios) {
      console.error("Error en la consulta: ", errorPredios);
    });
}

export async function consultarReferencia(referencia, callback) {
  GlobalVars.refPredio = `${referencia}`;

  GlobalVars.viewMap.graphicsLayer.removeAll();
  /*   const mensajeProhibido = `El predio en consulta se ubica dentro del área sobre la que gravita decisión administrativa que
       limita el desarrollo de edificaciones, por lo que no se puede brindar en este momento información ,
        para mayor información realice su consulta en el siguiente enlace...`; */

  //const response = await fetch("/jsons/direccionesNoPermitidas.json"); // ruta desde 'public'
  //const { referencias, direcciones } = direccionesNoPermitidas; //await response.json();

  let refCon = referencia.substring(16, 17);

  if (refCon == "5") {
    referencia = referencia.substring(0, 16) + "000000000";
  } else if (refCon == "9") {
    referencia = referencia.substring(0, 17) + "00000000";
  }

  console.log(referencia);
  console.log(constans);

  // GlobalVars.queryParamsPredio.where = `CODIGO = '08001${referencia}' and ESTADOPRED = 1`; //Padre

  //GlobalVars.queryParamsPredio.where = `name = '08001${referencia}'`; //Padre
  GlobalVars.queryParamsPredio.where = `${constans.Param_Predio} = '08001${referencia}'`; //Padre

  //GlobalVars.queryParamsDireccion.where = `Codigo_Pos = '08001${referencia}'`;

  //  GlobalVars.queryParamsDireccion.where = `Codigo_1 = '08001${referencia}'`;
  GlobalVars.queryParamsDireccion.where = `${constans.Param_Direccion} = '08001${referencia}'`;


  GlobalVars.queryParamsNivel.where = `REFERENCIA_CATASTRAL = '08001${referencia}'`; //Padre

  //GlobalVars.queryParamsAlineamiento.where = `Codigo = '08001${referencia}'`; //Padre
  GlobalVars.queryParamsAlineamiento.where = `${constans.Param_Alineamiento} = '08001${referencia}'`; //Padre

  //GlobalVars.queryParamsEstratificacion.where = `Codigo = '08001${referencia}'`; //Unidad


  //GlobalVars.queryParamsEstratificacion.where = `Name = '08001${referencia}'`; //Unidad
  GlobalVars.queryParamsEstratificacion.where = `${constans.Param_Estratificacion} = '08001${referencia}'`; //Unidad


  //GlobalVars.queryParamsNomenclatura.where = `Codigo_Pos = '08001${GlobalVars.refPredio}'`; //Unidad
  //GlobalVars.queryParamsNomenclatura.where = `Codigo = '08001${GlobalVars.refPredio}'`; //Unidad

  //GlobalVars.queryParamsNomenclatura.where = `Codigo_1  = '08001${referencia}'`; //Unidad
  GlobalVars.queryParamsNomenclatura.where = `${constans.Param_Nomenclatura}  = '08001${referencia}'`; //Unidad

  Promise.all([
    GlobalVars.queryConsultaPredio.executeQueryJSON(
      //constans.PREDIOS_SERVICE[2],
      constans.TERRENOS_SERVICE[2],
      GlobalVars.queryParamsPredio
    ),
  ])
    .then(async ([resultPredios]) => {
      if (resultPredios.features.length > 0) {
        console.log('resultPredios', resultPredios);

        let result = resultPredios.features[0];
        GlobalVars.predioLocalizado = true;

        if (result) {
          const isBlocked =
            (await isReferenciaBlocked(`08001${referencia}`))?.result ?? false;

          GlobalVars.polygonGraphic.geometry = result.geometry;
          //GlobalVars.queryParamsBarrio.geometry = result.geometry.centroid;
          GlobalVars.queryParamsBarrio.geometry = result.geometry;
          GlobalVars.queryParamsBarrio.where = null;
          /* const usosParams = GlobalVars.queryParamsBarrio;
            usosParams.geometry = usosParams.geometry.centroid; */

          consultaCapas(result, isBlocked, callback);
        }
      } else {
        GlobalVars.viewMap.graphics.removeAll();
        GlobalVars.predioLocalizado = false;

        callback({
          error: "error",
          msg: `Referencia Catastral 08001${referencia} no encontrada`,
        });
      }
    })
    .catch(function (errorPredios) {
      console.error("Error en la consulta: ", errorPredios);
    });
}

export async function consultarReferenciaNomenclatura(referencia, callback) {
  GlobalVars.refPredio = `${referencia}`;

  GlobalVars.viewMap.graphicsLayer.removeAll();

  console.log(referencia);
  console.log(constans);

  GlobalVars.queryParamsPredio.where = `${constans.Param_Predio} = '08001${referencia}'`; //Padre

  GlobalVars.queryParamsDireccion.where = `${constans.Param_Direccion} = '08001${referencia}'`;

  GlobalVars.queryParamsNivel.where = `REFERENCIA_CATASTRAL = '08001${referencia}'`; //Padre

  GlobalVars.queryParamsAlineamiento.where = `${constans.Param_Alineamiento} = '08001${referencia}'`; //Padre

  GlobalVars.queryParamsEstratificacion.where = `${constans.Param_Estratificacion} = '08001${referencia}'`; //Unidad

  GlobalVars.queryParamsNomenclatura.where = `${constans.Param_Nomenclatura}  = '08001${referencia}'`; //Unidad
  GlobalVars.queryParamsNomenclatura.returnGeometry = true;

  Promise.all([
    GlobalVars.queryConsultaNomenclatura.executeQueryJSON(
      constans.NOMENCLATURA_SERVICE[2],
      GlobalVars.queryParamsNomenclatura,
    ),
  ])
    .then(async ([resultQuery]) => {
      if (resultQuery.features.length > 0) {
        console.log('resultQuery', resultQuery);

        let result = resultQuery.features[0];
        GlobalVars.predioLocalizado = true;

        if (result) {
          const isBlocked =
            (await isReferenciaBlocked(`08001${referencia}`))?.result ?? false;

          GlobalVars.polygonGraphic.geometry = result.geometry;
          GlobalVars.queryParamsBarrio.geometry = result.geometry;
          GlobalVars.queryParamsBarrio.where = null;

          consultaCapas(result, isBlocked, callback);
        }
      } else {
        GlobalVars.viewMap.graphics.removeAll();
        GlobalVars.predioLocalizado = false;

        callback({
          error: "error",
          msg: `Referencia Catastral 08001${referencia} no encontrada`,
        });
      }
    })
    .catch(function (errorPredios) {
      console.error("Error en la consulta: ", errorPredios);
    });
}
export async function consultarReferenciaEstratificacion(referencia, layer, callback) {
  GlobalVars.refPredio = `${referencia}`;

  GlobalVars.viewMap.graphicsLayer.removeAll();

  console.log(referencia);
  console.log(constans);

  GlobalVars.queryParamsPredio.where = `${constans.Param_Predio} = '08001${referencia}'`; //Padre

  GlobalVars.queryParamsDireccion.where = `${constans.Param_Direccion} = '08001${referencia}'`;

  GlobalVars.queryParamsNivel.where = `REFERENCIA_CATASTRAL = '08001${referencia}'`; //Padre

  GlobalVars.queryParamsAlineamiento.where = `${constans.Param_Alineamiento} = '08001${referencia}'`; //Padre

  GlobalVars.queryParamsNomenclatura.where = `${constans.Param_Nomenclatura}  = '08001${referencia}'`; //Unidad
  GlobalVars.queryParamsNomenclatura.returnGeometry = true;

  //GlobalVars.queryParamsEstratificacion.where = `${constans.Param_Estratificacion} = '08001${referencia}'`; //Unidad
  GlobalVars.queryParamsEstratificacion.where = `name = '08001${referencia}'`; //Unidad
  GlobalVars.queryParamsEstratificacion.returnGeometry = true;
  GlobalVars.queryParamsEstratificacion.outFields = ["*"];


  Promise.all([
    GlobalVars.queryConsultaEstratificacion.executeQueryJSON(
      `${layer.url}/${layer.layerId}`,
      GlobalVars.queryParamsEstratificacion,
    ),
  ])
    .then(async ([resultQuery]) => {
      if (resultQuery.features.length > 0) {
        console.log('resultQuery', resultQuery);

        let result = resultQuery.features[0];
        GlobalVars.predioLocalizado = true;

        if (result) {
          const isBlocked =
            (await isReferenciaBlocked(`08001${referencia}`))?.result ?? false;

          GlobalVars.polygonGraphic.geometry = result.geometry;
          GlobalVars.queryParamsBarrio.geometry = result.geometry;
          GlobalVars.queryParamsBarrio.where = null;

          consultaCapas(result, isBlocked, callback);
        }
      } else {
        GlobalVars.viewMap.graphics.removeAll();
        GlobalVars.predioLocalizado = false;

        callback({
          error: "error",
          msg: `Referencia Catastral 08001${referencia} no encontrada`,
        });
      }
    })
    .catch(function (errorPredios) {
      console.error("Error en la consulta: ", errorPredios);
    });
}

export function seleccionarDirecciones(direccion, dirAlt, callback) {
  let whereDir = `Direccion LIKE '%${direccion.replace("  ", " ")}%'`;

  dirAlt.forEach((d) => {
    whereDir += ` OR Direccion LIKE '%${d.trim()}%'`;
  });

  whereDir += " OR 1<>1";

  GlobalVars.queryParamsDireccion.where = whereDir;

  /* `Direccion LIKE '%${direccion.replace(
    "  ",
    " "
  )}%' OR Direccion LIKE '%${dirAlt}%'`; */

  Promise.all([
    GlobalVars.queryConsultaDireccion.executeQueryJSON(
      constans.DIRECCIONES_SERVICE[2],
      GlobalVars.queryParamsDireccion
    ),
  ])
    .then(([resultDireccion]) => {
      console.log(resultDireccion);

      if (resultDireccion.features.length > 0) {
        callback({
          data: resultDireccion.features,
        });
      } else {
        GlobalVars.viewMap.graphics.removeAll();

        callback({
          data: [],
          error: "error",
          msg: `Dirección ${direccion} no encontrada`,
        });
      }
    })
    .catch(function (err) {
      console.error("Error en la consulta: ", err);
      callback({ error: "error", msg: `Error en la consulta` });
    });
}

export async function consultarDireccion(direccion, refCat, callback) {
  //GlobalVars.queryParamsDireccion.where = `Direccion LIKE '${direccion}%'`;
  GlobalVars.queryParamsDireccion.where = `${constans.Param_DireccionConsulta} LIKE '${direccion}%'`;
  GlobalVars.viewMap.graphicsLayer.removeAll();

  Promise.all([
    GlobalVars.queryConsultaDireccion.executeQueryJSON(
      constans.DIRECCIONES_SERVICE[2],
      GlobalVars.queryParamsDireccion
    ),
  ])
    .then(([resultDireccion]) => {
      console.log(resultDireccion);
      if (resultDireccion.features.length > 0) {
        let result_dir = resultDireccion.features.find(
          //(f) => f.attributes.Codigo_Pos == refCat
          (f) => f.attributes.Codigo_1 == refCat
        );

        if (result_dir) {
          console.log(result_dir);

          //let ref = result_dir.attributes.Codigo_Pos;
          let ref = result_dir.attributes.Codigo_1;
          const originalRef = result_dir.attributes.Codigo_1;
          GlobalVars.refPredio = `${ref.substring(5)}`;

          let refCon = ref.substring(21, 22);

          if (refCon == "5") {
            ref = ref.substring(0, 21) + "000000000";
          } else if (refCon == "9") {
            ref = ref.substring(0, 22) + "00000000";
          }

          /*   let refCon = ref.substring(21, 22);

          if (refCon == "5" || refCon == "9") {
            ref = ref.substring(0, 21) + "000000000";
          } */

          // GlobalVars.queryParamsPredio.where = `CODIGO = '${ref}'`;

          //GlobalVars.queryParamsPredio.where = `name = '${ref}'`;
          GlobalVars.queryParamsPredio.where = `${constans.Param_Predio} = '${ref}'`;

          GlobalVars.queryParamsNivel.where = `REFERENCIA_CATASTRAL = '${ref}'`;

          //GlobalVars.queryParamsAlineamiento.where = `Codigo = '${ref}'`;
          GlobalVars.queryParamsAlineamiento.where = `${constans.Param_Alineamiento} = '${ref}'`;


          //GlobalVars.queryParamsEstratificacion.where = `Name = '${ref}'`;
          GlobalVars.queryParamsEstratificacion.where = `${constans.Param_Estratificacion} = '${ref}'`;
          //GlobalVars.queryParamsNomenclatura.where = `Codigo_Pos = '${ref}'`;
          //GlobalVars.queryParamsNomenclatura.where = `Codigo = '${ref}'`;
          //GlobalVars.queryParamsNomenclatura.where = `Codigo = '${originalRef}'`;

          //GlobalVars.queryParamsNomenclatura.where = `Codigo_1 = '${ref}'`;
          GlobalVars.queryParamsNomenclatura.where = `${constans.Param_Nomenclatura} = '${ref}'`;

          Promise.all([
            GlobalVars.queryConsultaPredio.executeQueryJSON(
              //constans.PREDIOS_SERVICE[2],
              constans.TERRENOS_SERVICE[2],
              GlobalVars.queryParamsPredio
            ),
          ]).then(async ([resultPredios]) => {
            GlobalVars.predioLocalizado = true;

            if (resultPredios.features.length > 0) {
              const isBlocked =
                (await isReferenciaBlocked(ref))?.result ?? false;

              let result = resultPredios.features[0];
              GlobalVars.predioLocalizado = true;

              if (result) {
                GlobalVars.polygonGraphic.geometry = result.geometry;
                GlobalVars.queryParamsBarrio.geometry = result.geometry;
                //GlobalVars.queryParamsBarrio.geometry = result.geometry.centroid;
                GlobalVars.queryParamsBarrio.where = null;

                consultaCapas(result, isBlocked, callback);
              }
            } else {
              GlobalVars.viewMap.graphics.removeAll();
              GlobalVars.predioLocalizado = false;

              callback({
                error: "error",
                msg: `Referencia Catastral ${result_dir.attributes.Codigo_1} no encontrada`,
              });
            }
          });
        } else {
          GlobalVars.viewMap.graphics.removeAll();
          GlobalVars.predioLocalizado = false;

          callback({
            error: "error",
            msg: `Dirección ${direccion} no encontrada`,
          });
        }
      } else {
        GlobalVars.viewMap.graphics.removeAll();
        GlobalVars.predioLocalizado = false;

        callback({
          error: "error",
          msg: `Dirección ${direccion} no encontrada`,
        });
      }
    })
    .catch(function (errorPredios) {
      console.error("Error en la consulta: ", errorPredios);
    });
}

export function consultarBarrio(barrio, callback) {
  //GlobalVars.queryParamsBarrio.where = `barrio = '${barrio}'`;
  GlobalVars.queryParamsBarrio.where = `${constans.Param_Barrio} = '${barrio}'`;
  GlobalVars.queryParamsBarrio.geometry = {};

  Promise.all([
    GlobalVars.queryConsultaBarrio.executeQueryJSON(
      constans.BARRIOS_SERVICE[2],
      GlobalVars.queryParamsBarrio
    ),
  ])
    .then(([resultBarrios]) => {
      if (resultBarrios.features.length > 0) {
        let result = resultBarrios.features[0];

        if (result) {
          if (resultBarrios.features.length > 0) {
            callback({
              barrio: resultBarrios,
              geometry: result.geometry,
            });
          } else {
            callback({
              barrio: "",
            });
          }
        }
      } else {
        callback({
          error: "error",
          barrio: barrio,
          msg: `Barrio no encontrado`,
        });
      }
    })
    .catch(function (errorPredios) {
      console.error("Error en la consulta: ", errorPredios);
    });
}

export function consultarMatricula(matricula, callback) {
  GlobalVars.queryParamsPredio.where = `FMI = '040-${matricula}'`;

  Promise.all([
    GlobalVars.queryConsultaPredio.executeQueryJSON(
      constans.PREDIOS_SERVICE[2],
      GlobalVars.queryParamsPredio
    ),
  ])
    .then(([resultPredios]) => {
      if (resultPredios.features.length > 0) {
        let result = resultPredios.features[0];
        GlobalVars.predioLocalizado = true;

        if (result) {
          GlobalVars.polygonGraphic.geometry = result.geometry;
          GlobalVars.queryParamsBarrio.geometry = result.geometry;
          GlobalVars.queryParamsBarrio.where = null;
          GlobalVars.queryParamsDireccion.where = `numero_predial = '${result.attributes.CODIGO}'`;
          GlobalVars.queryParamsNivel.where = `REFERENCIA_CATASTRAL = '${result.attributes.CODIGO}'`;

          Promise.all([
            GlobalVars.queryConsultaDireccion.executeQueryJSON(
              constans.DIRECCIONES_SERVICE[2],
              GlobalVars.queryParamsDireccion
            ),
            GlobalVars.queryConsultaNivel.executeQueryJSON(
              constans.NIVEL_INTERVENCION_SERVICE[2],
              GlobalVars.queryParamsNivel
            ),
            GlobalVars.queryConsultaBarrio.executeQueryJSON(
              constans.BARRIOS_SERVICE[2],
              GlobalVars.queryParamsBarrio
            ),
            GlobalVars.queryConsultaUsos.executeQueryJSON(
              constans.CAPA_USOS_SERVICE[2],
              GlobalVars.queryParamsBarrio
            ),
          ]).then(
            ([resultDireccion, resultNivel, resultBarrios, resultUsos]) => {
              if (resultBarrios.features.length > 0) {
                callback({
                  data: [],
                  mapa: GlobalVars.viewMap,
                  predio: result,
                  direccion: resultDireccion,
                  barrio: resultBarrios,
                  usos: resultUsos,
                  nivel: resultNivel,
                  geometria: GlobalVars.polygonGraphic,
                });
              } else {
                callback({
                  data: [],
                  mapa: GlobalVars.viewMap,
                  predio: result,
                  direccion: resultDireccion,
                  barrio: "",
                  usos: resultUsos,
                  nivel: resultNivel,
                  geometria: GlobalVars.polygonGraphic,
                });
              }
            }
          );
        }
      } else {
        GlobalVars.viewMap.graphics.removeAll();
        GlobalVars.predioLocalizado = false;

        callback({
          error: "error",
          msg: `Matrícula Inmobiliaria 040-${matricula} no encontrada`,
        });
      }
    })
    .catch(function (errorPredios) {
      console.error("Error en la consulta: ", errorPredios);
    });
}
