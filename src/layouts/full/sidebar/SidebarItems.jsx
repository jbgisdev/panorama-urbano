import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { forwardRef, useEffect, useRef, useState } from "react";
import {
  Backdrop,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  IconButton,
  InputAdornment,
  Link,
  MenuItem,
  Slide,
  TextField,
  Avatar,
  Divider,
  Paper,
  Stack,
} from "@mui/material";

import ReactLoading from "react-loading";

import { IconLayoutDashboard, IconHome, IconNumbers, IconFileDescription, IconMapSearch, IconMapPin, IconRuler, IconRuler2, IconTrash, IconPrinter, IconFileDownload } from "@tabler/icons";

import SearchIcon from "@mui/icons-material/Search";
import DescriptionIcon from "@mui/icons-material/Description";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import MapIcon from '@mui/icons-material/Map';
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CloseIcon from "@mui/icons-material/Close";
import EditNoteIcon from "@mui/icons-material/EditNote";
import SendIcon from "@mui/icons-material/Send";
import EditLocationIcon from '@mui/icons-material/EditLocation';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import { baselightTheme } from "../../../theme/DefaultColors";
import {
  consultarBarrio,
  consultarDireccion,
  consultarReferencia,
  consultarReferenciaEstratificacion,
  consultarReferenciaNomenclatura,
  getBarrios,
  GlobalVars,
} from "../../map";
import { DireccionComponente } from "../../../components/index";
import { constans } from "../../../global";
import {
  Timeline,
  TimelineItem,
  TimelineOppositeContent,
  TimelineSeparator,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
  timelineOppositeContentClasses,
} from "@mui/lab";
import { timelineItemClasses } from "@mui/lab/TimelineItem";
import { styled } from "@mui/material/styles";
import { Certificados } from "../../certificates/Certificados";
import { CertificadosMobile } from "../../certificates/CertificadosMobile";
import { Transition } from "../../../global/utils/Transition";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import { registerExpand } from "../../../global/utils/expandStore";

import pdfSN01 from "../../../assets/pdf-sectores/01.pdf";
import pdfSN02 from "../../../assets/pdf-sectores/02.pdf";
import pdfSN03 from "../../../assets/pdf-sectores/03.pdf";
import pdfSN04 from "../../../assets/pdf-sectores/04.pdf";
import pdfSN05 from "../../../assets/pdf-sectores/05.pdf";
import pdfSN06 from "../../../assets/pdf-sectores/06.pdf";
import {
  getNameByDomain,
  getNameByDomainByLayerUrl,
} from "../../../global/utils/getNameByDomain";
import { loadModules } from "esri-loader";
import { createRoot } from "react-dom/client";
import { useParams } from "react-router-dom";

import { useMediaQuery } from "@mui/material";
import axios from "axios";
import useAuthStore from "../../../global/store/authStore";
import PrintComponent from "../../print/PrintComponent";
import RoundedButton from "./RoundedButton";
import { registrarActividadUsuario } from "../../../global/registerUserActivity";
import { EditNomenclatura } from "../editNomenclatura/EditNomenclatura";
import { formatearDireccion } from "../../../global/utils/formatDireccion";
import { EditLocationAlt, Info } from "@mui/icons-material";
import { EditNomenclaturaVial } from "../editNomenclaturaVial/EditNomenclaturaVial";
import { EditEstratificacion } from "../editEstratificacion/EditEstratificacion";

// Importa el GIF desde tu carpeta de assets
import conoceBarranquilla from '../../../assets/conoce_barranquilla.mp4';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  /* "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
  [theme.breakpoints.down("md")]: {
    marginTop: "-90px",
  }, */
}));

function BootstrapDialogTitle(props) {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
}

const btnStyle = {
  fontSize: '0.65rem',
  textTransform: 'none',
  py: 0.5, // Padding vertical mínimo
  px: 0.5, // Padding horizontal mínimo
  minHeight: '32px',
  borderRadius: '6px',
  display: 'flex',
  justifyContent: 'flex-start', // Alinea icono y texto a la izquierda
  '& .MuiButton-startIcon': { marginRight: '4px' } // Pega el icono al texto
};

const whatsappButtonStyle = {
  flexDirection: 'column',
  fontSize: '0.65rem',
  textTransform: 'none',
  minWidth: 0,
  p: 1,
  gap: 0.5,
  color: 'text.secondary',
  fontWeight: 600,
  '& .MuiButton-startIcon': {
    margin: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    bgcolor: 'rgba(35, 155, 72, 0.08)',
    color: '#239B48',
    // --- NUEVO: Sombreado inicial suave ---
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  '&:hover .MuiButton-startIcon': {
    bgcolor: '#239B48',
    color: '#fff',
    // --- NUEVO: Sombreado más profundo al pasar el mouse ---
    boxShadow: '0 4px 12px rgba(35, 155, 72, 0.4)',
    transform: 'translateY(-2px)', // Pequeño levante visual
  },
  '&:hover': {
    bgcolor: 'transparent',
    color: 'primary.main'
  },
  '&:active .MuiButton-startIcon': {
    transform: 'scale(0.95)', // Efecto de pulsación
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
  }
};

const accordionStyle = {
  display: "flex",
  flexDirection: "row",
  gap: "1em",
  justifyContent: "space-between",
};

let mapView;
let panelResultadoVisible;
let geom;



export const SidebarItems = (props) => {
  /*   const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  }; */


  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);

    const panelMap = {
      0: 'panel1',
      1: 'panel2',
      2: 'panel3'
    };

    if (panelMap[newValue]) {
      setExpanded(panelMap[newValue]);
    }

    if (newValue === 1) {
      setVisibleComponenteDireccion(true);
    }
  };

  const selectedColor = baselightTheme.palette.primary.main;

  const [expanded, setExpanded] = useState("panel1");
  const [isLoading, setLoading] = useState(false);
  const [mapIsLoading, setMapLoading] = useState(false);

  const [isMapLoaded, setIsMapLoaded] = useState(GlobalVars.mapLoaded);

  const [valueBarrios, setValueBarrios] = useState([]);
  const [valueDireccion, setValueDireccion] = useState("");
  const [valueReferencia, setValueReferencia] = useState("");
  const [valuePredio, setValuePredio] = useState("");

  const [dataDireccion, setDataDireccion] = useState({});
  const [valueResultadoReferencia, setValueResultadoReferencia] = useState("");
  const [valueResultadoDireccion, setValueResultadoDireccion] = useState("");
  const [valueResultadoBarrio, setValueResultadoBarrio] = useState("-");
  const [valueResultadoLocalidad, setValueResultadoLocalidad] = useState("");
  const [valueResultadoPiezaUrbana, setValueResultadoPiezaUrbana] =
    useState("");
  const [valueResultadoPoligono, setValueResultadoPoligono] = useState("");
  const [valueResultadoNombrePoligono, setValueResultadoNombrePoligono] =
    useState("");
  const [valueTipoUso, setValueTipoUso] = useState("POT");
  const [valueActividad, setValueActividad] = useState("");
  const [valuePdfFichaBarrio, setValuePdfFichaBarrio] = useState("");
  const [valueNivel, setValueNivel] = useState("");
  const [valueTipoTratamiento, setValueTipoTratamiento] = useState("");
  const [valueNivelTratamiento, setValueNivelTratamiento] = useState("");
  const [valueTratamiento, setValueTratamiento] = useState("");
  const [valueAlineamiento, setValueAlineamiento] = useState([]);
  const [valueEstratificacion, setValueEstratificacion] = useState([]);
  const [valueEdificabilidad, setValueEdificabilidad] = useState([]);
  const [valueNomenclatura, setValueNomenclatura] = useState([]);
  const [valueInstrumentos, setValueInstrumentos] = useState([]);
  const [valueClasificacion, setValueClasificacion] = useState([]);
  const [valueInundacion, setValueInundacion] = useState([]);
  const [valueRemocion, setValueRemocion] = useState([]);
  const [valueProteccion, setValueProteccion] = useState([]);
  const [valueArcilla, setValueArcilla] = useState([]);
  const [valueRiesgo, setValueRiesgo] = useState([]);
  const [valueEspacioPublicoPropuesto, setValueEspacioPublicoPropuesto] =
    useState([]);
  const [valueEspacioPublicoEfectivo, setValueEspacioPublicoEfectivo] =
    useState([]);
  const [valuePlanesParciales, setValuePlanesParciales] = useState([]);
  const [isBlocked, setIsBlocked] = useState({});
  const [valueMatricula, setValueMatricula] = useState("");

  const [openAlert, setOpenAlert] = useState(false);
  const [msgAlert, setMsgAlert] = useState("");
  const [visiblePanelResultados, setVisiblePanelResultados] = useState(false);
  const [visiblePanelResultados2, setVisiblePanelResultados2] = useState(false);
  const [visiblePanelConsulta, setVisiblePanelConsulta] = useState(true);
  const [visiblePanelConsulta2, setVisiblePanelConsulta2] = useState(false);
  const [visibleMatricula, setVisibleMatricula] = useState(false);
  const [visibleReferencia, setVisibleReferencia] = useState(true);
  const [openCertificados, setOpenCertificados] = useState(false);
  const [openImprimir, setOpenImprimir] = useState(false);
  const [visibleDireccion, setVisibleDireccion] = useState(false);
  const [visibleComponenteDireccion, setVisibleComponenteDireccion] =
    useState(false);

  const [geometry, setGeometry] = useState();

  const [error, setError] = useState(null);
  const [planoDescarga, setPlanoDescarga] = useState(null);
  const [nombrePlano, setNombrePlano] = useState("");
  const [openEditNomenclatura, setOpenEditNomenclatura] = useState("");
  const [openEditEstratificacion, setOpenEditEstratificacion] = useState("");
  const [openEditNomenclaturaVial, setOpenEditNomenclaturaVial] = useState("");
  const [direccionAttributes, setDireccionAttributes] = useState("");

  /*Nomenclatura*/
  const [valueReferenciaNomenclatura, setValueReferenciaNomenclatura] = useState("");
  const [valueReferenciaEstratificacion, setValueReferenciaEstratificacion] = useState("");
  const [isLoadingNomenclatura, setIsLoadingNomenclatura] = useState(false);
  const [errorNomenclatura, setErrorNomenclatura] = useState(false);
  const [errorEstratificacion, setErrorEstratificacion] = useState(false);

  const [layerNomenclaturaVial, setLayerNomenclaturaVial] = useState({});

  const { entidad } = useParams();

  const isMobile = useMediaQuery("(max-width:599px)"); // Detecta XS

  const user = useAuthStore((state) => state.user);

  const areaMeasurement2D = useRef(null);
  const distanceMeasurement2D = useRef(null);

  console.log('user', user);

  const dataPredio = {
    _referencia: valueResultadoReferencia,
    _direccion: valueResultadoDireccion,
    _barrio: valueResultadoBarrio,
    _localidad: valueResultadoLocalidad,
    _piezaUrbana: valueResultadoPiezaUrbana,
    _poligono: valueResultadoPoligono,
    _nombrePoligonos: valueResultadoNombrePoligono,
    _tipoUso: valueTipoUso,
    _actividad: valueActividad,
    _nivel: valueNivel,
    _tipoTratamiento: valueTipoTratamiento,
    _nivelTratamiento: valueNivelTratamiento,
    _alineamiento: valueAlineamiento,
    _estratificacion: valueEstratificacion,
    _edificabilidad: valueEdificabilidad,
    _nomenclatura: valueNomenclatura,
    _instrumentos: valueInstrumentos,
    _planesParciales: valuePlanesParciales,
    _clasificacion: valueClasificacion,
    _inundacion: valueInundacion,
    _remocion: valueRemocion,
    _proteccion: valueProteccion,
    _riesgoRemocion: valueRiesgo,
    _arcillaExpansiva: valueArcilla,
    _tratamiento: valueTratamiento,
    _espacioPublicoPropuesto: valueEspacioPublicoPropuesto,
    _espacioPublicoEfectivo: valueEspacioPublicoEfectivo,
    _isBlocked: isBlocked,
  };

  useEffect(() => {
    if (!user) {
      realizarNuevaConsulta();
      if (GlobalVars.polygonGraphic) {
        GlobalVars.polygonGraphic.geometry = null;
      }
    }
  }, [user]);

  useEffect(() => {
    if (user && (mapView || GlobalVars.mapLoaded)) {

      setupPopupButtonsEvents();

    }


  }, [user, GlobalVars.mapLoaded])

  useEffect(() => {
    if (valueBarrios.length == 0 && GlobalVars.mapLoaded) {
      try {
        if (GlobalVars.layerBarrios) {
          getBarrios(function (result) {
            const { mapa, barrios, geometria, error, msg } = result;
            if (error) {
              // Handle error
              props.setLoadingIcon(false);
              if (msg != "") {
                //alert(msg)
                setMsgAlert(msg);
                setOpenAlert(true);
              }

              return;
            }

            if (mapa) {
              mapView = mapa;
              geom = geometria;

              const arrayBarrios = barrios.sort(
                (a, b) => a.attributes.barrio - b.attributes.barrio,
              );
              setValueBarrios(arrayBarrios);
            }
          });
        }
      } catch (error) {
        console.error(error);
        props.setLoadingIcon(false);
      }
    }
  }, [GlobalVars.mapLoaded]);

  useEffect(() => {
    const handleMapLoadChange = () => {
      setIsMapLoaded(GlobalVars.mapLoaded);
    };

    // Suscribirse a cambios en GlobalVars.mapLoaded
    GlobalVars.onChange(handleMapLoadChange); // Asegúrate de que tienes algún tipo de suscripción

    if (GlobalVars.mapLoaded) {
      mapView = GlobalVars.viewMap;
      loadModules(
        [
          "esri/layers/FeatureLayer",
          "esri/widgets/Expand",
          "esri/widgets/AreaMeasurement2D",
          "esri/widgets/DistanceMeasurement2D",
          "esri/core/reactiveUtils",
          "esri/widgets/Sketch",
          "esri/layers/GraphicsLayer",
          "esri/Graphic",
        ],
        { css: true },
      ).then(
        async ([
          FeatureLayer,
          Expand,
          AreaMeasurement2D,
          DistanceMeasurement2D,
          reactiveUtils,
          Sketch,
          GraphicsLayer,
          Graphic,
        ]) => {
          let root;

          /**
           * Creacion de componente Draw
           */
          const drawContainer = document.createElement("div");
          root = createRoot(drawContainer);

          const sketchLayer = new GraphicsLayer({
            id: "sketchLayer",
            title: "Capa de dibujo",
          });

          mapView.map.add(sketchLayer);

          mapView.watch("map", (newMap) => {
            if (newMap && !newMap.findLayerById("sketchLayer")) {
              newMap.add(sketchLayer);
            }
          });

          const sketchWidget = new Sketch({
            layer: sketchLayer,
            view: mapView,
            creationMode: "update",
            visibleElements: {
              settingsMenu: false,
            },
          });
          // root.render(<DrawButton />);

          const DrawUI = () => {
            const sketchDivRef = useRef(null);

            useEffect(() => {
              if (sketchDivRef.current) {
                sketchWidget.container = sketchDivRef.current;
              }
            }, []);
            return (
              <div
                style={{
                  display: "flex",
                  gap: "1em",
                  justifyContent: "center",
                  padding: ".4em",
                }}
              >
                <div ref={sketchDivRef} /> {/* aquí se renderiza Sketch */}
                <calcite-button
                  icon-start="trash"
                  scale="l"
                  label="Eliminar geometrias"
                  kind="neutral"
                  width="full"
                  style={{ maxWidth: "2em" }}
                  onClick={() => sketchLayer.removeAll()}
                ></calcite-button>
              </div>
            );
          };

          root.render(<DrawUI />);

          const sketchExpand = new Expand({
            mapView,
            content: drawContainer,

            group: "top-right",
            expandIcon: "pencil",
            expandTooltip: "Dibujar geometrías",
          });

          GlobalVars.viewMap.ui.add(sketchExpand, "top-right");

          /**
           * Creacion del expand para la view
           */
          /* const bgExpandDraw = new Expand({
            mapView,
            content: draw,
            expandIcon: 'pencil',
            expandIconClass: 'esri-icon-pencil',
            expandTooltip: "Dibujar",
          })
          GlobalVars.viewMap.ui.add(bgExpandDraw, "top-right"); */

          const buttonsContainer = document.createElement("div");
          root = createRoot(buttonsContainer);
          // Renderiza el componente de botones dentro del contenedor
          root.render(<Measure />);

          const bgExpand2 = new Expand({
            mapView,
            content: buttonsContainer,
            expandIconClass: "esri-icon-measure",
            expandIcon: "measure",
            expandTooltip: "Medir",
            //content: measureDivRef.current,
            //content: ( <Measure></Measure>),
          });
          GlobalVars.viewMap.ui.add(bgExpand2, "top-right");

          registerExpand(bgExpand2, reactiveUtils);

          const distanceMeasurement2DWidget = new DistanceMeasurement2D({
            view: GlobalVars.viewMap,
            visible: false,
          });
          GlobalVars.viewMap.ui.add(distanceMeasurement2DWidget, "bottom-left");

          const areaMeasurement2DWidget = new AreaMeasurement2D({
            view: GlobalVars.viewMap,
            visible: false,
          });
          GlobalVars.viewMap.ui.add(areaMeasurement2DWidget, "bottom-left");

          areaMeasurement2D.current = areaMeasurement2DWidget;
          distanceMeasurement2D.current = distanceMeasurement2DWidget;


          // Evento de click en el mapa
          mapView.on("click", async function (event) {
            if (
              !areaMeasurement2D.current.visible &&
              !distanceMeasurement2D.current.visible
            ) {
              setMapLoading(true);

              props.setLoadingIcon(true);

              /*  var layerPredios = mapView.map.allLayers.find(function (layer) {
            return layer.title === constans.NOMBRE_CAPA_TERRENO;
          });
   */

              var layerPredios = new FeatureLayer({
                //url: constans.PREDIOS_SERVICE[2],
                url: constans.TERRENOS_SERVICE[2],
              });
              await layerPredios.load();

              console.log("evento click", event);

              layerPredios
                .queryFeatures({
                  geometry: event.mapPoint,
                  outFields: ["*"],
                  returnGeometry: true,
                })
                .then(async (results) => {
                  if (results.features.length > 0) {
                    var result = results.features[0];
                    consultarReferencia(
                      //result.attributes.CODIGO.substring(5, 30),
                      result.attributes.name.substring(5, 30),
                      (result) => {
                        if (user) {
                          registrarActividadUsuario({
                            accion: "CONSULTA_REF",
                            usuario: `${user.nombre} (${user.usuario})`,
                            consulta: `08001${valueReferencia}`,
                            token: user.token,
                          });
                        }
                        visualizarDatosPredio(result);
                        props.setMobileSidebarOpen(true);
                        setMapLoading(false);
                        props.setLoadingIcon(false);
                        props.setMobileSidebarOpen(true);
                      },
                    );
                  } else {

                    //TODO:
                    const resultsLayerNomenclatura = null;
                    /*   resultsLayerNomenclatura = await layerNomenclaturaVial.queryFeatures({
                        geometry: event.mapPoint,
                        outFields: ["*"],
                        returnGeometry: true,
                      })  */

                    if (!resultsLayerNomenclatura) {

                      setMsgAlert(
                        "No se ha podido encontrar un predio en el lugar seleccionado",
                      );
                      setOpenAlert(true);

                    }

                    setMapLoading(false);
                    props.setLoadingIcon(false);
                    props.setLoadingIcon(false);
                  }
                  setMapLoading(false);
                  props.setLoadingIcon(false);
                  props.setLoadingIcon(false);
                })
                .catch((error) => {
                  setMapLoading(false);
                  props.setLoadingIcon(false);
                  props.setLoadingIcon(false);

                  console.error(error);
                });
            }
          });
        },
      );
    }
    // Limpieza
    return () => {
      GlobalVars.offChange(handleMapLoadChange);
    };
  }, [isMapLoaded /*  props */]);

  const setupPopupButtonsEvents = async () => {

    console.log("Botones activados");

    const [reactiveUtils] = await loadModules(["esri/core/reactiveUtils"], { css: true },);


    const popupHandle = reactiveUtils.when(
      () => GlobalVars.viewMap.popup, // Esperamos a que la propiedad 'popup' no sea nula/vacia
      (popup) => {
        //layerNomenclatura.popupTemplate = customNomenclaturaPopupTemplate;
        console.log("Popup inicializado y listo:", popup);

        // Ahora sí, asignamos el listener de forma segura
        const actionHandle = popup.on("trigger-action", (event) => {
          if (event.action.id === "edit-nomenclatura-vial") {
            const attrs = GlobalVars.viewMap.popup.selectedFeature.attributes;
            console.log('Editando vía con ID:', attrs.OBJECTID_1);
            setOpenEditNomenclaturaVial(true);
          }
          if (event.action.id === "edit-nomenclatura") {
            const attrs = GlobalVars.viewMap.popup.selectedFeature.attributes;
            console.log('Toca editar', attrs);

            setValueDireccion(attrs.Direccion);
            setValueReferenciaNomenclatura(attrs.Codigo_1);

            props.setLoadingIcon(true);
            setMapLoading(true);
            consultarReferenciaNomenclatura(`${attrs.Codigo_1}`.substring(5), (result) => {
              setMapLoading(false);
              if (user) {
                registrarActividadUsuario({
                  accion: "CONSULTA_REF_NOM",
                  usuario: `${user.nombre} (${user.usuario})`,
                  consulta: `08001${valueReferenciaNomenclatura}`,
                  token: user.token,
                });
              }
              visualizarDatosPredio(result);
              setOpenEditNomenclatura(true);
            });


          }
        });

        // Retornamos la limpieza del listener de la acción
        return () => actionHandle.remove();
      }
    );



  }

  const setActiveWidget = (type, element) => {
    switch (type) {
      case "distance":
        areaMeasurement2D.current.visible = false;
        distanceMeasurement2D.current.visible = true;
        distanceMeasurement2D.current.viewModel.start();
        setActiveButton(element);
        break;
      case "area":
        distanceMeasurement2D.current.visible = false;
        areaMeasurement2D.current.visible = true;
        areaMeasurement2D.current.viewModel.start();
        setActiveButton(element);
        break;
      case "clear":
        distanceMeasurement2D.current.visible = false;
        areaMeasurement2D.current.visible = false;
        setActiveButton(null);
        break;
      case null:
        areaMeasurement2D.current.visible = false;
        distanceMeasurement2D.current.visible = false;
        break;
    }
  };

  const setActiveButton = (selectedButton) => {
    mapView.focus();
    const activeElements = document.getElementsByClassName("active");
    Array.from(activeElements).forEach((el) => el.classList.remove("active"));

    if (selectedButton) {
      selectedButton.classList.add("active");
    }
  };

  const measurementClick = (event, measureType) => {
    const element = event.target;

    setActiveWidget(null, element);

    if (!element.classList.contains("active")) {
      setActiveWidget(measureType, element);
    } else {
      setActiveButton(null);
    }
  };

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
    if (panel === "panel2") {
      setVisibleComponenteDireccion(true);
    }
    if (panel === "panel3") {
      setValueResultadoBarrio("-");
    }
  };

  const handleChangeBarrio = (item) => {
    if (item == "-") {
      setValueResultadoBarrio(item);
      GlobalVars.polygonGraphic.geometry = null;
      goToPointOnMap(
        GlobalVars.viewMap,
        GlobalVars.viewMap.center,
        GlobalVars.polygonGraphic,
        12,
      );
    } else {
      setValueResultadoBarrio(item.attributes.barrio);

      GlobalVars.polygonGraphic.geometry = item.geometry;
      goToPointOnMap(
        GlobalVars.viewMap,
        item.geometry,
        GlobalVars.polygonGraphic,
        15,
      );
    }
  };

  const handleClickOpenAlertEstratificacion = () => {
    const layer = GlobalVars.viewMap.map.allLayers.items.find((l) =>
      l.title.toUpperCase() == ("estrato".toUpperCase()),
    );

    console.log("%cLayerr", "color: red;", layer);


    if (valueReferenciaEstratificacion === "") {
      setMsgAlert("Digite el valor de la Referencia Catastral a consultar");
      setOpenAlert(true);
    } else {
      props.setLoadingIcon(true);
      setMapLoading(true);
      consultarReferenciaEstratificacion(valueReferenciaEstratificacion, layer, (result) => {
        setMapLoading(false);
        if (user) {
          registrarActividadUsuario({
            accion: "CONSULTA_REF_EST",
            usuario: `${user.nombre} (${user.usuario})`,
            consulta: `08001${valueReferenciaEstratificacion}`,
            token: user.token,
          });
        }
        visualizarDatosPredio(result);
      });
    }

  };
  const handleClickOpenAlertNomenclatura = () => {
    if (valueReferenciaNomenclatura === "") {
      setMsgAlert("Digite el valor de la Referencia Catastral a consultar");
      setOpenAlert(true);
    } else {
      props.setLoadingIcon(true);
      setMapLoading(true);
      consultarReferenciaNomenclatura(valueReferenciaNomenclatura, (result) => {
        setMapLoading(false);
        if (user) {
          registrarActividadUsuario({
            accion: "CONSULTA_REF_NOM",
            usuario: `${user.nombre} (${user.usuario})`,
            consulta: `08001${valueReferenciaNomenclatura}`,
            token: user.token,
          });
        }
        visualizarDatosPredio(result);
      });
    }

  };

  const handleClickOpenAlert = () => {
    props.setLoadingText("Consultando...");
    if (expanded === "panel1") {
      if (valueReferencia === "") {
        setMsgAlert("Digite el valor de la Referencia Catastral a consultar");
        setOpenAlert(true);
      } else {
        props.setLoadingIcon(true);
        setMapLoading(true);

        // getPredioInfo(valueReferencia);

        console.log('GLOBAL', GlobalVars.polygonGraphic);


        consultarReferencia(valueReferencia, (result) => {
          setMapLoading(false);
          if (user) {
            registrarActividadUsuario({
              accion: "CONSULTA_REF",
              usuario: `${user.nombre} (${user.usuario})`,
              consulta: `08001${valueReferencia}`,
              token: user.token,
            });
          }
          visualizarDatosPredio(result);
        });
      }
    } else if (expanded === "panel2") {
      if (valueDireccion.trim() === "") {
        setMsgAlert("Establezca la dirección del predio a consultar");
        setOpenAlert(true);
      } else {
        props.setLoadingIcon(true);
        setMapLoading(true);

        consultarDireccion(
          valueDireccion,
          dataDireccion.ref,
          function (result) {
            if (user) {
              registrarActividadUsuario({
                accion: "CONSULTA_DIR",
                usuario: `${user.nombre} (${user.usuario})`,
                consulta: `${valueDireccion}`,
                token: user.token,
              });
            }
            setMapLoading(false);
            visualizarDatosPredio(result);
          },
        );
      }
    }
  };

  const goToPointOnMap = async (mapa, geometry, geometria /*  zoom = 19 */) => {
    console.log('geometria', geometria, GlobalVars.polygonGraphic.symbol);

    let goToConfig;

    if (geometry.type === "polygon") {
      // Para polígonos, expandimos el área para que se vea el entorno
      // Usamos el extent y lo expandimos un 60% (1.6)
      GlobalVars.polygonGraphic.symbol = {
        color: { a: 0.1, r: 255, b: 255, g: 255 },
        outline: {
          "type": "simple-line",
          "color": [
            0,
            102,
            204,
            255
          ],
          "width": 2,
          "style": "solid"
        },
        "style": "solid",
        'type': "simple-fill"
      }
      geometria.symbol = GlobalVars.polygonGraphic.symbol;

      /* size
      : 
      12
      style
      : 
      "circle"
      type
      : 
      "simple-marker" */

      goToConfig = {
        target: geometry.extent.expand(1.6)
      };
    } else if (geometry.type === "point") {
      geometria.symbol = GlobalVars.markerGraphic.symbol;

      // Para puntos, vamos a la coordenada exacta con un zoom fijo
      goToConfig = {
        target: geometry,
        zoom: 19
      };
    } else {
      // Caso genérico por si viene una línea u otro tipo
      goToConfig = {
        target: geometry
      };
    }

    console.log('geometriageometria!!!!', geometria);

    return mapa
      .goTo(
        goToConfig,
        {
          speedFactor: 1,
        },
      )
      .then(() => {
        setMapLoading(false);
        props.setLoadingIcon(false);

        mapa.graphics.removeAll();
        mapa.graphics.addMany([geometria]);
      })
      .catch((error) => {
        setMapLoading(false);
        props.setLoadingIcon(false);

        if (error.name != "AbortError") {
          console.error(error);
        }
      });
  };

  const visualizarDatosPredio = async (result) => {
    const {
      data,
      mapa,
      unidad,
      predio,
      direccion,
      barrio,
      usos,
      nivel,
      edificabilidad,
      alineamiento,
      estratificacion,
      nomenclatura,
      instrumentos,
      planesParciales,
      clasificacion,
      geometria,
      inundacion,
      remocion,
      proteccion,
      riesgoRemocion,
      tratamiento,
      arcilla,
      piezaUrbana,
      espacioPropuesto,
      espacioEfectivo,
      error,
      msg,
      localidad,
      isBlocked,
      warning,
    } = result;

    console.log('result!', result);

    if (error) {
      if (msg != "") {
        props.setLoadingIcon(false);

        setMsgAlert(msg);
        setOpenAlert(true);
      }
      return;
    }

    if (warning) {
      if (msg != "") {
        setMsgAlert(msg);
        setOpenAlert(true);
      }
    }

    if (data) {
      mapView = mapa;

      /*  mapView.on("click", function (event) {
        setMapLoading(true);

        var layerPredios = mapView.map.allLayers.find(function (layer) {
          return layer.title === constans.NOMBRE_CAPA_TERRENO;
        });

        layerPredios
          .queryFeatures({
            geometry: event.mapPoint,
            outFields: ["*"],
            returnGeometry: true,
          })
          .then(function (results) {
            var result = results.features[0];

            consultarReferencia(
              result.attributes.CODIGO.substring(5, 30),
              (result) => {
                visualizarDatosPredio(result);
              }
            );
          });
      }); */
      goToPointOnMap(mapa, predio.geometry, geometria);
      setGeometry(predio.geometry);
      setValueResultadoReferencia(`08001${unidad}`);

      setIsBlocked(isBlocked);

      if (direccion && direccion.attributes) {
        //setValueResultadoDireccion(direccion.attributes.Nombre_Pre);
        setDireccionAttributes(direccion.attributes);
        setValueResultadoDireccion(direccion.attributes.Direccion);
      } else {
        setValueResultadoDireccion("-");
      }

      if (barrio !== "") {
        setValueResultadoBarrio(
          `${barrio.features[0].attributes[`barrio`]}`.capitalize(),
        );
        //setValueResultadoLocalidad(barrio.features[0].attributes[`localidad`]);

        setValuePdfFichaBarrio(
          `/pdf-barrios/BARRIO ${barrio.features[0].attributes[`barrio`]}.pdf`,
        );
      } else {
        setValueResultadoBarrio("-");
      }

      if (localidad.features.length > 0) {
        setValueResultadoLocalidad(
          `${localidad.features[0].attributes[`nombre`]}`.capitalize(),
        );
      }

      if (piezaUrbana.features.length > 0) {
        setValueResultadoPiezaUrbana(
          piezaUrbana.features[0].attributes["NOMBRE"],
        );
      }

      if (usos.features.length > 0) {
        /*  var layerUsos = mapView.map.allLayers.items.find(function (layer) {
          return layer.title === constans.CAPA_USOS_SERVICE[0];
        }); */

        try {
          const [FeatureLayer] = await loadModules([
            "esri/layers/FeatureLayer",
          ]);

          var layerUsos = new FeatureLayer({
            url: constans.CAPA_USOS_SERVICE[2],
          });

          await layerUsos.load();

          if (layerUsos) {
            const valActividad = await getNameByDomainByLayerUrl(
              usos.features[0].attributes.actividad,
              "actividad",
              //constans.NOMBRE_CAPA_USOS
              constans.CAPA_USOS_SERVICE[2],
            );
            setValueActividad(valActividad);

            dataPredio._actividad = valActividad;
            let nDomain = "";

            /*  const [geometryEngine] = await loadModules([
              "esri/geometry/geometryEngine",
            ]); */
            const [intersectionOperator, areaOperator] = await loadModules([
              "esri/geometry/operators/intersectionOperator",
              "esri/geometry/operators/areaOperator",
            ]);

            /** Porcentaje de que tanto intersecta un tipo de poligono con el poligono que se busca */
            const arrayPolig = [];

            usos.features.forEach((pol, i) => {
              /*  const cobertura = geometryEngine.intersect(
                geometria.geometry,
                pol.geometry
              ); */

              geometria.geometry.spatialReference =
                pol.geometry.spatialReference;

              console.log("Hola", geometria.geometry, "pol", pol.geometry);

              const cobertura =
                //null;
                intersectionOperator.execute(geometria.geometry, pol.geometry);

              if (!cobertura) return;

              const coberturanum2 = Math.round(
                //geometryEngine.planarArea(cobertura, "square-meters")
                areaOperator.execute(cobertura, "square-meters"),
              );
              if (coberturanum2 && coberturanum2 > 0) {
                arrayPolig.push(i);
              }
            });

            /*    const coberturanum = Math.round(
              geometryEngine.planarArea(cobertura, "square-meters")
            ); */

            /**
             * Asignacion de nombre de poligonos
             */
            const codedValues = usos.fields.find(
              (f) => `${f.alias}`.toLowerCase() == "nombre_uso",
            ).domain.codedValues;
            const domainsNombre = codedValues
              .map((cv) => ({
                [cv.code]: cv.name,
              }))
              .reduce((a, b) => ({ ...a, ...b }), {});

            /*     setValueResultadoNombrePoligono(
              usosDomains.map((u) => ({ [u]: domainsNombre[u] }))
            ); */

            let poligonosName = [];

            if (usos.features.length == 1) {
              layerUsos.fields.forEach(function (fld) {
                if (fld.name === constans.NOMBRE_CAMPO_ACTIVIDADES) {
                  let cDomain = fld.domain;

                  if (cDomain)
                    cDomain.codedValues.forEach(function (cVal) {
                      if (
                        cVal.code.toString() ===
                        usos.features[0].attributes.poligtipo
                      ) {
                        nDomain += cVal.name + " ";
                        poligonosName.push({
                          [cVal.name]: usos.features[0].attributes.nombre_uso,
                        });
                      }
                    });
                }
              });

              nDomain = nDomain
                .split(" ")
                .map((d, i) => {
                  if (arrayPolig.includes(i)) {
                    return d;
                  }
                })
                .join(" ");

              setValueResultadoPoligono(nDomain);

              if (usos.features[0].attributes.poligtipo) {
                if (nDomain.includes("SN") || nDomain.includes("COR")) {
                  setValueTipoUso("PEMP");
                } else {
                  if (nDomain.includes("CH")) {
                    setValueTipoUso("PEP");
                  } else {
                    setValueTipoUso("POT");
                  }
                }
              } else {
                setValueTipoUso("POT");
              }
            } else {
              usos.features.forEach(function (item) {
                if (item.attributes.poligtipo) {
                  layerUsos.fields.forEach(function (fld) {
                    if (fld.name === constans.NOMBRE_CAMPO_ACTIVIDADES) {
                      let cDomain = fld.domain;

                      if (item.attributes.poligtipo == "37") {
                        return;
                      }

                      if (cDomain)
                        cDomain.codedValues.forEach(function (cVal) {
                          if (
                            cVal.code.toString() === item.attributes.poligtipo
                          ) {
                            nDomain += cVal.name + " ";
                            poligonosName.push({
                              [cVal.name]: item.attributes.nombre_uso,
                            });
                          }
                        });
                    }
                  });

                  nDomain = nDomain
                    .split(" ")
                    .map((d, i) => {
                      if (arrayPolig.includes(i)) {
                        return d;
                      }
                    })
                    .join(" ");

                  if (nDomain.includes("SN") || nDomain.includes("COR")) {
                    setValueTipoUso("PEMP");
                    setValueResultadoPoligono(nDomain);
                  } else {
                    if (nDomain.includes("CH")) {
                      setValueTipoUso("PEP");
                      setValueResultadoPoligono(nDomain);
                    } else {
                      setValueTipoUso("POT");
                      setValueResultadoPoligono(nDomain);
                    }
                  }
                } else {
                  layerUsos.fields.forEach(function (fld) {
                    if (fld.name === constans.NOMBRE_CAMPO_ACTIVIDADES) {
                      let cDomain = fld.domain;

                      if (cDomain)
                        cDomain.codedValues.forEach(function (cVal) {
                          if (
                            cVal.code.toString() ===
                            usos.features[0].attributes.poligtipo
                          ) {
                            nDomain += cVal.name + " ";
                            poligonosName.push({
                              [cVal.name]:
                                usos.features[0].attributes.nombre_uso,
                            });
                          }
                        });
                    }
                  });

                  setValueTipoUso("POT");
                  setValueResultadoPoligono(nDomain);
                }
              });
            }

            poligonosName = poligonosName.filter((p, i) => {
              return arrayPolig.includes(i);
            });

            poligonosName = poligonosName
              .map((p) => ({
                [Object.entries(p)[0][0]]:
                  domainsNombre[Object.entries(p)[0][1]],
              }))
              .reduce((a, b) => ({ ...a, ...b }), {});

            setValueResultadoNombrePoligono(poligonosName);
          } else {
            const message = `No se ha encontrado la capa de usos ${constans.CAPA_USOS_SERVICE[0]}. \nPuede que haya cambiado de nombre. Contáctese con el administrador.`;
            setMsgAlert(message);
            setOpenAlert(true);
            //  return;
          }
        } catch (error) {
          console.error(error);
        }

        if (valueResultadoPoligono.includes("SN-1")) {
          setPlanoDescarga(pdfSN01);
          setNombrePlano("Plano SN-1.pdf");
        } else {
          if (valueResultadoPoligono.includes("SN-2")) {
            setPlanoDescarga(pdfSN02);
            setNombrePlano("Plano SN-2.pdf");
          } else {
            if (valueResultadoPoligono.includes("SN-3")) {
              setPlanoDescarga(pdfSN03);
              setNombrePlano("Plano SN-3.pdf");
            } else {
              if (valueResultadoPoligono.includes("SN-4")) {
                setPlanoDescarga(pdfSN04);
                setNombrePlano("Plano SN-4.pdf");
              } else {
                if (valueResultadoPoligono.includes("SN-5")) {
                  setPlanoDescarga(pdfSN05);
                  setNombrePlano("Plano SN-5.pdf");
                } else {
                  if (valueResultadoPoligono.includes("SN-6")) {
                    setPlanoDescarga(pdfSN06);
                    setNombrePlano("Plano SN-6.pdf");
                  }
                }
              }
            }
          }
        }
      } else {
        setValueResultadoPoligono("");
        setValueTipoUso("");
      }

      const mayorPP = [0, {}];

      if (planesParciales.features.length > 0) {
        const [intersectionOperator_, areaOperator_] = await loadModules([
          "esri/geometry/operators/intersectionOperator",
          "esri/geometry/operators/areaOperator",
        ]);

        planesParciales.features.forEach((pp) => {
          geometria.geometry.spatialReference = pp.geometry.spatialReference;
          const cobertura = intersectionOperator_.execute(
            geometria.geometry,
            pp.geometry,
          );

          if (!cobertura) return;

          const coberturaNum = Math.round(
            areaOperator_.execute(cobertura, "square-meters"),
          );

          if (coberturaNum > mayorPP[0]) {
            mayorPP[0] = coberturaNum;
            mayorPP[1] = pp;
          }
        });
      }
      /* if (edificabilidad.features.length > 0) {
        setValueTipoTratamiento(
          edificabilidad.features[0].attributes.tipo_traturbanistico_
        );
        setValueNivelTratamiento(
          edificabilidad.features[0].attributes.tratamiento_urbanistico
        );
      } */

      console.log(edificabilidad);

      const [intersectionOperator, areaOperator] = await loadModules([
        "esri/geometry/operators/intersectionOperator",
        "esri/geometry/operators/areaOperator",
      ]);

      const arrayEdi = findIntersectingPolygonIndices(
        geometria.geometry,
        edificabilidad,
        intersectionOperator,
        areaOperator,
      );

      console.log(arrayEdi);

      if (tratamiento.features.length > 0) {
        let tipoTratamiento = [];
        let nivelTratamiento = [];

        /*   tipoTratamiento = `${await getNameByDomainByLayerUrl(
          tratamiento.features[0].attributes[
            `${constans.Edificabilidad_Tipo_TratUrb}`
          ],
          constans.Edificabilidad_Tipo_TratUrb,
          constans.TRATAMIENTOS_SERVICE[2]
        )}`.toUpperCase();

        
        nivelTratamiento = `${await getNameByDomainByLayerUrl(
          tratamiento.features[0].attributes[
            `${constans.Edificabilidad_Trat_urbanistico}`
          ],
          constans.Edificabilidad_Trat_urbanistico,
          constans.TRATAMIENTOS_SERVICE[2]
        )}`.toUpperCase(); */

        for (const feature of tratamiento.features) {
          tipoTratamiento.push(
            `${await getNameByDomainByLayerUrl(
              feature.attributes[`${constans.Edificabilidad_Tipo_TratUrb}`],
              constans.Edificabilidad_Tipo_TratUrb,
              constans.TRATAMIENTOS_SERVICE[2],
            )}`.toUpperCase(),
          );

          nivelTratamiento.push(
            `${await getNameByDomainByLayerUrl(
              feature.attributes[`${constans.Edificabilidad_Trat_urbanistico}`],
              constans.Edificabilidad_Trat_urbanistico,
              constans.TRATAMIENTOS_SERVICE[2],
            )}`.toUpperCase(),
          );
        }

        setValueTipoTratamiento(
          tipoTratamiento.filter((it, i) => arrayEdi.includes(i)).join(", "),
        );
        setValueNivelTratamiento(
          nivelTratamiento.filter((it, i) => arrayEdi.includes(i)).join(", "),
        );

        setValueNivel(
          tipoTratamiento[0] +
          // nivel.features[0].attributes.tipo_traturbanistico_ +
          " - " +
          nivelTratamiento[0],
          //  nivel.features[0].attributes.tratamiento_urbanistico
        );
      }

      /*  if (nivel.features.length > 0) {
        setValueNivel(
          valueTipoTratamiento +
            // nivel.features[0].attributes.tipo_traturbanistico_ +
            " - " +
            valueNivelTratamiento
          //  nivel.features[0].attributes.tratamiento_urbanistico
        );
      } */

      const featureMappings = [
        { data: alineamiento, setter: setValueAlineamiento },
        { data: estratificacion, setter: setValueEstratificacion },
        { data: edificabilidad, setter: setValueEdificabilidad },
        { data: nomenclatura, setter: setValueNomenclatura },
        { data: instrumentos, setter: setValueInstrumentos },
        { data: clasificacion, setter: setValueClasificacion },
        { data: inundacion, setter: setValueInundacion },
        { data: remocion, setter: setValueRemocion },
        { data: proteccion, setter: setValueProteccion },
        { data: riesgoRemocion, setter: setValueRiesgo },
        { data: tratamiento, setter: setValueTratamiento },
        { data: arcilla, setter: setValueArcilla },
        { data: espacioEfectivo, setter: setValueEspacioPublicoEfectivo },
        { data: espacioPropuesto, setter: setValueEspacioPublicoPropuesto },
        {
          data:
            planesParciales.features.length > 0
              ? { features: [mayorPP[1]] }
              : planesParciales,
          setter: setValuePlanesParciales,
        },
      ];

      setValuePredio(predio);
      featureMappings.forEach(({ data, setter }) => {
        if (data && data.features) {
          setter(data.features);
        }
      });

      setVisiblePanelConsulta(false);
      setVisiblePanelResultados(true);
    }
  };

  const findIntersectingPolygonIndices = (
    geometria,
    capa,
    intersectionOperator,
    areaOperator,
  ) => {
    const arrayFeatures = [];

    capa.features.forEach((pol, i) => {
      // Calcula la intersección entre la geometría principal y la geometría del polígono actual

      geometria.spatialReference = pol.geometry.spatialReference;
      const cobertura = intersectionOperator.execute(geometria, pol.geometry);

      // Si no hay intersección, pasa a la siguiente característica
      if (!cobertura) {
        return;
      }

      // Calcula el área de la cobertura en metros cuadrados y la redondea
      const coberturanum2 = Math.round(
        areaOperator.execute(cobertura, "square-meters"),
      );

      // Si el área de cobertura es positiva, añade el índice al array
      if (coberturanum2 && coberturanum2 > 0) {
        arrayFeatures.push(i);
      }
    });

    return arrayFeatures;
  };

  const generatePDFBarrios = () => {
    const reportBarrio = async () => {
      const barrio =
        valueResultadoBarrio == "-"
          ? "Barrio no encontrado"
          : valueResultadoBarrio;

      return await axios.post(
        `${import.meta.env.VITE_REACT_APP_API_URL_ALT
        }/consulta/reportar/barrio`,
        {
          barrio: barrio || "",
          referencia: valueResultadoReferencia || "",
          direccion: valueResultadoDireccion || "",
        },
      );
    };

    setMapLoading(true);
    let href = window.location.href; /* .substring(
      0,
      window.location.href.length - 4
    ); */

    if (valueResultadoBarrio === "") {
      setMsgAlert("No hay información de barrio disponible");
      setOpenAlert(true);
    } else {
      consultarBarrio(valueResultadoBarrio, async function (result) {
        if (result.barrio == "" || result.barrio == "-") {
          await reportBarrio();
          let msg =
            "En estos momentos la información del barrio no se encuentra " +
            "disponible. Lo invitamos a hacer la solicitud a través del " +
            "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
            "complementar la información a través de este medio.";

          setMsgAlert(msg);
          setOpenAlert(true);
        } else {
          let nombre = result.barrio.features[0].attributes.barrio;

          // using Java Script method to get PDF file
          fetch(`${href.split("#")[0]}pdf-barrios/BARRIO ${nombre}.pdf`)
            .then(async (response) => {
              const contentType = response.headers.get("content-type");

              if (
                !response.ok ||
                !contentType ||
                !contentType.includes("application/pdf")
              ) {
                props.setLoadingIcon(true);
                await reportBarrio();
                props.setLoadingIcon(false);
                setMsgAlert(
                  "En estos momentos la informacion del barrio no se encuentra disponible. Lo invitamos a hacer la solicitud a través del canal oficial de la Alcaldia distrital. Estaremos trabajando para disponer y complementaria informacion través de este medio.",
                );

                setOpenAlert(true);

                throw new Error("El archivo no existe o no es un PDF válido.");
              }
              return response.blob();
            })
            .then((blob) => {
              // Creating new object of PDF file
              const fileURL = window.URL.createObjectURL(blob);
              // Setting various property values
              let alink = document.createElement("a");
              alink.href = fileURL;
              alink.download = `FICHA BARRIO ${nombre}.pdf`;
              alink.click();
            })
            .catch((error) => {
              console.error(error.message);
            });
        }
      });
    }
    setMapLoading(false);
  };

  const generatePDFSectores = () => {
    let href = window.location.href;
    let _planoDescarga = "";
    let _nombrePlano = "";

    if (valueResultadoPoligono.includes("SN-1")) {
      setPlanoDescarga("01");
      setNombrePlano("Plano SN-1.pdf");

      _planoDescarga = "01";
      _nombrePlano = "Plano SN-1.pdf";
    } else {
      if (valueResultadoPoligono.includes("SN-2")) {
        setPlanoDescarga("02");
        setNombrePlano("Plano SN-2.pdf");

        _planoDescarga = "02";
        _nombrePlano = "Plano SN-2.pdf";
      } else {
        if (valueResultadoPoligono.includes("SN-3")) {
          setPlanoDescarga("03");
          setNombrePlano("Plano SN-3.pdf");

          _planoDescarga = "03";
          _nombrePlano = "Plano SN-3.pdf";
        } else {
          if (valueResultadoPoligono.includes("SN-4")) {
            setPlanoDescarga("04");
            setNombrePlano("Plano SN-4.pdf");

            _planoDescarga = "04";
            _nombrePlano = "Plano SN-4.pdf";
          } else {
            if (valueResultadoPoligono.includes("SN-5")) {
              setPlanoDescarga("05");
              setNombrePlano("Plano SN-5.pdf");

              _planoDescarga = "05";
              _nombrePlano = "Plano SN-5.pdf";
            } else {
              if (valueResultadoPoligono.includes("SN-6")) {
                setPlanoDescarga("06");
                setNombrePlano("Plano SN-6.pdf");

                _planoDescarga = "06";
                _nombrePlano = "Plano SN-6.pdf";
              } else {
                setPlanoDescarga("");
                setNombrePlano("");

                _planoDescarga = "";
                _nombrePlano = "";
              }
            }
          }
        }
      }
    }

    if (_planoDescarga == "") {
      let msg =
        "En estos momentos la información del sector normativo no se encuentra " +
        "disponible. Lo invitamos a hacer la solicitud a través del " +
        "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
        "complementar la información a través de este medio.";

      setMsgAlert(msg);
      setOpenAlert(true);
    } else {
      // using Java Script method to get PDF file
      fetch(`${href.split("#")[0]}pdf-sectores/${_planoDescarga}.pdf`).then(
        (response) => {
          response.blob().then((blob) => {
            // Creating new object of PDF file
            const fileURL = window.URL.createObjectURL(blob);

            // Setting various property values
            let alink = document.createElement("a");
            alink.href = fileURL;
            alink.download = `${_nombrePlano}`;
            alink.click();
          });
        },
      );
    }
  };

  const fullDirection = (direccion) => {
    const {
      viaPrimaria,
      numeroViaPrimaria,
      letraViaPrimaria,
      numeroViaSecundaria,
      letraViaSecundaria,
      complemento,
    } = direccion;
    return `${viaPrimaria} ${numeroViaPrimaria} ${letraViaPrimaria} # ${numeroViaSecundaria} ${letraViaSecundaria} - ${complemento}`;
  };

  const handleCloseAlert = () => {
    setOpenAlert(false);
  };

  const handleCloseCertificados = () => {
    setOpenCertificados(false);
  };

  const handleClickOpenCertificados = () => {
    setOpenCertificados(true);
  };

  const handleOpenImprimir = () => {
    setOpenImprimir(true);
  };
  const handleCloseImprimir = () => {
    setOpenImprimir(false);
  };

  const realizarNuevaConsulta = () => {
    setVisibleReferencia(true);
    setVisibleMatricula(false);
    setVisibleDireccion(false);
    setValueResultadoReferencia("");
    setValueResultadoDireccion("");
    setValueReferencia("");
    setValueMatricula("");
    setValueReferenciaNomenclatura("");
    setVisiblePanelResultados(false);
    setVisiblePanelConsulta(true); //Modificar a true jbuelvas 25/03/2026 estado original: true
    if (GlobalVars.polygonGraphic) {

      GlobalVars.polygonGraphic.geometry = null;
    }
  };

  const Measure = () => {
    return (
      //<div ref={measureDivRef} id="measureDiv">
      <div id="measureDiv">
        <button
          className="action-button esri-icon-measure-line"
          id="distanceButton"
          type="button"
          title="Medir distancia entre 2 o más puntos"
          onClick={(e) => measurementClick(e, "distance")}
        ></button>
        <button
          className="action-button esri-icon-measure-area"
          id="areaButton"
          type="button"
          title="Medir área"
          onClick={(e) => measurementClick(e, "area")}
        ></button>
        <button
          className="action-button esri-icon-trash"
          id="clearButton"
          type="button"
          title="Limpiar medidas"
          onClick={(e) => measurementClick(e, "clear")}
        ></button>
      </div>
    );
  };

  const LoadingSymbol = () => {
    return (
      <Grid item xs={12}>
        <Box pl={16} sx={{ textAlign: "center" }}>
          <ReactLoading type="bubbles" color="#142334" />
        </Box>

        <Box sx={{ textAlign: "center" }}>
          <Typography fontWeight="500">
            Consultando información del predio..
          </Typography>
        </Box>
      </Grid>
    );
  };

  // 1. Definimos los botones. 
  // Nota: 'visible' es una propiedad opcional para controlar el acceso.
  const botonesAccion = [
    { label: 'Certificados', icon: <DescriptionIcon />, action: handleClickOpenCertificados, visible: valueReferencia !== '' || valueDireccion !== '' },
    { label: 'Imprimir Plano', icon: <MapIcon />, action: handleOpenImprimir, visible: valueReferencia !== '' || valueDireccion !== '' },
    { label: 'Ficha de Barrio', icon: <FileDownloadIcon />, action: generatePDFBarrios, visible: valueReferencia !== '' || valueDireccion !== '' },
    { label: 'Ficha Normativa', icon: <FileDownloadIcon />, action: generatePDFSectores, visible: valueReferencia !== '' || valueDireccion !== '' },
    // Este botón solo aparecerá para el rol "nomenclatura"
    {
      label: 'Editar Dirección',
      icon: <EditNoteIcon />,
      action: () => setOpenEditNomenclatura(true),
      visible: user?.rol === 'nomenclatura' && valueReferencia === ''
    },
    {
      label: 'Editar Estratificacion',
      icon: <EditNoteIcon />,
      action: () => setOpenEditEstratificacion(true),
      visible: user?.rol === 'estrato' && valueReferencia === ''
    },
  ].filter(btn => btn.visible); // Solo mantenemos los que tienen visible: true

  const HREF = window.location.href;
  console.log(' valueReferencia ', valueReferencia);
  console.log(' valueReferenciaNomenclatura ', valueReferenciaNomenclatura);

  return (
    <>
      <Box sx={{ overflow: "auto", height: "100%", maxHeight: "85vh", p: 1 }}>
        {openEditNomenclatura && (
          <EditNomenclatura
            open={openEditNomenclatura}
            setOpen={setOpenEditNomenclatura}
            direccionVieja={valueResultadoDireccion}
            referencia={valueResultadoReferencia}
            attributes={direccionAttributes}
            geometria={geometry}
            onUpdate={handleClickOpenAlertNomenclatura}
          />
        )}
        {openEditNomenclaturaVial && (
          <EditNomenclaturaVial
            open={openEditNomenclaturaVial}
            setOpen={setOpenEditNomenclaturaVial}

          />
        )}

        {openEditEstratificacion && (
          <EditEstratificacion
            open={openEditEstratificacion}
            setOpen={setOpenEditEstratificacion}
            referencia={valueResultadoReferencia}
            /* attributes={valueEstratificacion[0]?.attributes} */
            attributes={valuePredio.attributes}
            geometria={geometry}
            onUpdate={handleClickOpenAlertEstratificacion}
          />
        )}

        {visiblePanelConsulta && (
          <Box>
            <Box
              data-tour="ciudad-datos"
              sx={{
                position: "relative",
                width: "100%",
                height: "50px",
                overflow: "hidden", // <--- Esto corta cualquier expansión hacia afuera
                borderRadius: "2px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                cursor: "pointer",
                // Eliminamos el transform del contenedor principal
              }}
              onClick={() => {
                const url = "https://aotronivel.barranquilla.gov.co";
                window.open(url, "_blank", "noopener,noreferrer");
              }}
            >
              {/* CAPA DEL VIDEO CON ZOOM INTERNO */}
              <Box
                component="video"
                autoPlay
                muted
                loop
                playsInline
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  zIndex: 0,
                  transition: "transform 0.5s ease", // Transición suave
                  // El video es el que crece, no el botón
                  "&:hover": {
                    transform: "scale(1.1)",
                  },
                }}
              >
                <source
                  src={conoceBarranquilla}
                  type="video/mp4"
                />
              </Box>

              {/* CAPA DE ESTILO (OVERLAY) */}
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(90deg, rgba(35,155,72,0.85) 0%, rgba(35,155,72,0.3) 100%)",
                  zIndex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  px: 2,
                  pointerEvents: "none", // Permite que el hover pase al video de abajo
                }}
              >
                <Typography
                  sx={{
                    color: "white",
                    fontSize: "1rem",
                    fontWeight: 800,
                    textShadow: "0px 2px 4px rgba(0,0,0,0.5)",
                    letterSpacing: "0.5px",
                    textTransform: "uppercase"
                  }}
                >
                  Conoce Barranquilla
                </Typography>

                <SendIcon sx={{
                  color: "white",
                  transform: "rotate(-45deg)",
                  filter: "drop-shadow(0px 2px 2px rgba(44, 29, 29, 0.5))"
                }} />
              </Box>
            </Box>

            <Box sx={{ px: 2, pt: 2, mb: 1 }}>
              <Typography
                variant="overline"
                sx={{
                  fontWeight: 800,
                  fontSize: '0.7em',
                  lineHeight: 2.2,
                  letterSpacing: '0.03em',
                  color: '#1E7E34',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                <SearchIcon sx={{ fontSize: '1rem' }} /> Seleccione el tipo de Búsqueda
              </Typography>
              {/* <Divider sx={{ mt: 0.5, borderColor: 'rgba(0,0,0,0.06)' }} /> */}
            </Box>
          </Box>

        )}
        {visiblePanelConsulta2 && (
          <Accordion
            data-tour="search"
            expanded={expanded === "panel1"}
            onChange={handleAccordionChange("panel1")}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1bh-content"
              id="panel1bh-header"
            >
              <div
                style={{
                  ...accordionStyle,
                  color: expanded === "panel1" ? selectedColor : "",
                }}
              >
                <IconNumbers />
                <Typography sx={{ flexShrink: 0 }}>
                  Referencia Catastral
                </Typography>
              </div>
            </AccordionSummary>
            <AccordionDetails>
              <TextField
                id="txtReferencia"
                label="Referencia Catastral"
                variant="outlined"
                size="medium"
                value={valueReferencia}
                /* onFocus={handleFocusTextReferencia} */
                onChange={(event) => {
                  setValueReferencia(event.target.value);
                  setError(event.target.value.length < 25);

                  if (event.target.value.length > 25) {
                    setValueReferencia((a) => a.substring(0, 25));
                  }
                }}
                fullWidth
                inputProps={{
                  maxLength: 25,
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <strong>08001</strong>
                    </InputAdornment>
                  ),
                }}
                helperText={
                  <>
                    <strong style={{ fontSize: "11px" }}>
                      {error
                        ? `25 caracteres requeridos. ${valueReferencia.length} de 25`
                        : "Ejemplo: 080010101000003250015000000000"}
                    </strong>
                  </>
                }
              />
              {
                !isLoading && (
                  <Grid item xs={12}>
                    <Button
                      id="btnConsultarPredio"
                      disabled={error}
                      fullWidth
                      variant="contained"
                      color="primary"
                      size="large"
                      startIcon={<SearchIcon />}
                      onClick={handleClickOpenAlert}
                    >
                      Consultar
                    </Button>
                  </Grid>
                ) /* : (
              <LoadingSymbol />
            ) */
              }
            </AccordionDetails>
          </Accordion>
        )}
        {visiblePanelConsulta2 && (
          <Accordion
            data-tour="tools-left"
            expanded={expanded === "panel2"}
            onChange={handleAccordionChange("panel2")}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel2bh-content"
              id="panel2bh-header"
            >
              <div
                style={{
                  ...accordionStyle,
                  color: expanded === "panel2" ? selectedColor : "",
                }}
              >
                <IconHome />
                <Typography sx={{ flexShrink: 0 }}>
                  Dirección Predial
                </Typography>
              </div>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>
                <TextField
                  id="outlined-basic"
                  label="Dirección"
                  variant="outlined"
                  size="medium"
                  contentEditable={false}
                  placeholder="Haz click y selecciona una direccion"
                  value={valueDireccion}
                  fullWidth
                  onClick={() => setVisibleComponenteDireccion(true)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationOnIcon />
                      </InputAdornment>
                    ),
                  }}
                />

                <Grid item xs={12}>
                  <Button
                    id="btnConsultarPredio"
                    fullWidth
                    variant="contained"
                    color="primary"
                    size="large"
                    startIcon={<SearchIcon />}
                    sx={{ marginTop: "1em" }}
                    onClick={handleClickOpenAlert}
                  >
                    Consultar
                  </Button>
                </Grid>
              </Typography>
            </AccordionDetails>
          </Accordion>
        )}
        {visiblePanelConsulta2 && (
          <Accordion
            data-tour="layers"
            expanded={expanded === "panel3"}
            onChange={handleAccordionChange("panel3")}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel3bh-content"
              id="panel3bh-header"
            >
              <div
                style={{
                  ...accordionStyle,
                  color: expanded === "panel3" ? selectedColor : "",
                }}
              >
                <IconLayoutDashboard />
                <Typography sx={{ flexShrink: 0 }}>Barrio</Typography>
              </div>
            </AccordionSummary>
            <AccordionDetails>
              <TextField
                id="outlined-select-currency"
                select
                label="Seleccione Barrio*"
                //onChange={handleChangeBarrio}
                fullWidth
              >
                <MenuItem onClick={(_) => handleChangeBarrio("-")}>-</MenuItem>
                {valueBarrios.length > 0 &&
                  valueBarrios.map((option) => (
                    <MenuItem
                      key={option.attributes.objectid}
                      value={option}
                      onClick={(e) => {
                        handleChangeBarrio(option);
                        // setValueResultadoBarrio(option.attributes.barrio);
                      }}
                    >
                      {option.attributes.barrio}
                    </MenuItem>
                  ))}
              </TextField>
              <Grid item xs={12}>
                <Button
                  sx={{
                    backgroundColor: `${"certificate.primary"}`,
                    marginTop: "1em",
                  }}
                  disabled={valueResultadoBarrio == "-"}
                  fullWidth
                  variant="contained"
                  size="large"
                  startIcon={<FileDownloadIcon />}
                  onClick={generatePDFBarrios}
                >
                  Descargar Ficha de mi Barrio
                </Button>
              </Grid>
            </AccordionDetails>
          </Accordion>
        )}

        {visiblePanelConsulta && (

          <Paper elevation={0} sx={{ borderRadius: '12px', border: '1px solid #eee', overflow: 'hidden' }}>


            {/* 1. TABS HORIZONTALES (CABECERA) */}
            <Tabs value={tabValue} onChange={handleTabChange} variant="fullWidth" >
              <Tab data-tour="tour-referencia" icon={<IconMapSearch size="18" />} label="Ref. Catastral" sx={{ textTransform: 'none', fontSize: '0.7rem' }} />
              <Tab data-tour="tour-direccion" icon={<IconHome size="18" />} label="Dirección" sx={{ textTransform: 'none', fontSize: '0.7rem' }} />
              <Tab data-tour="tour-barrio" icon={<IconLayoutDashboard size="18" />} label="Barrio" sx={{ textTransform: 'none', fontSize: '0.7rem' }} />

              {/* Renderizado Condicional por Rol */}
              {user?.rol === 'nomenclatura' && (
                <Tab
                  data-tour="tour-nomenclatura"
                  icon={<EditLocationAlt size="18" />}
                  label="Edición"
                  sx={{ textTransform: 'none', fontSize: '0.7rem' }}
                />
              )}
              {/* Renderizado Condicional por Rol */}
              {user?.rol === 'estrato' && (
                <Tab
                  data-tour="tour-estrato"
                  icon={<EditLocationAlt size="18" />}
                  label="Edición"
                  sx={{ textTransform: 'none', fontSize: '0.7rem' }}
                />
              )}
            </Tabs>

            {/* 2. AREA DE CONTENIDO (DINÁMICO) */}

            <Box sx={{ p: 2 }}>
              {/* Vistas de Tabs */}
              {tabValue === 0 && (
                <Box
                  component="section"
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.5,
                    p: 1,
                    width: '100%',
                    boxSizing: 'border-box'
                  }}
                >
                  <TextField
                    label="Referencia Catastral"
                    fullWidth
                    size="medium"
                    variant="outlined"
                    placeholder="0101000000325..."
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Box component="span" sx={{ color: 'primary.main', fontWeight: 800, fontSize: '0.8rem' }}>
                            08001
                          </Box>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiInputBase-input': {
                        fontSize: '0.8rem',
                        padding: '14px 6px',
                      },
                      '& .MuiInputLabel-root': {
                        fontSize: '0.8rem',
                      },
                      '& .MuiFormHelperText-root': {
                        fontSize: '0.65rem',
                        lineHeight: 1.2,
                        margin: '6px 0 0 4px',
                      },
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '6px',
                      }
                    }}
                    value={valueReferencia}
                    onChange={(event) => {
                      let val = event.target.value.replace(/\D/g, "");
                      if (val.length > 25) val = val.substring(0, 25);
                      setValueReferencia(val);
                      setError(val.length < 25);
                    }}
                    inputProps={{ maxLength: 25 }}
                    helperText={
                      <strong style={{ fontSize: "10px", fontWeight: 600, color: error ? '#d32f2f' : 'inherit' }}>
                        {error
                          ? `25 caracteres numéricos requeridos. ${valueReferencia.length} de 25`
                          : "Ejemplo: 080010101000003250015000000000"}
                      </strong>
                    }
                  />

                  {!isLoading && (
                    <Button
                      id="btnConsultarPredio"
                      disabled={error}
                      variant="contained"
                      fullWidth
                      size="small"
                      startIcon={<SearchIcon sx={{ fontSize: '1.1rem' }} />}
                      onClick={handleClickOpenAlert}
                      sx={{
                        mt: 0.5,
                        borderRadius: '8px',
                        textTransform: 'none',
                        fontSize: '0.75rem',
                        background: '#239B48',
                        py: 1,
                        boxShadow: '0 4px 14px 0 rgba(35, 155, 72, 0.39)',
                        '&:hover': { background: '#1e7e34', boxShadow: '0 6px 20px rgba(35, 155, 72, 0.23)' }
                      }}
                    >
                      Consultar Predio
                    </Button>
                  )}
                </Box>
              )}
              {tabValue === 1 && (
                <Box
                  component="section"
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.5, // Espacio reducido
                    p: 1,
                    width: '100%'
                  }}
                >
                  {/* Input Estilo "Botonera" */}
                  <TextField
                    label="Dirección"
                    size="medium"
                    fullWidth
                    variant="outlined"
                    value={valueDireccion}
                    contentEditable={false}
                    readOnly
                    placeholder="Haz clic aquí y selecciona una dirección"
                    onClick={() => setVisibleComponenteDireccion(true)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LocationOnIcon sx={{ color: 'primary.main', fontSize: '1.2rem' }} />
                        </InputAdornment>
                      ),
                      sx: {
                        cursor: 'pointer',
                        borderRadius: '8px',
                        bgcolor: 'rgba(0,0,0,0.02)',
                        '& input': { cursor: 'pointer' }, // Cursor de mano en todo el campo
                      }
                    }}
                    sx={{
                      '& .MuiInputBase-input': {
                        fontSize: '0.8rem',
                        padding: '14px 6px',
                      },
                      '& .MuiInputLabel-root': {
                        fontSize: '0.8rem',
                      },
                      '& .MuiFormHelperText-root': {
                        fontSize: '0.65rem',
                        lineHeight: 1.2,
                        margin: '6px 0 0 4px',
                      },
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '6px',
                      }
                    }}
                  />

                  {/* Botón de Acción Principal */}
                  <Button
                    id="btnConsultarPredio"
                    variant="contained"
                    fullWidth
                    size="small" // <--- Botón más delgado
                    startIcon={<SearchIcon sx={{ fontSize: '1.1rem' }} />}
                    onClick={handleClickOpenAlert}
                    sx={{
                      mt: 'auto',
                      borderRadius: '8px',
                      textTransform: 'none',
                      fontSize: '0.75rem',
                      background: '#239B48',
                      py: 0.8,
                      boxShadow: '0 4px 14px 0 rgba(35, 155, 72, 0.39)',
                      '&:hover': { background: '#1e7e34', boxShadow: '0 6px 20px rgba(35, 155, 72, 0.23)' }
                    }}
                  >
                    Consultar Predio
                  </Button>
                </Box>
              )}

              {tabValue === 2 && (
                <Box
                  component="section"
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.5, // Manteniendo la coherencia de espacio
                    p: 1,
                    width: '100%'
                  }}
                >
                  {/* Selector de Barrio con Icono */}
                  <TextField
                    select
                    label="Barrio"
                    size="small"
                    fullWidth
                    value={valueResultadoBarrio}
                    variant="outlined"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <IconLayoutDashboard size="1.1rem" color="#239B48" />
                        </InputAdornment>
                      ),
                      sx: { borderRadius: '8px', bgcolor: 'rgba(0,0,0,0.02)' }
                    }}
                    sx={{
                      '& .MuiInputBase-input': {
                        fontSize: '0.8rem',
                        padding: '14px 6px',
                      },
                      '& .MuiInputLabel-root': {
                        fontSize: '0.8rem',
                      },
                      '& .MuiFormHelperText-root': {
                        fontSize: '0.65rem',
                        lineHeight: 1.2,
                        margin: '6px 0 0 4px',
                      },
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '6px',
                      }
                    }}
                  >
                    <MenuItem value="-"><em>Seleccione un barrio...</em></MenuItem>
                    {valueBarrios.map((option) => (
                      <MenuItem
                        key={option.attributes.objectid}
                        value={option.attributes.barrio}
                        onClick={() => handleChangeBarrio(option)}
                        sx={{
                          fontSize: '0.75rem', // Un poco más pequeño y elegante
                          fontWeight: 500,
                          py: 1,              // Espaciado vertical equilibrado
                          px: 1.5,            // Espaciado horizontal
                          mx: 1,              // Margen lateral para que el hover no pegue al borde del menú
                          borderRadius: '8px', // Esquinas redondeadas al estilo moderno
                          transition: 'all 0.2s ease',
                          color: 'text.secondary',

                          // Estilo al pasar el mouse
                          '&:hover': {
                            backgroundColor: 'rgba(35, 155, 72, 0.08)', // Verde Barranquilla muy sutil
                            color: '#239B48', // El texto cambia al verde institucional
                          },

                          // Estilo cuando la opción está seleccionada
                          '&.Mui-selected': {
                            backgroundColor: 'rgba(35, 155, 72, 0.12)',
                            color: '#239B48',
                            fontWeight: 700,
                            '&:hover': {
                              backgroundColor: 'rgba(35, 155, 72, 0.2)',
                            }
                          }
                        }}
                      >
                        {option.attributes.barrio}
                      </MenuItem>
                    ))}
                  </TextField>

                  {/* Botón de Descarga con Estilo "Ghost/Outline" Moderno */}
                  <Button
                    variant="contained"
                    fullWidth
                    size="small"
                    disabled={valueResultadoBarrio === "-"}
                    startIcon={<FileDownloadIcon sx={{ fontSize: '1.1rem' }} />}
                    onClick={generatePDFBarrios}
                    sx={{
                      mt: 'auto',
                      borderRadius: '8px',
                      textTransform: 'none',
                      fontSize: '0.75rem',
                      background: '#239B48',
                      py: 0.8,
                      boxShadow: '0 4px 14px 0 rgba(35, 155, 72, 0.39)',
                      '&:hover': { background: '#1e7e34', boxShadow: '0 6px 20px rgba(35, 155, 72, 0.23)' }
                    }}
                  >
                    Descargar Ficha de Barrio
                  </Button>
                </Box>
              )}

              {tabValue === 3 && user?.rol === 'nomenclatura' && (
                <Box
                  component="section"
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.5,
                    p: 1,
                    width: '100%',
                    boxSizing: 'border-box'
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'text.secondary',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      ml: 0.5, // Un poco de margen para alinear con el TextField
                      mb: 0.5 // Reduce el espacio con el input para que parezcan agrupados
                    }}
                  >
                    Edición de Nomenclatura
                  </Typography>

                  <TextField
                    label="Referencia Catastral"
                    fullWidth
                    size="medium"
                    variant="outlined"
                    placeholder="0101000000325..."
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Box component="span" sx={{ color: 'primary.main', fontWeight: 800, fontSize: '0.8rem' }}>
                            08001
                          </Box>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiInputBase-input': {
                        fontSize: '0.8rem',
                        padding: '14px 6px',
                      },
                      '& .MuiInputLabel-root': {
                        fontSize: '0.8rem',
                      },
                      '& .MuiFormHelperText-root': {
                        fontSize: '0.65rem',
                        lineHeight: 1.2,
                        margin: '6px 0 0 4px',
                      },
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '6px',
                      }
                    }}
                    value={valueReferenciaNomenclatura}
                    onChange={(event) => {
                      let val = event.target.value.replace(/\D/g, "");
                      if (val.length > 25) val = val.substring(0, 25);
                      setValueReferenciaNomenclatura(val);
                      setErrorNomenclatura(val.length < 25);
                    }}
                    inputProps={{ maxLength: 25 }}
                    helperText={
                      <strong style={{ fontSize: "10px", fontWeight: 600, color: errorNomenclatura ? '#d32f2f' : 'inherit' }}>
                        {errorNomenclatura
                          ? `25 caracteres numéricos requeridos. ${valueReferenciaNomenclatura.length} de 25`
                          : "Ejemplo: 080010101000003250015000000000"}
                      </strong>
                    }
                  />

                  {!isLoadingNomenclatura && (
                    <Button
                      id="btnConsultarPredioNomenclatura"
                      disabled={errorNomenclatura}
                      variant="contained"
                      fullWidth
                      size="small"
                      startIcon={<SearchIcon sx={{ fontSize: '1.1rem' }} />}
                      onClick={handleClickOpenAlertNomenclatura}
                      sx={{
                        mt: 0.5,
                        borderRadius: '8px',
                        textTransform: 'none',
                        fontSize: '0.75rem',
                        background: '#239B48',
                        py: 1,
                        boxShadow: '0 4px 14px 0 rgba(35, 155, 72, 0.39)',
                        '&:hover': { background: '#1e7e34', boxShadow: '0 6px 20px rgba(35, 155, 72, 0.23)' }
                      }}
                    >
                      Consultar Predio / Nomenclatura
                    </Button>
                  )}
                </Box>
              )}

              {tabValue === 3 && user?.rol === 'estrato' && (
                <>
                  <Box
                    component="section"
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 1.5,
                      p: 1,
                      width: '100%',
                      boxSizing: 'border-box'
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'text.secondary',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        ml: 0.5, // Un poco de margen para alinear con el TextField
                        mb: 0.5 // Reduce el espacio con el input para que parezcan agrupados
                      }}
                    >
                      Edición de Estratificación
                    </Typography>

                    <TextField
                      label="Referencia Catastral"
                      fullWidth
                      size="medium"
                      variant="outlined"
                      placeholder="0101000000325..."
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Box component="span" sx={{ color: 'primary.main', fontWeight: 800, fontSize: '0.8rem' }}>
                              08001
                            </Box>
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        '& .MuiInputBase-input': {
                          fontSize: '0.8rem',
                          padding: '14px 6px',
                        },
                        '& .MuiInputLabel-root': {
                          fontSize: '0.8rem',
                        },
                        '& .MuiFormHelperText-root': {
                          fontSize: '0.65rem',
                          lineHeight: 1.2,
                          margin: '6px 0 0 4px',
                        },
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '6px',
                        }
                      }}
                      value={valueReferenciaEstratificacion}
                      onChange={(event) => {
                        let val = event.target.value.replace(/\D/g, "");
                        if (val.length > 25) val = val.substring(0, 25);
                        setValueReferenciaEstratificacion(val);
                        setErrorEstratificacion(val.length < 25);
                      }}
                      inputProps={{ maxLength: 25 }}
                      helperText={
                        <strong style={{ fontSize: "10px", fontWeight: 600, color: errorEstratificacion ? '#d32f2f' : 'inherit' }}>
                          {errorEstratificacion
                            ? `25 caracteres numéricos requeridos. ${valueReferenciaEstratificacion.length} de 25`
                            : "Ejemplo: 080010101000003250015000000000"}
                        </strong>
                      }
                    />

                    {(
                      <Button
                        id="btnConsultarPredioEstratificacion"
                        disabled={errorEstratificacion}
                        variant="contained"
                        fullWidth
                        size="small"
                        startIcon={<SearchIcon sx={{ fontSize: '1.1rem' }} />}
                        onClick={handleClickOpenAlertEstratificacion}
                        sx={{
                          mt: 0.5,
                          borderRadius: '8px',
                          textTransform: 'none',
                          fontSize: '0.75rem',
                          background: '#239B48',
                          py: 1,
                          boxShadow: '0 4px 14px 0 rgba(35, 155, 72, 0.39)',
                          '&:hover': { background: '#1e7e34', boxShadow: '0 6px 20px rgba(35, 155, 72, 0.23)' }
                        }}
                      >
                        Consultar Predio / Estratificacion
                      </Button>
                    )}
                  </Box>
                </>)}
            </Box>

          </Paper>
        )}

        {expanded === "panel2" && visibleComponenteDireccion && (
          <DireccionComponente
            openDireccion={true}
            closeDireccion={setVisibleComponenteDireccion}
            setValorDireccion={setValueDireccion}
            dataDireccion={dataDireccion}
            setDataDireccion={setDataDireccion}
          />
        )}
        {/*  {visiblePanelResultados2 && (
          <div style={{ padding: "1em", height: "90%" }}>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <Typography fontWeight="600">
                  Resultados de la consulta:
                </Typography>
                <Box
                  display={"flex"}
                  alignItems="center"
                  gap={2}
                  sx={{
                    p: 2,
                    bgcolor: `${"grey.200"}`,
                    borderRadius: "8px",
                    paddingBottom: "50px",
                  }}
                >
                  <Timeline
                    className="theme-timeline"
                    nonce={undefined}
                    onResize={undefined}
                    onResizeCapture={undefined}
                    sx={{
                      p: 0,
                      mb: "-40px",
                      "& .MuiTimelineConnector-root": {
                        width: "1px",
                        backgroundColor: "#efefef",
                      },
                      [`& .${timelineItemClasses.root}:before`]: {
                        flex: 0,
                        padding: 0,
                      },
                    }}
                  >
                    <TimelineItem
                      sx={{ minHeight: "fit-content", padding: "0.4em 0" }}
                    >
                      <TimelineSeparator>
                        <TimelineDot color="primary" variant="outlined" />
                        <TimelineConnector />
                      </TimelineSeparator>

                      <TimelineContent>
                        <Typography fontWeight="600" sx={{ padding: 0 }}>
                          {constans.OPCION_REFERENCIA}
                        </Typography>
                        <Typography
                          style={{ fontSize: "13px" }}
                          sx={{ padding: 0 }}
                        >
                          {valueResultadoReferencia}
                        </Typography>
                      </TimelineContent>
                    </TimelineItem>
                    <TimelineItem
                      sx={{ minHeight: "fit-content", padding: "0.4em 0" }}
                    >
                      <TimelineSeparator>
                        <TimelineDot color="secondary" variant="outlined" />
                        <TimelineConnector />
                      </TimelineSeparator>
                      <TimelineContent>
                        <Typography fontWeight="600" sx={{ padding: 0 }}>
                          {constans.OPCION_DIRECCION}
                        </Typography>
                        <Typography
                          style={{ fontSize: "13px" }}
                          sx={{ padding: 0 }}
                        >
                          {valueResultadoDireccion && formatearDireccion(valueResultadoDireccion)}
                        </Typography>
                      </TimelineContent>
                    </TimelineItem>
                    <TimelineItem
                      sx={{ minHeight: "fit-content", padding: "0.4em 0" }}
                    >
                      <TimelineSeparator>
                        <TimelineDot color="success" variant="outlined" />
                        <TimelineConnector />
                      </TimelineSeparator>
                      <TimelineContent>
                        <Typography fontWeight="600" sx={{ padding: 0 }}>
                          {constans.OPCION_BARRIO}
                        </Typography>
                        <Typography
                          style={{ fontSize: "13px" }}
                          sx={{ padding: 0 }}
                        >
                          {valueResultadoBarrio}
                        </Typography>
                      </TimelineContent>
                    </TimelineItem>
                    <TimelineItem
                      sx={{ minHeight: "fit-content", padding: "0.4em 0" }}
                    >
                      <TimelineSeparator>
                        <TimelineDot color="error" variant="outlined" />
                      </TimelineSeparator>
                      <TimelineContent>
                        <Typography fontWeight="600" sx={{ padding: 0 }}>
                          Localidad
                        </Typography>{" "}
                        <Typography
                          style={{ fontSize: "13px" }}
                          sx={{ padding: 0 }}
                        >
                          {valueResultadoLocalidad}
                        </Typography>
                      </TimelineContent>
                    </TimelineItem>
                    <p>Hola afuera grid</p>
                  </Timeline>
                  <Grid item xs={12}>
                    <p>Hola dentro grid</p>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-evenly",
                        flexWrap: 'wrap',
                        marginTop: "2em",
                      }}
                    >
                      <RoundedButton
                        icon={<DescriptionIcon />}
                        color={`${"certificate.primary"}`}
                        name={"Certificados"}
                        action={handleClickOpenCertificados}
                      />
                      <RoundedButton
                        icon={<FileDownloadIcon />}
                        color={`${"certificate.primary"}`}
                        name={"Ficha Barrio"}
                        action={generatePDFBarrios}
                      />
                      <RoundedButton
                        icon={<MapIcon />}
                        color={`${"certificate.primary"}`}
                        name={"Imprimir plano"}
                        action={handleOpenImprimir}
                      />
                      {valueTipoUso == "PEMP" && (
                        <RoundedButton
                          icon={<FileDownloadIcon />}
                          color={`${"certificate.primary"}`}
                          name={"Ficha Normativa"}
                          action={generatePDFSectores}
                        />
                      )}
                      {user?.rol == "nomenclatura" && (
                        <RoundedButton
                          icon={<EditNoteIcon />}
                          color={`${"certificate.primary"}`}
                          name={"Editar\n\rDireccion"}
                          action={() => {
                            setOpenEditNomenclatura(true);
                          }}
                        />
                      )}

                    </div>
                  </Grid>
                </Box>
                <br />
                
              </Grid>
              <Grid item xs={12}>
                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  size="large"
                  startIcon={<SearchIcon />}
                  onClick={realizarNuevaConsulta}
                >
                  Realizar Nueva Consulta
                </Button>
              </Grid>
            </Grid>
          </div>
        )} */}

        {(visiblePanelResultados || visiblePanelResultados2) && (
          <Box sx={{
            p: 0.6,
            width: '100%',
            minWidth: '320px',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxSizing: 'border-box',
            gap: 1 // Espaciado controlado entre bloques
          }}>
            <Typography variant="caption" fontWeight="800" sx={{ color: '#1E7E34', letterSpacing: 1, mb: 0.5, fontSize: '0.8em' }}>
              <Info sx={{ fontSize: '1rem', color: '#1E7E34' }} />  INFORMACIÓN DEL PREDIO
            </Typography>

            {/* Ficha de Datos Compacta con Label Sutil */}
            <Paper elevation={0} sx={{ p: 1.2, bgcolor: '#f8f9fa', borderRadius: '12px', border: '1px solid #eee' }}>
              <Stack spacing={0.8}>
                {[
                  { label: 'REFERENCIA', value: valueResultadoReferencia, icon: <IconMapSearch size={14} />, color: '#2196f3', fullWidth: true },
                  { label: 'DIRECCIÓN', value: formatearDireccion(valueResultadoDireccion), icon: <IconHome size={14} />, color: '#9c27b0', fullWidth: true },
                  { label: 'BARRIO', value: valueResultadoBarrio, icon: <IconLayoutDashboard size={14} />, color: '#4caf50', fullWidth: false },
                  { label: 'LOCALIDAD', value: valueResultadoLocalidad, icon: <IconMapPin size={14} />, color: '#f44336', fullWidth: false },
                ].map((item, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      flexDirection: item.fullWidth ? 'column' : 'row',
                      alignItems: item.fullWidth ? 'flex-start' : 'center',
                      gap: item.fullWidth ? 0.2 : 1,
                      width: '100%'
                    }}
                  >
                    {/* Cabecera o Label lateral */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, minWidth: item.fullWidth ? 'auto' : '75px' }}>
                      <Box sx={{ color: item.color, display: 'flex', opacity: 0.8 }}>{item.icon}</Box>
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 800,
                          color: 'text.disabled',
                          fontSize: '0.54rem',
                          letterSpacing: '0.04em'
                        }}
                      >
                        {item.label}
                      </Typography>
                    </Box>

                    {/* Valor del Dato */}
                    <Typography
                      noWrap={!item.fullWidth} // Solo corta si no es de ancho completo
                      sx={{
                        fontWeight: 700,
                        fontSize: '0.73rem',
                        color: 'text.primary',
                        pl: item.fullWidth ? 2.6 : 0, // Sangría solo para los que tienen label arriba
                        lineHeight: 1.1,
                        flexGrow: 1,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: 'block'
                      }}
                    >
                      {item.value || '---'}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Paper>

            {/* Botones Horizontales Estilo WhatsApp (Ultra Compactos) */}
            <Box sx={{ py: 1 }}>
              <Grid container spacing={0.5} justifyContent="center">
                {botonesAccion.map((btn, i) => {
                  // Identificamos si es el botón de editar basándonos en el label o una propiedad id
                  const isEditBtn = btn.label === 'Editar Dirección';

                  return (
                    <Grid
                      item
                      xs={botonesAccion.length === 5 ? 2.4 : 3}
                      key={i}
                    >
                      <Button
                        onClick={btn.action}
                        fullWidth
                        sx={{
                          flexDirection: 'column',
                          fontSize: '0.6rem',
                          textTransform: 'none',
                          p: 0.5,
                          minWidth: 0,
                          color: 'text.secondary', // Texto en naranja si es editar
                          fontWeight: 600,
                          '& .MuiButton-startIcon': {
                            margin: 0,
                            mb: 1,
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            // Color de fondo diferente para resaltar
                            bgcolor: isEditBtn ? '#239B48' : 'rgba(232, 245, 233, 1)',
                            color: isEditBtn ? '#fff' : '#239B48',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: isEditBtn ? '0 4px 12px rgba(0, 0, 0, 0.35)' : '0 2px 6px rgba(0, 0, 0, 0.15)',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            '& svg': { fontSize: isEditBtn ? 20 : 16 }
                          },
                          '&:hover .MuiButton-startIcon': {
                            bgcolor: '#239B48',
                            color: '#fff',
                            boxShadow: isEditBtn ? '0 4px 12px rgba(0, 0, 0, 0.5)' : ''
                          },
                          // Animación sutil de respiración si es el botón de editar
                          ...(isEditBtn && {
                            animation: 'pulse 2s infinite',
                            '@keyframes pulse': {
                              '0%': { transform: 'scale(1)' },
                              '50%': { transform: 'scale(1.05)' },
                              '100%': { transform: 'scale(1)' },
                            }
                          })
                        }}
                        startIcon={btn.icon}
                      >
                        {btn.label}
                      </Button>
                    </Grid>
                  );
                })}
              </Grid>
            </Box>

            {/* Botón Nueva Consulta Minimalista */}
            <Button
              fullWidth
              variant="contained"
              size="small"
              onClick={realizarNuevaConsulta}
              startIcon={<SearchIcon sx={{ fontSize: 16 }} />}
              sx={{
                mt: 'auto',
                borderRadius: '8px',
                textTransform: 'none',
                fontSize: '0.75rem',
                background: '#239B48',
                py: 0.8,
                boxShadow: '0 4px 14px 0 rgba(35, 155, 72, 0.39)',
                '&:hover': { background: '#1e7e34', boxShadow: '0 6px 20px rgba(35, 155, 72, 0.23)' }
              }}
            >
              Nueva Consulta
            </Button>
          </Box>
        )}
        <Dialog
          open={openAlert}
          TransitionComponent={Transition}
          keepMounted
          onClose={handleCloseAlert}
          aria-describedby="alert-dialog-slide-description"
        >
          <DialogTitle>
            {<WarningAmberIcon color="warning" />} Advertencia
          </DialogTitle>
          <DialogContent dividers>
            <DialogContentText id="alert-dialog-slide-description">
              {msgAlert}{" "}
              {msgAlert.includes("enlace") && (
                <strong>
                  <Link
                    href="https://www.barranquilla.gov.co/atencion-al-ciudadano/pqrsd"
                    target="_blank"
                    rel="noopener"
                  >
                    Haga su solicitud aquí.
                  </Link>
                </strong>
              )}
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseAlert}>Aceptar</Button>
          </DialogActions>
        </Dialog>

        <PrintComponent
          open={openImprimir}
          handleClose={handleCloseImprimir}
          handleOpen={handleOpenImprimir}
          geometry={geometry}
          dataPredio={dataPredio}
        />

        <BootstrapDialog
          onClose={handleCloseCertificados}
          aria-labelledby="customized-dialog-title"
          maxWidth="lg"
          fullWidth
          open={openCertificados}
        >
          <BootstrapDialogTitle
            id="customized-dialog-title"
            onClose={handleCloseCertificados}
          >
            Generar Certificados
            {entidad && <> para {entidad}</>}
          </BootstrapDialogTitle>
          <DialogContent dividers>
            {isMobile ? (
              <CertificadosMobile data={dataPredio} />
            ) : (
              <Certificados data={dataPredio} />
            )}
          </DialogContent>
          {/* <DialogActions>
            <Button autoFocus onClick={handleCloseCertificados}>
              Cerrar
            </Button>
            <Button
              sx={{ bgcolor: `${'certificate.primary'}` }}
              variant="contained"
              size="large"
              startIcon={<PlagiarismIcon />}
              onClick={handleCloseCertificados}
            >
              Generar Certificados
            </Button>
          </DialogActions> */}
        </BootstrapDialog>
        {/*  <Backdrop
          //className={classes.backdrop}
          sx={{
            backgroundColor: "#000000AA",
            zIndex: 1,
          }}
          open={mapIsLoading}
        >
          <ReactLoading
            type="bubbles"
            color="#239B48"
            width={"6em"}
            height={"6em"}
          />
        </Backdrop> */}
      </Box >
    </>
  );
};
