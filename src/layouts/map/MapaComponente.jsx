import React, { useEffect, useState, useContext, useRef, useMemo } from "react";
import { loadModules } from "esri-loader";
import MuiAlert from "@mui/material/Alert";
import { makeStyles } from "@mui/styles";
import { styled } from "@mui/material/styles";
import { constans } from "../../global/index";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import ReactLoading from "react-loading";
import { NameContext } from "../../global/index";
import { GlobalVars } from "./sharedMapFunctions/SharedMapFunctions";
import "./components/ActionButton.css";
import { createRoot } from "react-dom/client";
import { Box, Stack, TextField } from "@mui/material";

import { registerExpand } from "../../global/utils/expandStore";

import "@esri/calcite-components/dist/calcite/calcite.css";
import { defineCustomElements } from "@esri/calcite-components/dist/loader";
import { GoToComponent } from "./components/GoToComponent";
import { UserComponent } from "./components/UserComponent";
import useAuthStore from "../../global/store/authStore";
import { UserActionsComponent } from "./components/UserActions";
import { BarriosFaltantesComponente } from "./components/adminComponents/BarriosFalComp";
import { AdminActionsComponent } from "./components/AdminActions";
import IndicadoresComponent from "./components/userComponents/IndicadoresComponent";
//import EditNomenclaturaComponent from "./components/userComponents/EditNomenclaturaComponent";

import { driver } from "driver.js";
import confetti from "canvas-confetti";
import "driver.js/dist/driver.css";

const STORAGE_KEY = "csj_tour_completado";

defineCustomElements(window);
//import {

/* let viewMap;
let featurePredio;
let polygonGraphic;
let refPredio;
let queryParamsPredio;
let queryParamsDireccion;
let queryParamsBarrio;
let queryParamsNivel;
let queryParamsAlineamiento;
let queryParamsEstratificacion;
let queryParamsNomenclatura;
let queryParamsInstrumentos;
let queryConsultaPredio;
let queryConsultaDireccion;
let queryConsultaBarrio;
let queryConsultaUsos;
let queryConsultaNivel;
let queryConsultaEdificabilidad;
let queryConsultaAlineamiento;
let queryConsultaEstratificacion;
let queryConsultaNomenclatura;
let queryConsultaInstrumentos;
let queryConsultaClasificacionSuelo;
let queryConsultaInundacion;
let queryConsultaRemocion;
let layerBarrios;
 */
//} from "../sharedMapFunctions/SharedMapFunctions";

const mediaQueryStyles = makeStyles((theme) => ({
  // styles for large screens (height < 1200px)
  largeScreenStyles: {
    [theme.breakpoints.up("lg")]: {
      minHeight: "calc(100vh - 25px)",
    },
  },
  // styles for extra large screens (height <= 1536px)
  extraLargeScreenStyles: {
    [theme.breakpoints.down("xl")]: {},
  },
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));

export const MapaComponente = (props) => {
  // const { setName } = useContext(NameContext);

  const user = useAuthStore((state) => state.user);

  const expandWidgets = useRef([]);

  const layerIndex = useRef(null);

  const highlightHandleRef = useRef(null);

  const [openIndDiag, setOpenIndDiag] = useState(false);
  const [openNomDiag, setOpenNomDiag] = useState(false);

  const [map, setMap] = useState(null);
  const [view, setView] = useState(null);
  //const mediaQuerys = mediaQueryStyles();
  const [valueTabUso, setValueTabUso] = useState(0);
  const [valueTabOtros, setValueTabOtros] = useState(0);

  const [openCertificados, setOpenCertificados] = useState(false);

  const [predioConsultado, setPredioConsultado] = useState(false);
  const [mensajeConsulta, setMensajeConsulta] = useState("");
  const [openDialogUso, setOpenDialogUso] = useState(false);
  const [openDialogOtros, setOpenDialogOtros] = useState(false);
  const [open, setOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  const [snackbarOpen, setSnackbarOpen] = useState({
    openSB: false,
    vertical: "top",
    horizontal: "center",
    colorSB: "dark",
    tipoCertificado: "",
  });
  const { vertical, horizontal, openSB, colorSB, tipoCertificado } =
    snackbarOpen;

  const driverObj = useMemo(
    () =>
      driver({
        showProgress: true,
        progressText: '{{current}} de {{total}}',
        animate: true,
        nextBtnText: "Siguiente",
        prevBtnText: "Volver",
        doneBtnText: "¡Comenzar!",
        onDestroyed: (element, step) => {
          localStorage.setItem(STORAGE_KEY, "true");
          if (
            step &&
            step.popover &&
            step.popover.description ===
            "Ahora estás listo para explorar todo el potencial geográfico de la ciudad. ¡Adelante!"
          ) {
            confetti({
              particleCount: 15,
              scalar: 0.7,
              origin: { y: 0.7 },
              colors: ["#359946", "#004A99", "#ffffff"],
            });
          }
        },
        steps: [
          {
            popover: {
              title: "Panorama Urbano",
              description: `
                <strong>¡Bienvenido(a)!</strong> Soy tu asistente guía. Te mostraré cómo navegar por la normativa urbana de Barranquilla en pocos pasos.
              `,
              side: "center",
              align: "center",
            },
          },
          {
            element: '[data-tour="ciudad-datos"]',
            popover: {
              title: "🏙️ Ciudad y Datos",
              description:
                "Información general, límites y aspectos clave de Barranquilla.",
              side: "right",
            },
          },
          {
            element: '[data-tour="tour-referencia"]',
            popover: {
              title: "🔍 Búsqueda por Referencia Catastral",
              description:
                "Localiza predios rápidamente con su número de referencia catastral.",
              side: "right",
            },
          },
          {
            element: '[data-tour="tour-direccion"]',
            popover: {
              title: "🏠 Búsqueda por Dirección",
              description:
                "Encuentra ubicaciones exactas usando la nomenclatura urbana.",
              side: "right",
            },
          },
          {
            element: '[data-tour="tour-barrio"]',
            popover: {
              title: "📄 Ficha Normativa",
              description:
                "Consulta y descarga la normativa vigente por barrio.",
              side: "left",
            },
          },
          {
            element: '[data-tour="map-center-point"]',
            popover: {
              title: "🗺️ Navegación Libre",
              description:
                "Explora el mapa e interactúa con las capas geográficas para obtener datos en tiempo real.",
              side: "bottom",
            },
          },
          {
            element: '[data-tour="accesos-rapidos"]',
            popover: {
              title: "🚀 Accesos Rápidos",
              description: "Vínculos directos a servicios externos y trámites.",
              side: "top",
            },
          },
          {
            element: '[data-tour="sesion"]',
            popover: {
              title: "🔐 Funcionarios",
              description: "Acceso restringido para personal de la entidad.",
              side: "right",
              align: "center",
            },
          },
          {
            element: '[data-tour="herramientas"]',
            popover: {
              title: "🛠️ Herramientas GIS",
              description:
                "Leyendas, capas y herramientas de medición avanzada.",
              side: "left",
            },
          },
          {
            popover: {
              title: "🚀 ¡Inducción Completa!",
              description:
                "Ahora estás listo para explorar todo el potencial geográfico de la ciudad. ¡Adelante!",
              side: "center",
              align: "center",
            },
          },
        ],
      }),
    [],
  );
  // Lanzar automáticamente solo la primera vez
  useEffect(() => {
    const tourCompletado = localStorage.getItem(STORAGE_KEY);
    if (!tourCompletado) {
      const timeout = setTimeout(() => {
        driverObj.drive();
      }, 3500);
      return () => clearTimeout(timeout);
    }
  }, [driverObj]);


  const handleHelpClick = () => {
    driverObj.drive();
  };

  const handleChangeTabUso = (event, newValue) => {
    setValueTabUso(newValue);
  };

  const handleChangeTabOtros = (event, newValue) => {
    setValueTabOtros(newValue);
  };

  const handleChangeIndexUso = (index) => {
    setValueTabUso(index);
  };

  const showDialogUso = () => setOpenDialogUso(true);
  const showDialogOtros = () => setOpenDialogOtros(true);
  const showDialogCertificados = () => setOpenCertificados(true);

  const handleCloseDialogUso = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpenDialogUso(false);
  };

  const handleCloseDialogOtros = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpenDialogOtros(false);
  };

  const handleCloseCertificados = () => {
    setOpenCertificados(false);
  };

  /* const [areaMeasurement2D, setAreaMeasurement2D] = useState(null);
  const [distanceMeasurement2D, setDistanceMeasurement2D] = useState(null); */

  async function getArcGISToken() {
    const details = {
      f: 'json',
      username: 'planeacion_territorial_baq',
      password: 'Panorama2025++',
      referer: window.location.origin, // O el dominio de tu app
      expiration: 60 // minutos
    };

    const formBody = Object.keys(details)
      .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(details[key]))
      .join('&');

    const response = await fetch('https://www.arcgis.com/sharing/rest/generateToken', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formBody
    });

    const data = await response.json();
    console.log(data);

    return data.token;
  }

  const openMensaje = (newState) => () => {
    let color;
    if (!GlobalVars.predioLocalizado) {
      color = "dark";
      setMensajeConsulta(
        "Señor(a) Usuario(a), consulte un predio antes de generar el certificado.",
      );

      setSnackbarOpen({ openSB: true, colorSB: color, ...newState });
    } else {
      showDialogCertificados();
      // color = 'light';
      // setMensajeConsulta("Interfaz generación de certificados en construcción..");
      // if(newState.tipoCertificado === 'usos'){
      // 	showDialogUso();
      // }
      // else{
      // 	showDialogOtros();
      // }
    }
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen({ ...snackbarOpen, openSB: false });
  };

  const setupPopupsLayers = async () => {

    console.log("%c MAPA", "color: green;", view);


    await view.when();

    console.log("%cSETEO DE POPUPS", "color: red;")

    //Declaramos la capa de nomenclatura vial, su popup y si trigger
    const editNomVialAction = {
      title: "Editar",
      id: "edit-nomenclatura-vial",
      className: "esri-icon-edit" // Icono estándar de ESRI
    };
    const editNomAction = {
      title: "Editar",
      id: "edit-nomenclatura",
      className: "esri-icon-edit" // Icono estándar de ESRI
    };

    const customNomenclaturaPopupTemplate = {
      title: "Direccion/Nomenclatura: {Direccion}",
      content: [
        {
          type: "fields",
          fieldInfos: [
            { fieldName: "Direccion", label: "Nomenclatura" },
            { fieldName: "Codigo_1", label: "Referencia Catastral" },
            { fieldName: "Clase_Via_", label: "Via" },
            { fieldName: "Valor_ViaP", label: "Valor Via" },
            { fieldName: "Letra_ViaP", label: "Letra Via Principal" },
            { fieldName: "Fecha", label: "Fecha", format: { dateFormat: "short-date-short-time" } }
          ]
        }
      ],
      actions: [editNomAction]

    }

    const layerNomenclatura = view.map.allLayers.items.find(i => i.title == constans.NOMENCLATURA_SERVICE[0])
    layerNomenclatura.outFields = ["*"];
    layerNomenclatura.popupTemplate = customNomenclaturaPopupTemplate;

    const customNomenclaturaVialPopupTemplate = {
      title: "Detalle de Vía: {Numero_Via}",
      content: [
        {
          type: "fields",
          fieldInfos: [
            { fieldName: "Tipo_Via", label: "Tipo de Vía" },
            { fieldName: "Numero_Via", label: "Número/Nombre" },
            { fieldName: "CATEGORIA1", label: "Categoría Principal" },
            { fieldName: "Jerarquía", label: "Jerarquía Vial" },
            { fieldName: "Tipo_Vía1", label: "Tipo de Vía" },
            { fieldName: "last_edi_1", label: "Última Edición", format: { dateFormat: "short-date-short-time" } }
          ]
        }
      ],
      // Aquí agregamos la acción
      actions: [editNomVialAction]
    }

    if (user && user.rol == 'nomenclatura') {

      const layerNomenclaturaVial = view.map.allLayers.items.find(i => i.title == constans.NOMENCLATURA_VIAL_SERVICE[0])
      layerNomenclaturaVial.outFields = ["*"];
      layerNomenclaturaVial.popupTemplate = customNomenclaturaVialPopupTemplate;

      console.log("%c Capa nomenclatura vial", "color: blue;", layerNomenclaturaVial);
    }


    console.log("%c Capa nomenclatura", "color: blue;", layerNomenclatura);


  }

  /*   useEffect(() => {
      if (!view) return;
  
      loadModules(["esri/core/reactiveUtils"]).then(([reactiveUtils]) => {
        // 1. Desactivar el highlight existente al cambiar de feature
        const clearHighlight = () => {
          if (highlightHandleRef.current) {
            highlightHandleRef.current.remove();
            highlightHandleRef.current = null;
          }
        };
        view.when().then((v) => {
          console.log(v, v.popup, v.popup?.watch);
        });
  
        // 2. Escuchar cuando el popup se abre/cierra para gestionar el highlight
  
        // Utilizamos reactiveUtils.watch()
        const cleanupWatch = reactiveUtils.watch(
          // 1. Función Getter: Le decimos qué valor observar.
          () => view.popup.selectedFeature,
  
          // 2. Función Callback: Se ejecuta cuando el valor cambia.
          (selectedFeature) => {
            console.log('selectedFeature',selectedFeature);
            
            clearHighlight(); // Quita el highlight anterior
  
            if (selectedFeature) {
              // 3. Aplica el highlight manual y lo guarda.
              // ¡Este highlight NO será gestionado por el popup y permanecerá!
  
              const layer = selectedFeature.layer;
              if (layer) {
                highlightHandleRef.current = layer.highlight(selectedFeature, {
                  layer: layer,
                });
              }
            }
            // Si la feature es null (popup cerrado), no se aplica un nuevo highlight,
            // pero el anterior (si se aplicó en el click) ya está activo.
          },
  
          // 3. Opciones (Opcional)
          {
            initial: false, // No ejecutar el callback inmediatamente al configurar
          }
        );
  
        // --- ALTERNATIVA MÁS DIRECTA PARA TU REQUERIMIENTO ---
        // Si quieres que el highlight solo se aplique en el click (y se quede)
        // sin depender de si el popup sigue visible, enfócate en el evento 'click'
  
        const clickHandler = view.on("click", (event) => {
          // 1. Limpia el highlight anterior al hacer un nuevo click
          clearHighlight();
  
          // 2. HitTest para obtener la feature en la ubicación del click
          view.hitTest(event).then((response) => {
            const result = response.results.find(
              // Verifica que sea una feature válida de una capa
              (r) => r.graphic && r.graphic.layer
            );
  
            if (result) {
              // 3. Aplica el highlight manual. Este handle (highlightHandleRef)
              // no se eliminará al cerrar el popup.
              highlightHandleRef.current = layer.highlight(result.graphic);
            }
  
            // 4. El popup se abrirá automáticamente (si hay una feature configurada)
            // y el highlight permanecerá.
          });
        });
      });
  
      // Limpieza al desmontar el componente
      return () => {
        popupWatchHandle.remove();
        clickHandler.remove();
        clearHighlight();
      };
    }, [view]); */

  useEffect(() => {
    let mapWatchHandle;
    if (view) {
      loadModules([
        "esri/widgets/Expand",
        "esri/WebMap",
        "esri/core/reactiveUtils",
        "esri/identity/IdentityManager",
      ]).then(async ([Expand, WebMap, reactiveUtils, esriId]) => {
        let root;

        if (user) {
          //Cargamos webmap de ADMIN
          props.visiblePanelResultados.setLoading(true);
          const extent = view.extent;


          let id_webmap = constans.ID_WEBMAP_ADMIN;

          if (user.rol == "estrato") {
            id_webmap = import.meta.env.VITE_ID_WEBMAP_ESTRAT || '';
          }



          const webmap = new WebMap({
            portalItem: {
              id: id_webmap,
            },
          });

          await webmap.load();
          view.map = webmap;

          GlobalVars.viewMap = view;

          reactiveUtils
            .whenOnce(() => view.ready)
            .then(() => {
              view.extent = extent;
              /*  webmap.layers.forEach((l) => {
                 if (l.layers) {
                   l.layers.forEach((l) => {
                     console.log({ t: l.title, u: l.url });
                   });
                 }
                 console.log({ t: l.title, u: l.url });
               });
  */
              if (user.rol == "admin") {
                const statisticContainer = document.createElement("div");

                root = createRoot(statisticContainer);
                root.render(<AdminActionsComponent />);

                const expandStatistics = new Expand({
                  view,
                  id: "expandStatistics",
                  content: statisticContainer,
                  expandTooltip: "Estadisticas", // Icono de búsqueda
                  label: "Estadisticas", // Icono de búsqueda
                  expandIconClass: "esri-pie-chart",
                  expandIcon: "pie-chart",
                });
                view.ui.add(expandStatistics, "top-right");
                /*   view.ui.move({
                  component: expandStatistics,
                  position: "top-right",
                  index: 2,
                }); */

                registerExpand(expandStatistics, reactiveUtils);

                /*   view.ui.move({
                  component: expandStatistics,
                  position: "top-right",
                  index: 2,
                }); */
              }

              //! BOTÓN INDICADOR
              /* const indButton = document.createElement("div");

              root = createRoot(indButton);
              root.render(
                <>
                  <calcite-button
                    class="esri-widget--button"
                    title="Indicadores"
                    alignment="center"
                    appearance="solid"
                    kind="neutral"
                    scale="m"
                    split-child="false"
                    type="button"
                    width="auto"
                    icon-start="embedded-live-content"
                    calcite-hydrated=""
                    onClick={() => {
                      setOpenIndDiag(true);
                    }}
                  ></calcite-button>
                </>
              );

              view.ui.add(indButton, "top-right"); */
              props.visiblePanelResultados.setLoading(false);
            });
        } else {
          const webmap = new WebMap({
            portalItem: { id: constans.ID_WEBMAP }
          });

          await webmap.load();
          view.map = webmap;
          GlobalVars.viewMap = view;
          reactiveUtils
            .whenOnce(() => view.ready)
            .then(() => {
              const initialExtent =
                webmap.initialViewProperties.viewpoint?.targetGeometry;

              if (initialExtent) {
                view
                  .goTo(initialExtent)
                  .then(() => { })
                  .catch((error) => {
                    console.error("Error al hacer goTo:", error);
                  });
              }
              /*               const expandUserOptions = view.ui.find("expandUserOptions");
              view.ui.remove(expandUserOptions); */
              const expandStatistics = view.ui.find("expandStatistics");
              view.ui.remove(expandStatistics);
            });
        }

        mapWatchHandle = reactiveUtils.watch(
          () => view.map,
          async (newMap) => {
            if (newMap) {
              // TRUCO DE EXCELENCIA: Esperamos a que el WebMap cargue sus recursos internos
              await newMap.when();

              console.log("El nuevo WebMap está listo, aplicando popups...");
              await setupPopupsLayers();
            }
          },
          { initial: true } // Ejecuta la lógica también con el mapa inicial
        );


      });
      return () => {
        if(mapWatchHandle) mapWatchHandle.remove();
      }
    }

  }, [user, view]);

  useEffect(() => {
    // Cargar los módulos de ArcGIS y crear el mapa
    loadModules(
      [
        "esri/Map",
        "esri/views/MapView",
        "esri/WebMap",
        "esri/layers/FeatureLayer",
        "esri/Graphic",
        "esri/core/reactiveUtils",
        "esri/core/promiseUtils",
        "esri/rest/query",
        "esri/rest/support/Query",
        "esri/widgets/LayerList",
        "esri/widgets/Expand",
        "esri/widgets/Print",
        "esri/layers/GraphicsLayer",
        "esri/widgets/BasemapGallery",
        "esri/Basemap",
        "esri/widgets/ScaleBar",
        "esri/widgets/Slider",
        "esri/widgets/Legend",
      ],
      { css: true },
    )
      .then(
        async ([
          Map,
          MapView,
          WebMap,
          FeatureLayer,
          Graphic,
          reactiveUtils,
          promiseUtils,
          query,
          Query,
          LayerList,
          Expand,
          Print,
          GraphicsLayer,
          BasemapGallery,
          Basemap,
          ScaleBar,
          Slider,
          Legend,
        ]) => {
          if (Object.keys(constans).length > 0) {
            props.visiblePanelResultados.setLoading(true);
            props.visiblePanelResultados.setLoadingText(
              "Cargando capas geograficas...",
            );
          } else {
            setErrorMsg(
              "El servidor backend no responde a la solicitud de carga.",
            );
            handleClickOpen();
          }

          async function createLayerIndex(layers, index = {}) {
            for (const layer of layers) {
              if (layer.allSublayers && layer.allSublayers.length > 0) {
                // Si la capa tiene subcapas, recursivamente agregar al índice
                index = await createLayerIndex(layer.allSublayers.items, index);
              }
              if (layer.url && !`${layer.url}`.includes("json")) {
                if (layer.type == "sublayer") {
                  index[layer.title] = `${layer.url}`;
                } else {
                  index[layer.title] = `${layer.url}/${layer.layerId}`;
                }
              }
            }
            return index;
          }

          function getQuery(geometry) {
            const query = new Query({
              returnGeometry: geometry,
              outFields: ["*"],
            });

            return query;
          }

          GlobalVars.queryParamsPredio = getQuery(true);
          GlobalVars.queryParamsDireccion = getQuery(false);
          GlobalVars.queryParamsBarrio = getQuery(true);
          GlobalVars.queryParamsNivel = getQuery(false);
          GlobalVars.queryParamsAlineamiento = getQuery(false);
          GlobalVars.queryParamsEstratificacion = getQuery(false);
          GlobalVars.queryParamsNomenclatura = getQuery(false);
          GlobalVars.queryParamsInstrumentos = getQuery(false);

          GlobalVars.queryConsultaPredio = query;
          GlobalVars.queryConsultaDireccion = query;
          GlobalVars.queryConsultaBarrio = query;
          GlobalVars.queryConsultaUsos = query;
          GlobalVars.queryConsultaNivel = query;
          GlobalVars.queryConsultaEdificabilidad = query;
          GlobalVars.queryConsultaAlineamiento = query;
          GlobalVars.queryConsultaEstratificacion = query;
          GlobalVars.queryConsultaNomenclatura = query;
          GlobalVars.queryConsultaInstrumentos = query;
          GlobalVars.queryConsultaClasificacionSuelo = query;
          GlobalVars.queryConsultaInundacion = query;
          GlobalVars.queryConsultaRemocion = query;
          GlobalVars.queryConsultaProteccion = query;
          GlobalVars.queryConsultaEstandar = query;

          const fillSymbol = {
            type: "simple-fill", // autocasts as new SimpleFillSymbol()
            color: [255, 255, 255, 0.2],
            outline: {
              // autocasts as new SimpleLineSymbol()
              color: [0, 102, 204],
              width: 2,
            },
          };

          const markerSymbol = {
            type: "simple-marker", // autocasts as new SimpleMarkerSymbol()
            color: [255, 255, 255, 0.2],
            outline: {
              color: [0, 102, 204], // autocasts as new SimpleLineSymbol()
              width: 2,
            },
          };

          GlobalVars.polygonGraphic = new Graphic({
            symbol: fillSymbol,
          });

          GlobalVars.markerGraphic = new Graphic({
            symbol: markerSymbol,
          });

          const map = new Map({
            basemap: "streets",
          });

          const webmap = new WebMap({
            portalItem: {
              id: constans.ID_WEBMAP,
              //id: "e691172598f04ea8881cd2a4adaa45ba",

              //              id: constans.ID_WEBMAP_ADMIN,
            },
          });

          const overviewWebMap = new WebMap({
            portalItem: {
              id: "8185c81346414784ba4e13aa8e815a8e",
            },
          });

          const overviewMap = new Map({
            basemap: "osm",
          });

          const view = new MapView({
            container: "mapContainer",
            map: webmap,
            // zoom: 13,
            center: [-74.827, 10.989], // Coordenadas de Barranquilla X,Y
          });

          let initialViewpoint;

          ///? Carga de widgets y demas
          view.when(async () => {
            const scaleBar = new ScaleBar({
              view: view,
              style: "ruler",
            });

            view.ui.add(scaleBar, {
              position: "bottom-right",
            });

            // Agregar el widget Swipe de ArcGIS

            // Selecciona las dos primeras capas para el swipe (ajusta según tus necesidades)

            // Busca las capas por nombre en el WebMap

            let layerTest, layerTest2;

            function findLayers(layers) {
              layers.forEach((layer) => {
                //console.log({ t: layer.title, u: layer.url });
                if (layer.title == "TRATAMIENTOS URBANISTICOS") {
                  layerTest = layer;
                }
                if (layer.title == "ACTIVIDAD USOS URBANOS _ Tipo Poligono") {
                  layerTest2 = layer;
                }

                if (layer.layers) {
                  findLayers(layer.layers);
                }
              });
            }
            findLayers(view.map.layers);

            /*  const layerTest = view.map.layers.find(
              (layer) => layer.title == "ACTIVIDAD USOS URBANOS _ Actividades"
            );

            const layerTest2 = view.map.layers.find(
              (layer) =>
                layer.title == "ACTIVIDAD USOS URBANOS _ Tipo Poligono"
            ); */

            if (!layerTest || !layerTest2) {
              console.error(
                "No se encontraron las capas en el WebMap",
                layerTest,
                layerTest2,
              );
              // return;
            } else {
              // Espera a que se carguen
              await Promise.all([layerTest.load(), layerTest2.load()]);
            }

            // Crea el Swipe con las capas encontradas
            /*  const swipe = new Swipe({
               view,
               direction: "horizontal",
               position: 90,
               leadingLayers: [layerTest],
               trailingLayers: [layerTest2],
             }); 
 
             view.ui.add(swipe); */

            document.querySelectorAll(".esri-ui").forEach((el) => {
              el.classList.add("temporalmente-oculto");
            });

            initialViewpoint = view.viewpoint.clone();
            let root;

            const userOptionsContainer = document.createElement("div");

            root = createRoot(userOptionsContainer);
            root.render(<UserActionsComponent />);

            const userContainer = document.createElement("div");

            root = createRoot(userContainer);

            root.render(<UserComponent />);

            view.ui.remove(userContainer);
            view.ui.add(userContainer, "top-right");
            view.ui.move({
              component: userContainer,
              position: "top-right",
              index: 0,
            });

            //            view.popup = true;
            view.ui.move("zoom", "top-right");

            const homeButton = document.createElement("div");

            root = createRoot(homeButton);
            root.render(
              <div>
                <calcite-button
                  class="esri-widget--button"
                  title="Vista de mapa predeterminada"
                  alignment="center"
                  appearance="solid"
                  kind="neutral"
                  scale="m"
                  split-child="false"
                  type="button"
                  width="auto"
                  icon-start="home"
                  calcite-hydrated=""
                  onClick={() => {
                    if (initialViewpoint) {
                      view.goTo(initialViewpoint).catch((error) => {
                        console.error("No se pudo volver al inicio:", error);
                      });
                    }
                  }}
                ></calcite-button>
              </div>,
            );

            view.ui.add(homeButton, "top-right");
            GlobalVars.mapLoaded = true;
            GlobalVars.setMapLoaded(() => {
              GlobalVars.mapLoaded = true;
            });

            const graphicsLayer = new GraphicsLayer({ title: "Graphics" });
            view.map.add(graphicsLayer);
            view.graphicsLayer = graphicsLayer;

            const layerList = new LayerList({
              view: view,
              listItemCreatedFunction: async (event) => {
                const item = event.item;
                await item.layer.when();

                if (
                  item.title.includes("Mapa") ||
                  item.title.includes("Graphics")
                ) {
                  item.layer.listMode = "hide";
                }

                const slider = new Slider({
                  icon: "transparency",
                  label: "Ajustar transparencia",
                  min: 0,
                  max: 1,
                  precision: 2,
                  values: [item.layer.opacity ?? 1],
                  visibleElements: {
                    labels: true,
                    rangeLabels: true,
                  },
                });

                reactiveUtils.watch(
                  () => slider.values.map((value) => value),
                  (values) => (item.layer.opacity = values[0]),
                );

                /*    const legend = new Legend({
                     view,
                     layerInfos: [
                       {
                         layer: item.layer,
                         title: item.title
                       }
                     ]
                   }); */

                item.panel = {
                  content: ["legend", slider],
                  open: false,
                  title: "Detalles",
                  icon: "layer",
                };

                /*  if (item.layer.type === "group") {
                   item.panel = {
                     content: "legend",
                     open: false,
                   };
                 }
 
                 if (item.layer.type != "group") {
                   // don't show legend twice
                   item.panel = {
                     content: "legend",
                     open: true,
                   };
                 } */
              },
            });

            //? BASEMAPS

            const basemaps = [
              "streets",
              "topo",
              "satellite",
              "hybrid",
              "terrain",
              "oceans",
              "dark-gray",
              "gray",
              "osm",
              "streets-night-vector",
            ];

            view.map.basemap.thumbnailUrl = constans.thumbnailUrl;
            view.map.basemap.title = "Panorama Urbano Mapa Base";

            const basemapGallery = new BasemapGallery({
              view: view,
              source: [
                view.map.basemap,
                ...basemaps.map((basemap) => Basemap.fromId(basemap)), // basemaps adicionales
              ],
            });

            const basemapGalleryExpand = new Expand({
              view,

              content: basemapGallery,
              expandTooltip: "Seleccionar Mapa base",
              expandIconClass: "esri-icon-basemap",
              expandIcon: "basemap",
            });

            view.ui.add(basemapGalleryExpand, {
              position: "top-right",
            });
            //?

            const bgExpand = new Expand({
              view,
              content: layerList,
              id: "LAYERLIST",
              expandTooltip: "Capas",
              expandIconClass: "esri-icon-layers",
            });
            view.ui.add(bgExpand, "top-right");

            const buttonsContainer = document.createElement("div");
            root = createRoot(buttonsContainer);
            // Renderiza el componente de botones dentro del contenedor
            //   root.render(<Measure />);

            /* const formContainer = document.createElement("div");

            root = createRoot(formContainer);
            root.render(<GoToComponent />);

            const expandGoTo = new Expand({
              view,
              content: formContainer,
              expandTooltip: "Ir a coordenadas", // Icono de búsqueda
              label: "Ir a coordenadas", // Icono de búsqueda
              expandIconClass: "esri-icon-search",
              expandIcon: "search",
            });
            view.ui.add(expandGoTo, "top-right"); */

            /*       const bgExpand2 = new Expand({
              view,
              expandIconClass: "esri-icon-measure",
              expandTooltip: "Medir",
              //content: measureDivRef.current,
              //content: ( <Measure></Measure>),
              content: buttonsContainer,
            });
            view.ui.add(bgExpand2, "top-right");

            const distanceMeasurement2DWidget = new DistanceMeasurement2D({
              view: view,
              visible: false,
            });
            view.ui.add(distanceMeasurement2DWidget, "bottom-left");

            const areaMeasurement2DWidget = new AreaMeasurement2D({
              view: view,
              visible: false,
            });
            view.ui.add(areaMeasurement2DWidget, "bottom-left");


            areaMeasurement2D.current = areaMeasurement2DWidget;
            distanceMeasurement2D.current = distanceMeasurement2DWidget; */
            //? PRINT
            const print = new Print({
              view: view,
              // specify your own print service
              printServiceUrl:
                "https://utility.arcgisonline.com/arcgis/rest/services/Utilities/PrintingTools/GPServer/Export%20Web%20Map%20Task",
            });

            const expandPrint = new Expand({
              view,
              content: print,
              expandTooltip: "Imprimir",
              expandIconClass: "esri-icon-printer",
              expandIcon: "print",
            });
            view.ui.add(expandPrint, "top-right");
            //?

            const expandUserOptions = new Expand({
              view,
              id: "expandUserOptions",
              content: userOptionsContainer,
              expandTooltip: "Funcionalidades", // Icono de búsqueda
              label: "Funcionalidades", // Icono de búsqueda
              expandIconClass: "esri-app-launcher",
              expandIcon: "app-launcher",
            });
            view.ui.add(expandUserOptions, "top-right");
            /*  view.ui.move({
              component: expandUserOptions,
              position: "top-right",
              index: 1,
            }); */

            //registerExpand(expandUserOptions, reactiveUtils);

            expandWidgets.current = [
              ...expandWidgets.current,
              bgExpand,
              //              expandGoTo,
              expandPrint,
              expandUserOptions,
              basemapGalleryExpand,
            ];

            expandWidgets.current.forEach((expand) => {
              registerExpand(expand, reactiveUtils);
            });

            //@ts-ignore
            console.log((view.ui.container).getElementsByClassName("esri-ui-top-right")[0]);

            (view.ui.container).getElementsByClassName("esri-ui-top-right")[0].setAttribute("data-tour", "herramientas");

            /*  
              
            expandWidgets.current.forEach((expand) => {
              reactiveUtils.watch(
                  () => expand.expanded, // Observar la propiedad "expanded"
                  (expanded) => {
                      if (expanded) {
                          // Cerrar los otros expands
                          expandWidgets.current.forEach((otherExpand) => {
                              if (otherExpand !== expand && otherExpand.expanded) {
                                  otherExpand.collapse();
                              }
                          });
                      }
                  }
              );
          }); */

            try {
              GlobalVars.layerBarrios = view.map.allLayers.find(
                function (layer) {
                  return layer.title === constans.BARRIOS_SERVICE[0];
                },
              );

              if (!GlobalVars.layerBarrios) {
                setErrorMsg(
                  "No se encuentra la capa de Barrios. Verifique la informacion requerida para el funcionamiento correcto de la aplicación.",
                );

                handleClickOpen();
              }

              let errors = "";

              console.log(view.map.allLayers.items);
              console.log(view.map.allLayers.items.map(i => i.title));


              //? ASIGNACION DE LAYERS
              layerIndex.current = await createLayerIndex(
                view.map.allLayers.items,
              );

              console.log('Layers', layerIndex.current);


              props.visiblePanelResultados.setLoadingText("Cargando mapa...");
              const layerNamesToFind = Object.keys(constans).filter((value) =>
                value.includes("SERVICE"),
              );

              layerNamesToFind.forEach((layerName) => {
                const url = layerIndex.current[constans[layerName][0]];

                if (url) {
                  constans[layerName].push(url);
                } else {
                  console.warn(
                    `El servicio ${constans[layerName][1]} no se encontró. \n`,
                  );

                  errors += `El servicio "${constans[layerName][1]}" no ha sido cargado. |\n`;
                }
              });

              //? Mostrar capas que se usan
              console.log("Constants", constans);

              const capas = Object.keys(constans).map((value) => {
                if (value.includes("SERVICE")) {
                  return constans[value];
                }
              });

              console.log(
                "Capas",
                capas.filter((v) => v != undefined),
              );
              //?

              setErrorMsg(errors);
              if (errors != "") {
                handleClickOpen();
              }
            } catch (error) {
              console.error(error);
            }

            if (Object.keys(constans).length > 0) {
              props.visiblePanelResultados.setLoading(false);
            }

            setTimeout(() => {
              document.querySelectorAll(".esri-ui").forEach((el) => {
                el.classList.remove("temporalmente-oculto");
              });
            }, 1000);

            //const expands = view.ui.components.filter((comp) => comp?.declaredClass === "esri.widgets.Expand");
          });

          GlobalVars.viewMap = view;

          const mapOverView = new MapView({
            container: "overviewDiv",
            map: overviewMap,
            constraints: {
              rotationEnabled: false,
            },
          });

          view.ui.move(["zoom"], "top-right");
          mapOverView.ui.components = [];

          mapOverView.when(() => {
            view.when(() => {
              loadOverview();
            });
          });

          const extentDebouncer = promiseUtils.debounce(async () => {
            if (!view.stationary) {
              mapOverView.goTo({
                center: view.center,
                scale:
                  view.scale *
                  1 *
                  Math.max(
                    view.width / mapOverView.width,
                    view.height / mapOverView.height,
                  ),
              });
            }
          });

          function loadOverview() {
            const extent3Dgraphic = new Graphic({
              geometry: null,
              symbol: {
                type: "simple-fill",
                color: [0, 0, 0, 0.5],
                outline: null,
              },
            });
            mapOverView.graphics.add(extent3Dgraphic);

            reactiveUtils.watch(
              () => view.extent,
              (extent) => {
                // Sync the overview map location
                // whenever the 3d view is stationary
                extentDebouncer().then(() => {
                  extent3Dgraphic.geometry = extent;
                });
              },
              {
                initial: true,
              },
            );
          }

          setMap(map);
          setView(view);
        },
      )
      .catch((error) => {
        console.error("Error al cargar los módulos de ArcGIS", error);
      });
  }, []);

  useEffect(() => {
    //  props.visiblePanelResultados.setLoading(true);
    if (view) {
      // Ejemplo: Mostrar Snackbar cuando el usuario hace clic en el mapa
      const clickHandler = view.on("click", (event) => {
        const point = event.mapPoint;
      });

      return () => {
        // Eliminar el observador de clic al desmontar el componente
        clickHandler.remove();
      };

      //   setName(view);
    }
    // props.visiblePanelResultados.setLoading(false);
  }, [view]);



  return (
    <>
      <div>
        {/* <Measure /> */}
        <div
          id="mapContainer"
          style={{
            minHeight: "calc(100vh - 16px)",
            width: "100%",
            padding: 0,
            borderRadius: "5px",
          }}
        ></div>
        {/* <button
          onClick={handleHelpClick}
          style={{
            position: 'fixed',
            bottom: 80,
            right: 10,
            width: 40,
            height: 40,
            borderRadius: '50%',
            backgroundColor: '#003366',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 15px rgba(0,0,0,0.2)',
            fontSize: 24,
            cursor: 'pointer',
            zIndex: 9999,
          }}
        >
          ❔
        </button> */}
        <>
          <Dialog
            open={open}
            onClose={handleClose}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogTitle id="alert-dialog-title">
              {"Advertencia ⚠️"}
            </DialogTitle>
            <DialogContent>
              <DialogContentText id="alert-dialog-description">
                En este momento la aplicación puede tener intermitencias, debido
                a una actualización.
                <br />
                <br />
                {errorMsg.split("|").map((l) => (
                  <div key={l}>
                    {l} <br />
                  </div>
                ))}
                Las capas fueron reemplazadas o han cambiado de nombre.
                {/* <br></br>
                 Comuniquese con el administrador del sistema. */}
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose} autoFocus>
                Aceptar
              </Button>
            </DialogActions>
          </Dialog>
          <BootstrapDialog
            onClose={() => {
              setOpenIndDiag(false);
            }}
            aria-labelledby="customized-dialog-title"
            sx={{ width: "100%", maxWidth: "100%" }}
            open={openIndDiag}
            fullWidth
            maxWidth="lg"
          >
            <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
              Ficha de indicadores
            </DialogTitle>

            <DialogContent dividers sx={{ width: "100%", maxWidth: "100%" }}>
              <Box
                sx={{
                  width: "100%",
                  maxWidth: "100%",
                }}
              >
                <IndicadoresComponent setOpen={setOpenIndDiag} />
              </Box>
            </DialogContent>
          </BootstrapDialog>

          <BootstrapDialog
            onClose={() => {
              setOpenNomDiag(false);
            }}
            aria-labelledby="customized-dialog-title"
            sx={{ width: "100%", maxWidth: "100%" }}
            open={openNomDiag}
            fullWidth
            maxWidth="lg"
          >
            <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
              Editar Nomenclatura
            </DialogTitle>

            <DialogContent dividers sx={{ width: "100%", maxWidth: "100%" }}>
              <Box
                sx={{
                  width: "100%",
                  maxWidth: "100%",
                }}
              >
                {/* <EditNomenclaturaComponent setOpen={setOpenNomDiag} /> */}
              </Box>
            </DialogContent>
          </BootstrapDialog>
        </>
        <div id="overviewDiv" hidden={true}>
          <div id="extentDiv"></div>
        </div>
      </div>
    </>
  );
};

export default MapaComponente;
