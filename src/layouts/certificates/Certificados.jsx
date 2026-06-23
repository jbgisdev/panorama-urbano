import { forwardRef, Fragment } from "react";
import { tipos } from "./constants/tipos";
import React, { useState, useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Switch from "@mui/material/Switch";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import Link from "@mui/material/Link";
import Button from "@mui/material/Button";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import TextField from "@mui/material/TextField";
import TableContainer from "@mui/material/TableContainer";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import TablePagination from "@mui/material/TablePagination";
import Chip from "@mui/material/Chip";
import Backdrop from "@mui/material/Backdrop";
import Tooltip from "@mui/material/Tooltip";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import DownloadIcon from '@mui/icons-material/Download';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import AssignmentIndOutlinedIcon from '@mui/icons-material/AssignmentIndOutlined';

import {
  CircularProgressWithLabel,
  StyledTableCell,
  AccordionItem,
  CertificadoListItem,
} from "./components/index";

import CircularProgress from "@mui/material/CircularProgress";
import {
  PDFDownloadLink,
  pdf,
  Page,
  Text,
  View,
  Document,
  StyleSheet,
} from "@react-pdf/renderer";

import { makeStyles } from "@mui/styles";
import { styled } from "@mui/material/styles";

import UsosImg from "../../../src/assets/images/logos/Icono_Uso_De_suelo.jpg";
import AlineamientoImg from "../../../src/assets/images/logos/Icono_Alineamiento.jpg";
import EdificabilidadImg from "../../../src/assets/images/logos/Icono_Edificabilidad.jpg";
import EstratificacionImg from "../../../src/assets/images/logos/Icono_Estratificacion.jpg";
import NomenclaturaImg from "../../../src/assets/images/logos/Icono_Nomenclatura.jpg";
import InstrumentosImg from "../../../src/assets/images/logos/Icono_Instrumentos.jpg";
import InundacionImg from "../../../src/assets/images/logos/flooded-house.png";
import RemocionImg from "../../../src/assets/images/logos/avalanche.png";
import RiesgoRemocionImg from "../../../src/assets/images/logos/Icono_Remocion.jpg";
import EspacioPublicoImg from "../../../src/assets/images/logos/Icono_Espacio.jpg";
import ProteccionImg from "../../../src/assets/images/logos/Icono_Proteccion.jpg";
import ClasificacionImg from "../../../src/assets/images/logos/Icono_Clasificacion.jpg";

import HomeIcon from "@mui/icons-material/Home";
import SignpostIcon from "@mui/icons-material/Signpost";
import SaveIcon from "@mui/icons-material/Save";
import ReportIcon from "@mui/icons-material/Report";
import VillaIcon from "@mui/icons-material/Villa";
import ArticleIcon from "@mui/icons-material/Article";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import EditRoadIcon from "@mui/icons-material/EditRoad";
import StreetviewIcon from "@mui/icons-material/Streetview";
import SearchIcon from "@mui/icons-material/Search";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PlaceIcon from "@mui/icons-material/Place";
import MapsHomeWorkIcon from "@mui/icons-material/MapsHomeWork";
import MapIcon from "@mui/icons-material/Map";
import FloodIcon from "@mui/icons-material/Flood";
import ErrorIcon from "@mui/icons-material/Error";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

import { saveAs } from "file-saver";
import axios from "axios";

import { InvoiceUsosPDF } from "./invoices/invoice-usos-pdf";
import { InvoicePempPDF } from "./invoices/invoices.pemp";
import { InvoicePepPDF } from "./invoices/invoices.pep";
import { InvoiceEdificabilidadPDF } from "./invoices/invoice-edificabilidad-pdf";
import { InvoiceAlineamientoPDF } from "./invoices/invoice-alineamiento-pdf";
import { InvoiceEstratificacionPDF } from "./invoices/invoice-estratificacion-pdf";
import { InvoiceNomenclaturaPDF } from "./invoices/invoice-nomenclatura-pdf";
import { InvoiceInstrumentosPDF } from "./invoices/invoice-instrumentos";
import { InvoiceProteccionPDF } from "./invoices/invoice-proteccion-pdf";
import { InvoiceClasificacionPDF } from "./invoices/invoice-clasificacion-pdf";

import ReCAPTCHA from "react-google-recaptcha";

import colorGreen from "@mui/material/colors/green";
import colorGrey from "@mui/material/colors/grey";
import { constans } from "../../global/constants/constants";
import { constant } from "lodash";
import { InvoiceInundacionPDF } from "./invoices/invoice-inundacion-pdf";
import { ErrorTecnico } from "./components";
import { Transition } from "../../global/utils/Transition";
import { InvoiceRemocionPDF } from "./invoices/invoice-remocion-pdf";
import { InvoiceEstratificacionAltPDF } from "./invoices/invoice-estratificacion-alt-pdf";
import { format, parseISO } from "date-fns";
import { formatHour } from "../../global/utils/formatHour";
import {
  getNameByDomain,
  getNameByDomainByLayerUrl,
} from "../../global/utils/getNameByDomain";
import { InvoiceRiesgoPDF } from "./invoices/invoice-riesgo-pdf";
import { InvoiceEdificabilidadPempPDF } from "./invoices/invoice-edificabilidad-pemp";
import { useMediaQuery } from "@mui/material";
import { InvoiceEspacioPDF } from "./invoices/invoice-espacio-pdf";

//import { direccionesNoPermitidas } from "../map/sharedMapFunctions/direccionesNoPermitidas";

import { generateQRCode } from "../../global/utils/generateQr";
import { json, useParams } from "react-router-dom";
import VerificadorVentanas from "../../global/utils/VerificadorVentanas";
import { InvoiceActividadesPDF } from "./invoices/invoices-actividades-pdf";
import { useTheme } from "@mui/material/styles";
import useAuthStore from "../../global/store/authStore";
import { formatearDireccion } from "../../global/utils/formatDireccion";

const steps = [
  "Consulte certificado por palabra clave",
  "Resultados lista de Actividades Permitidas",
];

/* const itemsErrorTecnico = [
  "Error en el dato",
  "Error geográfico",
  "Error en datos básicos del predio",
  "Error en datos temáticos del certificado",
  "Los datos salen en blanco",
  "Sin datos de barrio y/o pieza urbana",
]; */
const itemsErrorTecnico = [
  "Error temático (incluye datos del certificado y/o datos en blancos)",
  "Error geográfico",
  "Sin datos de barrio y/o pieza urbana",
];

const rows = [];
//Calle 34 43 31
const useStyles = makeStyles((theme) => ({
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: "#fff",
  },
}));

const mediaQueryStyles = makeStyles((theme) => ({
  paperScreenStyles: {
    [theme.breakpoints.down("sm")]: {
      width: "90% !important",
    },
  },
  gridBasicData: {
    [theme.breakpoints.up("md")]: {
      display: "flex",
      flexWrap: "wrap",
    },
  },
  listUso: {
    [theme.breakpoints.up("md")]: {
      minWidth: "271px",
    },
  },
  tableUso: {
    [theme.breakpoints.up("md")]: {
      display: "flex",
      flexWrap: "wrap",
      paddingLeft: "25px",
    },
  },
}));

function a11yProps(index) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`,
  };
}

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));

export const Certificados = (data) => {
  console.info(data.data);

  if (typeof data.data._poligono == "string") {
    data.data._poligono = [...new Set(data.data._poligono.trim().split(" "))];
  }

  const classes = useStyles();
  const mediaQuerys = mediaQueryStyles();

  const theme = useTheme();

  /// States declarations
  const [activeAccordion, setActiveAccordion] = useState(-1);
  /*  const [heights, setHeights] = useState(null);
  const contentRefs = useRef([]);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("calories");
  const [selected, setSelected] = useState([]); */
  const [page, setPage] = useState(0);

  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [progress, setProgress] = useState(2);
  const [visibleProgress, setVisibleProgress] = useState(false);

  const [radioSelectedValue, setRadioSelectedValue] = useState("");
  const [idActividadSelected, setIdActividadSelected] = useState("");
  const [actividadSelected, setActividadSelected] = useState("");
  const [estadoSelected, setEstadoSelected] = useState("");

  const [nombre, setNombre] = useState("");
  const [numeroIdentificacion, setNumeroIdentificacion] = useState("");
  const [direccion, setDireccion] = useState("");
  const [correo, setCorreo] = useState("");
  const [grupoPoblacion, setGrupoPoblacion] = useState("Ninguna");

  const [nombreEnabled, setNombreEnabled] = useState(true);
  const [numeroIdentificacionEnabled, setNumeroIdentificacionEnabled] =
    useState(true);
  const [direccionEnabled, setDireccionEnabled] = useState(true);
  const [correoEnabled, setCorreoEnabled] = useState(true);
  const [grupoPoblacionEnabled, setGrupoPoblacionEnabled] = useState(true);

  const [checkedUsos, setCheckedUsos] = useState(true);

  const [visiblePanelConsulta, setVisiblePanelConsulta] = useState(true);
  const [visiblePanelPrevisualizacion, setVisiblePanelPrevisualizacion] =
    useState(false);

  const [visibleInfoPrevisualizacion, setVisibleInfoPrevisualizacion] =
    useState(true);
  const [visibleInfoObservaciones, setVisibleInfoObservaciones] =
    useState(false);

  const [grupo, setGrupo] = useState("");
  const [subgrupo, setSubgrupo] = useState("");
  const [descripcionActividad, setDescripcionActividad] = useState("");
  const [listaEscalas, setListaEscalas] = useState([]);
  const [tituloSubgrupo, setTituloSubgrupo] = useState("Subgrupo");
  const [tituloGrupo, setTituloGrupo] = useState("Grupo");

  /*   const [escala, setEscala] = useState("");
  const [areaMinConstruccion, setAreaMinConstruccion] = useState("");
  const [areaMaxConstruccion, setAreaMaxConstruccion] = useState("");
  const [concepto, setConcepto] = useState(""); */

  const [visibleTabUsos, setVisibleTabUsos] = useState(true);
  const [visibleTabAlineamiento, setVisibleTabAlineamiento] = useState(false);
  const [visibleTabEdificabilidad, setVisibleTabEdificabilidad] =
    useState(false);
  const [visibleTabEstratificacion, setVisibleTabEstratificacion] =
    useState(false);
  const [visibleTabNomenclatura, setVisibleTabNomenclatura] = useState(false);
  const [visibleTabInstrumentos, setVisibleTabInstrumentos] = useState(false);
  const [visibleTabInundacion, setVisibleTabInundacion] = useState(false);
  const [visibleTabRemocion, setVisibleTabRemocion] = useState(false);
  const [visibleTabSueloProt, setVisibleTabSueloProt] = useState(false);
  const [visibleTabRiesgoRe, setVisibleTabRiesgoRe] = useState(false);
  const [visibleTabEspacioPub, setVisibleTabEspacioPub] = useState(false);
  const [visibleTabClasificacion, setVisibleTabClasificacion] = useState(false);

  const [valuePalabraClave, setValuePalabraClave] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  const [openAlert, setOpenAlert] = useState(false);
  const [openAlertError, setOpenAlertError] = useState(false);
  const [msgAlert, setMsgAlert] = useState("");
  const [visibleLinkSolicitud, setVisibleLinkSolicitud] = useState(false);
  const [titleAlert, setTitleAlert] = useState("Consultar");
  const [colorAlert, setColorAlert] = useState(colorGrey[50]);

  const [valueErrorTecnico, setValueErrorTecnico] = useState("");
  const [valueNumeroCertificados, setValueNumeroCertificados] = useState(1);
  const [valueFormulario, setValueFormulario] = useState("");

  const [listaActividades, setListaActividades] = useState([]);
  const [listaEdificabilidadBasica, setListaEdificabilidadBasica] = useState(
    [],
  );
  const [listaEdificabilidadMaxima, setListaEdificabilidadMaxima] = useState(
    [],
  );
  const [alineamientoData, setAlineamientoData] = useState([]);

  const [poligonoUsos, setPoligonoUsos] = useState(false);
  const [poligonoActividadSel, setPoligonoActividadSel] = useState(null);
  const [listaEdificabilidades, setListaEdificabilidades] = useState([]);
  const [edificabilidadPEMP, setEdificabilidadPEMP] = useState(0);

  const [activeStep, setActiveStep] = useState(0);
  const [errorTecnicoOpen, setErrorTecnicoOpen] = useState(false);
  const [completed, setCompleted] = useState({});
  const recaptchaRef = React.useRef();
  const [captchaSelected, setCaptcha] = useState(true);

  const isSmallScreen = useMediaQuery("(max-width:900px)");

  const [hasEntidad, setEntidad] = useState(false);
  const [prohibido, setProhibido] = useState([]);
  const { cedula } = useParams();
  const [actividades, setActividades] = useState({});
  const user = useAuthStore((state) => state.user);

  //const [registroActividad, setRegistroActividad] = useState(null);
  var registroActividad = {};

  const dataPdf = {
    _nombre: nombre,
    _numeroIdentificacion: numeroIdentificacion,
    _direccion: direccion,
    _correo: correo,
    _palabraClave: valuePalabraClave,
    _actividad: actividadSelected,
    _estado: estadoSelected,
    _predio: data,
    _grupo: grupo,
    _subgrupo: subgrupo,
    _consecutivo: "000000",
    _consecutivo_edificabilidad: "000000",
    _consecutivo_nomenclatura: "000000",
    _consecutivo_estratificacion: "000000",
    _consecutivo_alineamiento: "000000",
    _consecutivo_instrumentos: "000000",
    _salida_grafica_base64: constans.IMG_DEFAULT,
    _qr_base64: constans.IMG_DEFAULT,
    _qr_base64_edificabilidad: constans.IMG_DEFAULT,
    _qr_base64_nomenclatura: constans.IMG_DEFAULT,
    _qr_base64_estratificacion: constans.IMG_DEFAULT,
    _qr_base64_alineamiento: constans.IMG_DEFAULT,
    _qr_base64_instrumentos: constans.IMG_DEFAULT,
    _qr_base64_inundacion: constans.IMG_DEFAULT,
    _qr_base64_remocion: constans.IMG_DEFAULT,
    _descripcionActividad: descripcionActividad,
    _listaEscalas: listaEscalas,
    /*   _listaEdificabilidades: {},
    _listaEdificabilidadBasica: {},
    _listaEdificabilidadMaxima: {}, */
    _listaEdificabilidades: listaEdificabilidades,
    _listaEdificabilidadBasica: listaEdificabilidadBasica,
    _listaEdificabilidadMaxima: listaEdificabilidadMaxima,
    _tipoTratamiento: data.data._tipoTratamiento,
    _nivelTratamiento: data.data._nivelTratamiento,
    _alineamiento: data.data._alineamiento,
  };

  //console.info(dataPdf);

  const handleToggle = (index) => {
    if (activeAccordion === index) {
      setActiveAccordion(null);
    } else {
      setActiveAccordion(index);
    }
  };

  const consultarProhibido = () => {
    if (data.data._isBlocked) {
      const prohibidos = Object.entries(data.data._isBlocked)
        .filter(([_, value]) => typeof value === "boolean" && value === false)
        .map(([key]) => key.replace("cbd", ""));

      console.log(prohibidos);
      if (prohibidos.length > 0) {
        setProhibido(prohibidos);
        if (prohibidos.includes("Usos")) {
          setVisibleTabUsos(false);
        }
      }
    } else {
      setProhibido(null);
    }

    /* const { referencias, direcciones } = direccionesNoPermitidas;

    const refPro = referencias.find((item) => {
      return data.data._referencia == item;
    });
    const dirPro = direcciones.find((dir) => dir == data.data._direccion);

    if (dirPro) {
      setProhibido(true);
    }

    if (refPro) {
      setProhibido(true);
    } */
  };

  useEffect(() => {
    /*  if (data.data._tratamiento.length > 0) {
      getNameByDomainByLayerUrl(
        data.data._tratamiento[0].attributes[
          `${constans.Edificabilidad_Tipo_TratUrb}`
        ],
        constans.Edificabilidad_Tipo_TratUrb,
        constans.TRATAMIENTOS_SERVICE[2]
      ).then((d) => console.info("Tipo_TratUrb", d));

      getNameByDomainByLayerUrl(
        data.data._tratamiento[0].attributes[
          `${constans.Edificabilidad_Trat_urbanistico}`
        ],
        constans.Edificabilidad_Trat_urbanistico,
        constans.TRATAMIENTOS_SERVICE[2]
      ).then((d) => console.info("Trat_urbanistico", d));
    } */

    //["Tipo_TratUrb", "Trat_urbanistico"]

    function initialData() {
      //      console.log(user);

      if (user?.rol == "funcionario") {
        setNombre(user.nombre);
        setNumeroIdentificacion("8901020181");
        setDireccion("Calle 34 43 31");
        setGrupoPoblacion("Entidades públicas");

        setNombreEnabled(false);
        setNumeroIdentificacionEnabled(false);
        setDireccionEnabled(false);
        setGrupoPoblacionEnabled(false);

        if (user.email && !user.email.includes("user")) {
          setCorreo(user.email);
          setCorreoEnabled(false);
        }
      } else {
        setNombre(user?.nombre);
        setCorreo(user?.email);
        setGrupoPoblacion("Entidades públicas");
      }
    }

    initialData();

    getActividadesByPol();

    const href = window.location.href;

    consultarProhibido();

    if (data.data._proteccion.length > 0) {
      data.data._poligono.push("P");
    }

    if (href.includes("VUI") || href.includes("VUCE")) {
      setEntidad(true);
    }

    if (data.data._poligono[0] == "" || data.data._proteccion.length > 0) {
      setVisibleTabUsos(false);
      setNumeroCertificados(0);
    }

    const setEdificabilidad = () => {
      /*  let url =
        `${import.meta.env.VITE_REACT_APP_API_URL}/consulta/edificabilidad/${data.data._nivelTratamiento
        }/${data.data._tipoTratamiento}/`;
      */

      let url = "";

      if (data.data._tipoUso == "PEMP") {
        url = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/edificabilidad/PEMP/${data.data._referencia}/`;

        axios.get(url).then((resp) => {
          if (resp.data) {
            let item = resp.data.item;
            setEdificabilidadPEMP(item);
          }
        });
      } else {
        let listaEdiBas = {};
        let listaEdiMax = {};
        let listaEdi = {};

        let listaEdiBasi = {};
        let listaEdiMaxi = {};
        let listaEdif = {};

        /*     setListaEdificabilidadBasica({});
        setListaEdificabilidadMaxima({});
        setListaEdificabilidades({}); */
        let counter = 0;
        data.data._nivelTratamiento.split(",").forEach((nivel, i) => {
          url = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
            }/consulta/edificabilidad/${nivel.trim()}/${data.data._tipoTratamiento
              .split(",")
            [i].trim()}/`;

          try {
            axios.get(url).then((resp) => {
              if (resp.data) {
                if (resp.data.data) {
                  /* resp.data.data.forEach((item) => {
                  let edi_bas = {
                    EDI_BAS_RANGO: item.p_basranpre,
                    EDI_BAS_DENSIDAD: item.p_basden,
                    EDI_BAS_ALTURA: item.p_basalt,
                  };
  
                  let edi_max = {
                    EDI_MAX_RANGO: item.p_maxranpr,
                    EDI_MAX_DENSIDAD: item.p_maxden,
                    EDI_MAX_ALTURA: item.p_maxalt,
                  };
  
                  let edificabilidad = {
                    EDI_BAS_RANGO: item.p_basranpre,
                    EDI_BAS_DENSIDAD: item.p_basden,
                    EDI_BAS_ALTURA: item.p_basalt,
                    EDI_MAX_RANGO: item.p_maxranpr,
                    EDI_MAX_DENSIDAD: item.p_maxden,
                    EDI_MAX_ALTURA: item.p_maxalt,
                  };
  
                  listaEdiBas.push(edi_bas);
                  listaEdiMax.push(edi_max);
  
                  listaEdi.push(edificabilidad);
                }); */

                  listaEdiBas = resp.data.data.listaBasica;
                  listaEdiMax = resp.data.data.listaMaxima;
                  listaEdi = listaEdiBas.map((val, i) => ({
                    ...listaEdiBas[i],
                    ...listaEdiMax[i],
                  }));

                  /*  console.log(
                    nivel.trim() +
                      "/" +
                      data.data._tipoTratamiento.split(",")[i].trim(),
                    listaEdiBas,
                    listaEdiMax,
                    listaEdi
                  ); */
                  listaEdiBasi = {
                    ...listaEdiBasi,
                    [nivel.trim()]: listaEdiBas,
                  };
                  listaEdiMaxi = {
                    ...listaEdiMaxi,
                    [nivel.trim()]: listaEdiMax,
                  };
                  listaEdif = { ...listaEdif, [nivel.trim()]: listaEdi };

                  counter++;

                  if (
                    counter == data.data._nivelTratamiento.split(",").length
                  ) {
                    /*   dataPdf._listaEdificabilidadBasica = listaEdiBasi;
                    dataPdf._listaEdificabilidadMaxima = listaEdiMaxi;
                    dataPdf._listaEdificabilidades = listaEdif; */
                    setListaEdificabilidadBasica(listaEdiBasi);
                    setListaEdificabilidadMaxima(listaEdiMaxi);

                    setListaEdificabilidades(listaEdif);
                  }
                  /* setListaEdificabilidadBasica(listaEdiBas);
                setListaEdificabilidadMaxima(listaEdiMax);

                setListaEdificabilidades(listaEdi); */
                }
              }
            });
          } catch (error) {
            console.error(error);
          }
        });
      }
    };

    setEdificabilidad();
  }, []);

  const handleChangeRadioSelectedValue = (event, item) => {
    setProgress(10);
    setVisibleProgress(true);
    registroActividad = item;
    setIdActividadSelected(item.ID_ACT_ECO);
    setActividadSelected(item.NOM_ACT_ECONOMICA);
    setEstadoSelected(item.ESTADO);
    setRadioSelectedValue(event.target.value);
    setPoligonoUsos(data.data._poligono);
    setPoligonoActividadSel(item.POLIGONO);

    if (!item.REG_ACTIVIDAD) {
      let urls = [
        `${import.meta.env.VITE_REACT_APP_API_URL_ALT}/consulta/actividad/id/${item.ID_ACT_ECO
        }`,

        `${import.meta.env.VITE_REACT_APP_API_URL_ALT
        }/consulta/actividad/informacion/escala/${item.ID_ACT_ECO
        }/${item.POLIGONO.split(",")[0].trim()}`,
      ];

      const requests = urls.map((url) => axios.get(url));

      try {
        axios.all(requests).then((responses) => {
          let cont = 0;

          responses.forEach((resp) => {
            cont += 1;

            if (resp.config.url.includes("escala")) {
              let rows = [];
              /*  let eLocal = resp.data.data.infoescaladetlocal;
              let eZonal = resp.data.data.infoescaladetzonal;
              let eDistrital = resp.data.data.infoescaladetdistrital;
              let eMetropolitana = resp.data.data.infoescaladetmetropolitana; */
              let eLocal = resp.data.data["Escala Local"] || [];
              let eZonal = resp.data.data["Escala Zonal"] || [];
              let eDistrital = resp.data.data["Escala Distrital"] || [];
              let eMetropolitana =
                resp.data.data["Escala Metropolitana/Regional"] || [];

              if (eLocal.length > 0) {
                rows.push(
                  createDataEscalas(
                    "LOCAL",
                    eLocal[0].P_AREA_MINIMA_CONSTRUCCION,
                    eLocal[0].P_AREA_MAXIMA_CONSTRUCCION,
                    "COMPATIBLE",
                  ),
                );
              } else {
                rows.push(createDataEscalas("LOCAL", "-", "-", "PROHIBIDO"));
              }

              if (eZonal.length > 0) {
                rows.push(
                  createDataEscalas(
                    "ZONAL",
                    eZonal[0].P_AREA_MINIMA_CONSTRUCCION,
                    eZonal[0].P_AREA_MAXIMA_CONSTRUCCION,
                    "COMPATIBLE",
                  ),
                );
              } else {
                rows.push(createDataEscalas("ZONAL", "-", "-", "PROHIBIDO"));
              }

              if (eDistrital.length > 0) {
                rows.push(
                  createDataEscalas(
                    "DISTRITAL",
                    eDistrital[0].P_AREA_MINIMA_CONSTRUCCION,
                    eDistrital[0].P_AREA_MAXIMA_CONSTRUCCION,
                    "COMPATIBLE",
                  ),
                );
              } else {
                rows.push(
                  createDataEscalas("DISTRITAL", "-", "-", "PROHIBIDO"),
                );
              }

              if (eMetropolitana.length > 0) {
                rows.push(
                  createDataEscalas(
                    "METROPOLITANA",
                    eMetropolitana[0].P_AREA_MINIMA_CONSTRUCCION,
                    eMetropolitana[0].P_AREA_MAXIMA_CONSTRUCCION,
                    "COMPATIBLE",
                  ),
                );
              } else {
                rows.push(
                  createDataEscalas("METROPOLITANA", "-", "-", "PROHIBIDO"),
                );
              }

              setListaEscalas(rows);

              data.data.escalas = rows;
            } else if (resp.config.url.includes("actividad")) {
              if (resp.data.data.length > 0) {
                /*    setGrupo(resp.data.data[0].P_NOMACT);
              setSubgrupo(resp.data.data[0].P_NOMTIPOUSO);
              setDescripcionActividad(resp.data.data[0].P_NOMACTECO); */
                setGrupo(resp.data.data[0].NOM_ACTIVIDAD);
                setSubgrupo(resp.data.data[0].NOM_TIPO_USO);
                setDescripcionActividad(resp.data.data[0].DESCRIPCION);
              } else {
                setGrupo("-");
                setSubgrupo("-");
                setDescripcionActividad("-");
              }
            }

            setTituloGrupo("Grupo");
            setTituloSubgrupo("Subgrupo");

            if (cont == responses.length) {
              setVisiblePanelConsulta(false);
              setVisiblePanelPrevisualizacion(true);
            }
          });
        });
      } catch (error) {
        setVisibleProgress(false);
        console.error(error);
      }
    } else {
      let rows = [];

      if (data.data._tipoUso == "PEMP") {
        let eLocal = registroActividad.REG_ACTIVIDAD.p_local;
        let eZonal = registroActividad.REG_ACTIVIDAD.p_zonal;
        let eDistrital = registroActividad.REG_ACTIVIDAD.p_distrital;
        let eMetropolitana = registroActividad.REG_ACTIVIDAD.p_metropolitana;

        if (eLocal != "-") {
          rows.push(
            createDataEscalas(
              "LOCAL",
              "-",
              eLocal,
              registroActividad.REG_ACTIVIDAD.p_condiciones,
            ),
          );
        } else {
          rows.push(createDataEscalas("LOCAL", "-", "-", "-"));
        }

        if (eZonal != "-") {
          rows.push(
            createDataEscalas(
              "ZONAL",
              "-",
              eZonal,
              registroActividad.REG_ACTIVIDAD.p_condiciones,
            ),
          );
        } else {
          rows.push(createDataEscalas("ZONAL", "-", "-", "-"));
        }

        if (eDistrital != "-") {
          rows.push(
            createDataEscalas(
              "DISTRITAL",
              "-",
              eDistrital,
              registroActividad.REG_ACTIVIDAD.p_condiciones,
            ),
          );
        } else {
          rows.push(createDataEscalas("DISTRITAL", "-", "-", "-"));
        }

        if (eMetropolitana != "-") {
          rows.push(
            createDataEscalas(
              "METROPOLITANA",
              "-",
              eMetropolitana,
              registroActividad.REG_ACTIVIDAD.p_condiciones,
            ),
          );
        } else {
          rows.push(createDataEscalas("METROPOLITANA", "-", "-", "-"));
        }

        setListaEscalas(rows);
        data.data.escalas = rows;

        setTituloGrupo("Grupo");
        setGrupo(registroActividad.REG_ACTIVIDAD.p_grupo);
        setSubgrupo(registroActividad.REG_ACTIVIDAD.p_concepto);
        setDescripcionActividad(
          registroActividad.REG_ACTIVIDAD.p_actividad_economica,
        );
        data.data.PEMP_data = registroActividad.REG_ACTIVIDAD;
      } else {
        if (data.data._tipoUso == "PEP") {
          setTituloGrupo("Uso del Suelo");

          setGrupo(registroActividad.REG_ACTIVIDAD.p_uso_suelo);
          setSubgrupo("PERMITIDO");
          setDescripcionActividad(
            registroActividad.REG_ACTIVIDAD.p_desc_actividad,
          );

          data.data.subgrupo = "PERMITIDO";
          data.data.descripcionActividad =
            registroActividad.REG_ACTIVIDAD.p_desc_actividad;
          data.data.grupo = registroActividad.REG_ACTIVIDAD.p_uso_suelo;
        }
      }

      setTituloSubgrupo("Concepto");
      setVisiblePanelConsulta(false);
      setVisiblePanelPrevisualizacion(true);
    }
    setProgress(10);
    setVisibleProgress(false);
  };

  const handleChangeErrorTecnico = (event) => {
    setValueErrorTecnico(event.target.value);
  };

  const handleCloseAlert = () => {
    setOpenAlert(false);
    setVisibleLinkSolicitud(false);
    setTitleAlert("");
    setMsgAlert("");
    setColorAlert(colorGrey[50]);
  };

  const handleCloseAlertError = () => {
    setOpenAlertError(false);
  };

  const handleSetFormulario = (formulario) => {
    setValueFormulario(formulario);
  };

  const handleOpenAlertError = () => {
    if (
      nombre === "" ||
      numeroIdentificacion === "" ||
      correo === "" ||
      grupoPoblacion === ""
    ) {
      abrirmensajeAlerta(
        "¡Advertencia!",
        "Diligencie los datos básicos para enviar el reporte del error técnico.",
        false,
      );
    } else {
      if (!checkEmailMask(correo)) {
        abrirmensajeAlerta(
          "¡Advertencia!",
          "Diligencie un correo electrónico válido.",
          false,
        );
        return;
      }
      setOpenAlertError(true);
    }
  };

  const handleChangeTextPalabraClave = (event) => {
    setValuePalabraClave(event.target.value);
  };

  function setNumeroCertificados(valor) {
    if (valor) {
      setValueNumeroCertificados(valueNumeroCertificados + 1);
    } else {
      setValueNumeroCertificados(valueNumeroCertificados - 1);
    }
  }

  function blockByCertificado({
    certificado,
    callback = null,
    customMsg = null,
  }) {
    if (prohibido && prohibido.includes(certificado)) {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");

      const mensajeProhibido = `En este momento no se puede brindar información del certificado seleccionado,
        para mayor información realice su consulta en el siguiente enlace...`;

      let msg = customMsg || mensajeProhibido;

      callback && callback();

      setVisibleLinkSolicitud(true);
      setMsgAlert(msg);
      setOpenAlert(true);

      return true;
    }
    return false;
  }

  const handleTabUsos = (event, newValue) => {
    if (blockByCertificado({ certificado: "Usos", callback: () => { } })) {
      return;
    }

    if (data.data._poligono[0] == "") {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");
      let msg =
        "Lo sentimos, no se encontraron poligonos de usos intersectados para este predio. Para mayor información realice su consulta " +
        "en el siguiente enlace...";
      setMsgAlert(msg);
      setVisibleLinkSolicitud(true);
      setVisibleTabAlineamiento(false);
      setOpenAlert(true);
    } else if (newValue && data.data._proteccion.length > 0) {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");

      let msg =
        "El predio en consulta se ubica dentro de área clasificada como suelo de protección, el cual posee restricción para su desarrollo," +
        " por lo que no se puede brindar  en este momento información del alineamiento solicitado, para mayor información realice su consulta " +
        "en el siguiente enlace...";
      /* "No se puede generar el certificado de Alineamiento, la información solicitada no se encuentra " +
        "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
        "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
        "complementar la información a través de este medio."; */
      setMsgAlert(msg);
      setVisibleLinkSolicitud(true);
      setVisibleTabAlineamiento(false);
      setOpenAlert(true);
    } else {
      setVisibleTabUsos(event.target.checked);
      setNumeroCertificados(newValue);
    }
  };

  const handleTabAlineamiento = (event, newValue) => {
    if (
      blockByCertificado({ certificado: "Alineamiento", callback: () => { } })
    ) {
      return;
    }

    /*     
        if (prohibido) {
          setColorAlert(colorGreen[50]);
          setTitleAlert("Lo sentimos...");
          let msg = `El predio en consulta se ubica dentro del área sobre la que gravita decisión administrativa que
           limita el desarrollo de edificaciones, por lo que no se puede brindar en este momento información ,
            para mayor información realice su consulta en el siguiente enlace...`;
    
          setMsgAlert(msg);
          setVisibleLinkSolicitud(true);
          setVisibleTabAlineamiento(false);
          setOpenAlert(true);
          return;
        } */

    if (newValue && data.data._proteccion.length > 0) {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");

      let msg =
        "El predio en consulta se ubica dentro de área clasificada como suelo de protección, el cual posee restricción para su desarrollo," +
        " por lo que no se puede brindar  en este momento información del alineamiento solicitado, para mayor información realice su consulta " +
        "en el siguiente enlace...";
      /* "No se puede generar el certificado de Alineamiento, la información solicitada no se encuentra " +
        "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
        "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
        "complementar la información a través de este medio."; */
      setMsgAlert(msg);
      setVisibleLinkSolicitud(true);
      setVisibleTabAlineamiento(false);
      setOpenAlert(true);
    } else {
      /* if (data.data._alineamiento[0].attributes.LB_LC_Prd == "-1") { */
      if (newValue && data.data._alineamiento.length == 0) {
        setColorAlert(colorGreen[50]);
        setTitleAlert("Lo sentimos...");

        let msg =
          "No se puede generar el certificado de Alineamiento, la información solicitada no se encuentra " +
          "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
          "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
          "complementar la información a través de este medio.";
        setMsgAlert(msg);
        setVisibleLinkSolicitud(true);
        setVisibleTabAlineamiento(false);
        setOpenAlert(true);
      } else {
        setVisibleLinkSolicitud(false);
        setVisibleTabAlineamiento(newValue);
        setNumeroCertificados(newValue);
      }
    }
  };

  const handleTabEdificabilidad = (event, newValue) => {
    if (
      blockByCertificado({ certificado: "Edificacion", callback: () => { } })
    ) {
      return;
    }

    const condition =
      data.data._tratamiento.length == 0
        ? true
        : newValue &&
        (data.data._tipoUso == "PEMP"
          ? !edificabilidadPEMP
          : listaEdificabilidadBasica.length == 0);

    if (
      /* newValue &&
      (!edificabilidadPEMP || listaEdificabilidadBasica.length == 0) */
      condition
    ) {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");

      let msg =
        "No se puede generar el certificado de Edificabilidad, la información solicitada no se encuentra " +
        "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
        "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
        "complementar la información a través de este medio.";
      setMsgAlert(msg);
      setVisibleLinkSolicitud(true);
      setVisibleTabEdificabilidad(false);
      setOpenAlert(true);
    } else if (newValue && data.data._proteccion.length > 0) {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");

      let msg =
        "El predio en consulta se ubica dentro de área clasificada como suelo de protección, el cual posee restricción para su desarrollo," +
        " por lo que no se puede brindar  en este momento información del alineamiento solicitado, para mayor información realice su consulta " +
        "en el siguiente enlace...";
      /* "No se puede generar el certificado de Alineamiento, la información solicitada no se encuentra " +
        "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
        "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
        "complementar la información a través de este medio."; */
      setMsgAlert(msg);
      setVisibleLinkSolicitud(true);
      setVisibleTabEdificabilidad(false);
      setOpenAlert(true);
    } else {
      setVisibleLinkSolicitud(false);
      setVisibleTabEdificabilidad(newValue);
      setNumeroCertificados(newValue);
    }
  };

  const handleTabEstratificacion = (event, newValue) => {
    if (
      blockByCertificado({ certificado: "Estratificacion", callback: () => { } })
    ) {
      return;
    }

    if (newValue && data.data._estratificacion.length == 0) {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");

      let msg =
        "No se puede generar el certificado de Estratificación, la información solicitada no se encuentra " +
        "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
        "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
        "complementar la información a través de este medio.";
      setMsgAlert(msg);
      setVisibleLinkSolicitud(true);
      setVisibleTabEstratificacion(false);
      setOpenAlert(true);
    } else {
      setVisibleLinkSolicitud(false);
      setVisibleTabEstratificacion(newValue);
      setNumeroCertificados(newValue);
    }
  };

  const handleTabNomenclatura = (event, newValue) => {
    if (
      blockByCertificado({ certificado: "Nomenclatura", callback: () => { } })
    ) {
      return;
    }

    if (newValue && data.data._nomenclatura.length == 0) {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");

      let msg =
        "No se puede generar el certificado de Nomenclatura, la información solicitada no se encuentra " +
        "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
        "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
        "complementar la información a través de este medio.";
      setMsgAlert(msg);
      setVisibleLinkSolicitud(true);
      setVisibleTabNomenclatura(false);
      setOpenAlert(true);
    } else {
      setVisibleLinkSolicitud(false);
      setVisibleTabNomenclatura(newValue);
      setNumeroCertificados(newValue);
    }
  };

  const handleTabInstrumentos = (event, newValue) => {
    if (
      blockByCertificado({ certificado: "Instrumentos", callback: () => { } })
    ) {
      return;
    }

    if (newValue && data.data._instrumentos.length == 0) {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");

      let msg =
        "No se puede generar el certificado de Instrumentos de Planificación, la información solicitada no se encuentra " +
        "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
        "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
        "complementar la información a través de este medio.";
      setMsgAlert(msg);
      setVisibleLinkSolicitud(true);
      setVisibleTabInstrumentos(false);
      setOpenAlert(true);
    } else {
      setVisibleLinkSolicitud(false);
      setVisibleTabInstrumentos(newValue);
      setNumeroCertificados(newValue);
    }
  };

  const handleTabInundacion = (event, newValue) => {
    if (blockByCertificado({ certificado: "Inundacion", callback: () => { } })) {
      return;
    }

    if (newValue && data.data._inundacion.length == 0) {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");

      let msg =
        "No se puede generar el certificado de Riesgo de Inundación, la información solicitada no se encuentra " +
        "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
        "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
        "complementar la información a través de este medio.";
      setMsgAlert(msg);
      setVisibleLinkSolicitud(true);
      setVisibleTabInundacion(false);
      setOpenAlert(true);
    } else {
      setVisibleLinkSolicitud(false);
      setVisibleTabInundacion(newValue);
      setNumeroCertificados(newValue);
    }
  };

  const handleTabRemocion = (event, newValue) => {
    if (blockByCertificado({ certificado: "Remocion", callback: () => { } })) {
      return;
    }

    if (newValue && data.data._remocion.length == 0) {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");

      let msg =
        "No se puede generar el certificado de Riesgo de Remoción en Masa, la información solicitada no se encuentra " +
        "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
        "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
        "complementar la información a través de este medio.";
      setMsgAlert(msg);
      setVisibleLinkSolicitud(true);
      setVisibleTabRemocion(false);
      setOpenAlert(true);
    } else if (newValue && data.data._remocion.length > 0) {
      // 1. Validamos si alguna feature tiene una amenaza restringida
      const tieneAmenazaCritica = data.data._remocion.some(feature => {
        const amenaza = feature.attributes?.Amenaza;
        return amenaza === "Alta" || amenaza === "Muy Alta" || amenaza === "Licuefacción";
      });

      if (tieneAmenazaCritica) {
        // 2. Si tiene amenaza crítica, mostramos el nuevo mensaje y bloqueamos/apagamos el switch
        setColorAlert(colorGreen[50]); // Ajusta el color si es necesario
        setTitleAlert("Atención");

        let msgRestriccion =
          "El predio en consulta se ubica dentro de áreas clasificadas como suelo en amenazas " +
          "y riesgos por remoción en masa, el cual posee restricción para su desarrollo, por lo " +
          "que no se puede expedir la información correspondiente al certificado solicitado, para " +
          "mayor detalle realice su consulta en el siguiente enlace...";

        setMsgAlert(msgRestriccion);
        setVisibleLinkSolicitud(true);
        setVisibleTabRemocion(false); // Apaga el switch/tab
        setOpenAlert(true);
      } else {
        // 3. Si tiene datos (> 0) pero NINGUNA amenaza es crítica, se procede normalmente
        setVisibleLinkSolicitud(false);
        setVisibleTabRemocion(newValue);
        setNumeroCertificados(newValue);
      }
    } else {
      // 4. Caso cuando newValue sea false (por ejemplo, si el usuario apaga el switch manualmente)
      setVisibleLinkSolicitud(false);
      setVisibleTabRemocion(false);
      setNumeroCertificados(false);
    }
  };

  const handleTabSueloProt = (event, newValue) => {
    if (
      blockByCertificado({
        certificado: "SueloDeProteccion",
        callback: () => { },
      })
    ) {
      return;
    }

    if (newValue && data.data._proteccion.length == 0) {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");

      let msg =
        "No se puede generar el certificado de Suelos de Protección, la información solicitada no se encuentra " +
        "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
        "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
        "complementar la información a través de este medio.";
      setMsgAlert(msg);
      setVisibleLinkSolicitud(true);
      setVisibleTabSueloProt(false);
      setOpenAlert(true);
    } else {
      setVisibleLinkSolicitud(false);
      setVisibleTabSueloProt(newValue);
      setNumeroCertificados(newValue);
    }
  };

  const handleTabRiesgoRemocion = (event, newValue) => {
    if (
      blockByCertificado({ certificado: "RiesgoRemocion", callback: () => { } })
    ) {
      return;
    }

    if (newValue && data.data._riesgoRemocion.length == 0) {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");

      let msg =
        "No se puede generar el certificado de Riego de Remocion en Masa, la información solicitada no se encuentra " +
        "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
        "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
        "complementar la información a través de este medio.";
      setMsgAlert(msg);
      setVisibleLinkSolicitud(true);
      setVisibleTabRiesgoRe(false);
      setOpenAlert(true);
    } else {
      setVisibleLinkSolicitud(false);
      setVisibleTabRiesgoRe(newValue);
      setNumeroCertificados(newValue);
    }
  };

  const handleTabEspacioPublico = (event, newValue) => {
    if (
      blockByCertificado({ certificado: "EspacioPublico", callback: () => { } })
    ) {
      return;
    }

    if (
      newValue &&
      data.data._espacioPublicoPropuesto.length == 0 &&
      data.data._espacioPublicoEfectivo.length == 0
    ) {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");

      let msg =
        "No se puede generar el certificado de Espacio Público, la información solicitada no se encuentra " +
        "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
        "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
        "complementar la información a través de este medio.";
      setMsgAlert(msg);
      setVisibleLinkSolicitud(true);
      setVisibleTabEspacioPub(false);
      setOpenAlert(true);
    } else {
      setVisibleLinkSolicitud(false);
      setVisibleTabEspacioPub(newValue);
      setNumeroCertificados(newValue);
    }
  };

  const handleTabClasificacionSuelos = (event, newValue) => {
    if (
      blockByCertificado({ certificado: "Clasificacion", callback: () => { } })
    ) {
      return;
    }

    if (
      newValue &&
      data.data._clasificacion.length == 0 &&
      data.data._clasificacion.length == 0
    ) {
      setColorAlert(colorGreen[50]);
      setTitleAlert("Lo sentimos...");

      let msg =
        "No se puede generar el certificado de Clasificación de Suelos, la información solicitada no se encuentra " +
        "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
        "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
        "complementar la información a través de este medio.";
      setMsgAlert(msg);
      setVisibleLinkSolicitud(true);
      setVisibleTabClasificacion(false);
      setOpenAlert(true);
    } else {
      setVisibleLinkSolicitud(false);
      setVisibleTabClasificacion(newValue);
      setNumeroCertificados(newValue);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const totalSteps = () => {
    return steps.length;
  };

  const completedSteps = () => {
    return Object.keys(completed).length;
  };

  const isLastStep = () => {
    return activeStep === totalSteps() - 1;
  };

  const allStepsCompleted = () => {
    return completedSteps() === totalSteps();
  };

  const handleNext = () => {
    const newActiveStep =
      isLastStep() && !allStepsCompleted()
        ? // It's the last step, but not all steps have been completed,
        // find the first step that has been completed
        steps.findIndex((step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep);
  };

  const handleComplete = () => {
    const newCompleted = completed;
    newCompleted[activeStep] = true;
    setCompleted(newCompleted);
    handleNext();
  };

  const ActividadesItem = () => {
    //const { datos, handleOpenAlertError, handleSetFormulario } = props;
    const columns = [
      {
        id: "check",
        label: "",
        minWidth: 50,
        align: "center",
      },
      {
        id: "actividad",
        label: "Descripción Actividad",
        minWidth: 170,
        align: "left",
      },
      {
        id: "estado",
        label: "Estado",
        minWidth: 50,
        align: "center",
      },
    ];

    return (
      <Box sx={{ width: "100%" }}>
        <Paper sx={{ width: "100%", mb: 2 }}>
          <TableContainer sx={{ maxHeight: 440 }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  {columns.map((column) => (
                    <StyledTableCell
                      key={column.id}
                      align={column.align}
                      style={{ minWidth: column.minWidth }}
                    >
                      <strong>{column.label}</strong>
                    </StyledTableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {listaActividades
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row, index) => {
                    const labelId = `enhanced-table-checkbox-${index}`;
                    return (
                      <TableRow
                        hover
                        // onClick={(event) => handleClick(event, row.NOM_ACT_ECONOMICA)}
                        tabIndex={-1}
                        key={row.NOM_ACT_ECONOMICA + "-" + index}
                        sx={{ cursor: "pointer" }}
                      >
                        <TableCell padding="checkbox">
                          {/* <Checkbox
                                            color="primary"
                                            checked={isItemSelected}
                                            inputProps={{
                                              'aria-labelledby': labelId,
                                            }}
                                          />  */}

                          <Radio
                            color="primary"
                            name="rb-Actividades"
                            value={row.ID_ACT_ECO}
                            checked={radioSelectedValue === row.ID_ACT_ECO}
                            // onChange={handleChangeRadioSelectedValue}
                            onClick={(event) =>
                              handleChangeRadioSelectedValue(event, row)
                            }
                            inputProps={{ "aria-labelledby": labelId }}
                          />
                        </TableCell>
                        <TableCell
                          component="th"
                          id={row.NOM_ACT_ECONOMICA}
                          scope="row"
                          padding="none"
                          sx={{ fontSize: "13px" }}
                        >
                          {row.NOM_ACT_ECONOMICA}
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            sx={{
                              px: "4px",
                              backgroundColor: row.COLOR,
                              color: "#fff",
                            }}
                            size="small"
                            label={row.ESTADO}
                          ></Chip>
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 20, 50, 100]}
            component="div"
            count={listaActividades.length}
            rowsPerPage={rowsPerPage}
            labelRowsPerPage="Registros por página:"
            labelDisplayedRows={({ from, to, count }) =>
              `${from} a ${to} de ${count} registros`
            }
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Paper>
      </Box>
    );
  };

  function mergeById(arr) {
    const result = {};

    arr.forEach((item) => {
      const id = item.ID_ACT_ECO;

      if (!result[id]) {
        result[id] = { ...item };
        // Inicializamos los campos como arrays
        result[id].NOM_ACT_ECONOMICA = [item.NOM_ACT_ECONOMICA];
        result[id].TIPO = [item.TIPO];
        result[id].PROHIBIDO = [item.PROHIBIDO];
        result[id].POLIGONO = [item.POLIGONO];
      } else {
        if (!result[id].NOM_ACT_ECONOMICA.includes(item.NOM_ACT_ECONOMICA)) {
          result[id].NOM_ACT_ECONOMICA.push(item.NOM_ACT_ECONOMICA);
        }
        if (!result[id].TIPO.includes(item.TIPO)) {
          result[id].TIPO.push(item.TIPO);
        }
        if (!result[id].PROHIBIDO.includes(item.PROHIBIDO)) {
          result[id].PROHIBIDO.push(item.PROHIBIDO);
        }
        if (!result[id].POLIGONO.includes(item.POLIGONO)) {
          result[id].POLIGONO.push(item.POLIGONO);
        }
      }
    });

    // Opcional: convertir los arrays a strings
    return Object.values(result).map((item) => ({
      ...item,
      NOM_ACT_ECONOMICA: item.NOM_ACT_ECONOMICA.join(", "),
      TIPO: item.TIPO.join(", "),
      PROHIBIDO: item.PROHIBIDO.join(", "),
      POLIGONO: item.POLIGONO.join(", "),
    }));
  }

  const consultarActividadEconomica = () => {
    setShowAlert(false);
    setListaActividades([]);
    setRadioSelectedValue("");
    setProgress(10);
    setVisibleProgress(true);

    if (valuePalabraClave === "") {
      setColorAlert(colorGrey[50]);
      setTitleAlert("Consultar");
      setMsgAlert("Digite la palabra clave");
      setVisibleLinkSolicitud(false);
      setOpenAlert(true);
      setVisibleProgress(false);
    } else {
      const config = {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Content-Type": "application/json",
        },
      };

      let urlConsultaActividades = "";

      if (data.data._tipoUso == "POT") {
        urlConsultaActividades = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/actividad/[${data.data._poligono.map(
            (p) => `'${p}'`,
          )}]/POT/${valuePalabraClave}`;
        /*   urlConsultaActividades = `${
          import.meta.env.VITE_REACT_APP_API_URL_ALT
        }/consulta/actividad/${
          data.data._poligono[0]
        }/POT/${valuePalabraClave}`; */
        /* }/consulta/actividad/economica/${
          data.data._poligono
        }/${valuePalabraClave}/POT`; */
      } else {
        if (data.data._tipoUso == "PEMP") {
          urlConsultaActividades = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
            }/consulta/actividad/[${data.data._poligono.map(
              (p) => `'${p}'`,
            )}]/PEMP/${valuePalabraClave}`;
        } else {
          if (data.data._tipoUso == "PEP") {
            urlConsultaActividades = `${
              //import.meta.env.VITE_REACT_APP_API_URL
              import.meta.env.VITE_REACT_APP_API_URL_ALT
              }/consulta/actividad/[${data.data._poligono.map(
                (p) => `'${p}'`,
              )}]/PEP/${valuePalabraClave}`;
            /* }/consulta/informacion/pep/${
              data.data._poligono
            }/${valuePalabraClave}/`; */
          }
        }
      }

      axios
        .get(urlConsultaActividades, {}, config)
        .then(({ data: res }) => {
          if (data.data._tipoUso == "POT") res.data = mergeById(res.data);

          if (res.data.length == 0) {
            setColorAlert(colorGreen[50]);
            setTitleAlert("Lo sentimos...");

            /*  let msg =
              "La información solicitada sobre el predio de su interés, no se encuentra " +
              "disponible en este momento. Lo invitamos a hacer la solicitud a través del " +
              "canal oficial de la alcaldía distrital. Estaremos trabajando para disponer y " +
              "complementar la información a través de este medio."; */
            let msg =
              "Para este predio la actividad consultada NO SE ENCUENTRA PERMITIDA.";
            setMsgAlert(msg);
            setVisibleLinkSolicitud(false);
            setOpenAlert(true);
          } else {
            const columnsActividades = [
              { field: "ID_ACT_ECO", headerName: "ID", width: "20%" },
              {
                field: "NOM_ACT_ECONOMICA",
                headerName: "Actividad Económica",
                width: "50%",
              },
              { field: "PROHIBIDO", headerName: "Estado", width: "30%" },
            ];

            let estado = "";
            let color = "";

            if (data.data._tipoUso == "POT") {
              res.data.forEach(function (item) {
                if (item.ID_ACT_ECO === item.PROHIBIDO) {
                  estado = "Permitida";
                  color = "primary.main";
                } else {
                  estado = "Prohibida";
                  color = "error.main";
                }
                /*  estado = "Permitida";
                color = "primary.main"; 
                
                */

                let act = {
                  ID_ACT_ECO: item.ID_ACT_ECO,
                  NOM_ACT_ECONOMICA: item.NOM_ACT_ECONOMICA,
                  ESTADO: estado,
                  COLOR: color,
                  POLIGONO: item.POLIGONO,
                  REG_ACTIVIDAD: null,
                };
                setListaActividades((current) => [...current, act]);
              });
            } else {
              if (data.data._tipoUso == "PEMP") {
                res.data.forEach(function (item) {
                  estado = "Permitida";
                  color = "primary.main";

                  let act = {
                    ID_ACT_ECO: item.p_id,
                    NOM_ACT_ECONOMICA: item.p_actividad_economica,
                    ESTADO: estado,
                    COLOR: color,
                    POLIGONO: item.id_poligono,
                    REG_ACTIVIDAD: item,
                  };
                  setListaActividades((current) => [...current, act]);
                });
              } else {
                if (data.data._tipoUso == "PEP") {
                  res.data.forEach(function (item) {
                    estado = "Permitida";
                    color = "primary.main";

                    let act = {
                      ID_ACT_ECO: item.p_pac_id,
                      NOM_ACT_ECONOMICA: item.p_desc_actividad,
                      ESTADO: estado,
                      COLOR: color,
                      POLIGONO: item.id_poligono,
                      REG_ACTIVIDAD: item,
                    };
                    setListaActividades((current) => [...current, act]);
                  });
                }
              }
            }

            handleComplete();
            //setListaActividades(res)
          }
          setProgress(10);
          setVisibleProgress(false);
        })
        .catch((err) => {
          setProgress(10);
          setVisibleProgress(false);
          console.error(err);
        });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      consultarActividadEconomica();
    }
  };

  const handleChangeTextNombre = (event) => {
    setNombre(event.target.value); //011000000153001600000000008001
  };

  const handleChangeTextNumeroIdentificacion = (event) => {
    setNumeroIdentificacion(event.target.value);
  };

  const handleChangeTextDireccion = (event) => {
    setDireccion(event.target.value);
  };

  const handleChangeTextCorreo = (event) => {
    setCorreo(event.target.value);
  };

  function checkEmailMask(email) {
    if (/.+@.+\.[A-Za-z]+$/.test(email)) {
      return true;
    } else {
      return false;
    }
  }

  const validarNombre = (nombre) => {
    // 1. Validar que no sea null, undefined o una cadena vacía
    if (!nombre || typeof nombre !== 'string') return false;

    const nombreLimpio = nombre.trim();

    // 2. Verificar longitud mínima (ej. más de 3 caracteres)
    if (nombreLimpio.length <= 3) return false;

    // 3. Verificar que solo contenga letras y espacios (acepta tildes y ñ)
    const regexLetras = /^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ\s]+$/;
    return regexLetras.test(nombreLimpio);
  };

  const validarIdentificacion = (id) => {
    const regex = /^[1-9]\d{4,}$/; // No comienza en 0 y tiene al menos 5 dígitos
    return regex.test(id);
  };

  const validarDireccion = (direccion) => {
    const empiezaBien = /^[^0\W][\w\s]*$/; // No comienza en 0 ni en caracteres especiales
    const palabras = direccion.trim().split(/\s+/);
    return empiezaBien.test(direccion) && palabras.length >= 2;
  };

  const verPrevisualizacion = async () => {
    /* if (!captchaSelected) {
      return;
    } */

    const isNombreValido = validarNombre(nombre);
    const isIdentificacionValida = validarIdentificacion(numeroIdentificacion);
    const isDireccionValida = validarDireccion(direccion);

    if (valueNumeroCertificados == 0) {
      abrirmensajeAlerta(
        "Advertencia!",
        "Debe seleccionar un tipo de certificado para su generación.",
        false,
      );
    } else {
      if (visibleTabUsos) {
        if (listaActividades.length == 0) {
          abrirmensajeAlerta(
            "Advertencia!",
            "Consulte las actividades mediante una palabra clave en la sección de Usos de Suelo.",
            false,
          );
          a11yProps(0);
        } else {
          if (radioSelectedValue == "") {
            abrirmensajeAlerta(
              "Advertencia!",
              "Seleccione una actividad del listado.",
              false,
            );
          } else {
            if (
              nombre === "" ||
              numeroIdentificacion === "" ||
              direccion === "" ||
              correo === "" ||
              grupoPoblacion === ""
            ) {
              abrirmensajeAlerta(
                "Advertencia!",
                "Diligencie los datos básicos para la generación del certificado deseado.",
                false,
              );
            } else {
              if (!isNombreValido) {
                abrirmensajeAlerta(
                  "Advertencia!",
                  "Diligencie un nombre válido.",
                  false,
                );
              }
              if (!isIdentificacionValida) {
                abrirmensajeAlerta(
                  "Advertencia!",
                  "Diligencie un numero de identificacion válida.",
                  false,
                );
              }
              if (!isDireccionValida) {
                abrirmensajeAlerta(
                  "Advertencia!",
                  "Diligencie una dirección válida.",
                  false,
                );
              }

              if (checkEmailMask(correo)) {
                generatePDFDocument();
              } else {
                abrirmensajeAlerta(
                  "Advertencia!",
                  "Diligencie una dirección de correo válida.",
                  false,
                );
              }
            }
          }
        }
      } else {
        if (
          visibleTabEdificabilidad ||
          visibleTabAlineamiento ||
          visibleTabEstratificacion ||
          visibleTabNomenclatura ||
          visibleTabInstrumentos ||
          visibleTabInundacion ||
          visibleTabRemocion ||
          visibleTabSueloProt ||
          visibleTabRiesgoRe ||
          visibleTabEspacioPub ||
          visibleTabClasificacion
        ) {
          if (
            nombre === "" ||
            numeroIdentificacion === "" ||
            direccion === "" ||
            correo === "" ||
            grupoPoblacion === ""
          ) {
            abrirmensajeAlerta(
              "Advertencia!",
              "Diligencie los datos básicos para la generación del certificado deseado.",
              false,
            );
          } else {
            if (!isNombreValido) {
              abrirmensajeAlerta(
                "Advertencia!",
                "Diligencie un nombre válido.",
                false,
              );
            }
            if (!isIdentificacionValida) {
              abrirmensajeAlerta(
                "Advertencia!",
                "Diligencie un numero de identificacion válida.",
                false,
              );
            }
            if (!isDireccionValida) {
              abrirmensajeAlerta(
                "Advertencia!",
                "Diligencie una dirección válida.",
                false,
              );
            }

            if (checkEmailMask(correo)) {
              generatePDFDocument();
            } else {
              abrirmensajeAlerta(
                "Advertencia!",
                "Diligencie una dirección de correo válida.",
                false,
              );
            }
          }
        }
      }
    }
  };

  function createDataEscalas(escala, areaMin, areaMax, concepto) {
    return {
      escala: escala,
      areaMin: areaMin,
      areaMax: areaMax,
      concepto: concepto,
    };
  }

  const verConsultas = () => {
    setVisiblePanelPrevisualizacion(false);
    setVisiblePanelConsulta(true);
  };

  const verObservaciones = () => {
    setVisibleInfoPrevisualizacion(false);
    setVisibleInfoObservaciones(true);
  };

  const verInformacionActividades = () => {
    setVisibleInfoObservaciones(false);
    setVisibleInfoPrevisualizacion(true);
  };

  const enviarErrorTecnico = async () => {
    if (
      nombre === "" ||
      numeroIdentificacion === "" ||
      correo === "" ||
      grupoPoblacion === ""
    ) {
      abrirmensajeAlerta(
        "Advertencia!",
        "Diligencie los datos básicos para enviar el reporte del error técnico.",
        false,
      );
    } else if (valueErrorTecnico == "") {
      setErrorTecnicoOpen(true);
    } else {
      if (!checkEmailMask(correo)) {
        abrirmensajeAlerta(
          "Advertencia!",
          "Diligencie una dirección de correo válida.",
          false,
        );
        return;
      }

      let tipoCert = "0";

      const tipoCertMap = {
        "USO DE SUELO": 1,
        EDIFICABILIDAD: 2,
        ALINEAMIENTO: 3,
        NOMENCLATURA: 4,
        ESTRATIFICACION: 5,
        "INSTRUMENTOS DE PLANIFICACION": 6,
        INUNDACION: 8,
        REMOCION: 9,
        PROTECCION: 10,
        "RIESGO REMOCION": 11,
      };

      const getTipoCertId = (nombreTipoCert) => {
        return tipoCertMap[nombreTipoCert] || null; // Retorna null si no se encuentra
      };

      tipoCert = getTipoCertId(valueFormulario);

      /*   if (valueFormulario == "EDIFICABILIDAD") {
          tipoCert = "2";
        } else {
          if (valueFormulario == "ALINEAMIENTO") {
            tipoCert = "3";
          } else {
            if (valueFormulario == "ESTRATIFICACIÓN") {
              tipoCert = "4";
            } else {
              if (valueFormulario == "NOMENCLATURA") {
                tipoCert = "5";
              } else {
                if (valueFormulario == "INSTRUMENTOS DE PLANIFICACIÓN") {
                  tipoCert = "6";
                }
              }
            }
          }
        } */
      /* 
      let data_reporte = JSON.stringify({
        P_estado: "1",
        p_correo_e: correo,
        p_identificacion: numeroIdentificacion,
        p_nombre: nombre,
        p_observacion: valueErrorTecnico,
        p_referencia: `${data.data._referencia}`,
        p_tipo_cert: tipoCert,
      }); */
      let data_reporte = {
        logNombreP: nombre,
        logObservacion: valueErrorTecnico,
        logFkTipoCert: tipoCert,
        logIdentificacion: numeroIdentificacion,
        logEstado: 1,
        logDireccion: data.data._direccion,
        logCorreoE: correo,
        logReferencia: `${data.data._referencia}`,
        correoR: "panoramaurbano@barranquilla.gov.co",
      };

      const urlService = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
        }/consulta/reportar/log`;

      setProgress(4);
      setVisibleProgress(true);

      let config = {
        method: "post",
        maxBodyLength: Infinity,
        url: urlService,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Content-Type": "application/json",
        },
        data: data_reporte,
      };

      try {
        handleCloseAlertError();

        const response = await axios.request(config);
        //const response = await axios.post(urlService, data_reporte)
        //handleCloseAlertError();
        setProgress(100);
        setVisibleInfoObservaciones(false);
        setVisibleProgress(false);

        if (response.status == 201) {
          setValueErrorTecnico("");

          setVisibleInfoPrevisualizacion(true);

          abrirmensajeAlerta(
            "✅ Transacción exitosa.",
            <>
              <span>
                Su solicitud ha sido enviada con éxito. Se revisará el caso con
                el área encargada y pronto nos comunicaremos con usted al correo{" "}
                {correo}
              </span>
              <p>
                Consulte la plataforma nuevamente en 15 días habiles luego de
                revisado el error, en caso de tener ajustes, podrá visualizarlos
                directamente aquí en la página.
              </p>
            </>,
            false,
          );
        }
      } catch (error) {
        console.error(error);
        setProgress(100);
        setVisibleProgress(false);
      }
    }
  };

  function abrirmensajeAlerta(titulo, mensaje, mostrarLink) {
    setTitleAlert(titulo);

    setMsgAlert(mensaje);
    setVisibleLinkSolicitud(mostrarLink);
    setOpenAlert(true);
  }

  const handleRecaptchaChange = (value) => {
    setCaptcha(!!value);
  };

  const entidades = [
    { id: 1, name: "ALCALDIA" },
    { id: 2, name: "VUI" },
  ];

  const getEntidadByName = (name) => {
    const entidad = entidades.find((val) => val.name == name);
    return entidad;
  };



  const generatePDFDocument = async () => {
    let generaCertificado = false;
    /*  const href = window.location.href.substring(
      0,
      window.location.href.length - 4
    ); */

    const isNombreValido = validarNombre(nombre);
    const isIdentificacionValida = validarIdentificacion(numeroIdentificacion);
    const isDireccionValida = validarDireccion(direccion);

    const href = window.location.href;

    const href_validar = `${href}/Validar/Documento`;

    if (visibleTabUsos) {
      if (listaActividades.length == 0) {
        generaCertificado = false;
        abrirmensajeAlerta(
          "Advertencia!",
          "Consulte las actividades mediante una palabra clave en la sección de Usos de Suelo.",
          false,
        );
        a11yProps(0);
      } else {
        if (radioSelectedValue == "") {
          generaCertificado = false;
          abrirmensajeAlerta(
            "Advertencia!",
            "Seleccione una actividad del listado.",
            false,
          );
        } else {
          if (
            nombre === "" ||
            numeroIdentificacion === "" ||
            direccion === "" ||
            correo === "" ||
            grupoPoblacion === ""
          ) {
            generaCertificado = false;

            abrirmensajeAlerta(
              "Advertencia!",
              "Diligencie los datos básicos para la generación del certificado deseado.",
              false,
            );
          } else {
            if (!isNombreValido) {
              abrirmensajeAlerta(
                "Advertencia!",
                "Diligencie un nombre válido.",
                false,
              );
              return;
            }
            if (!isIdentificacionValida) {
              abrirmensajeAlerta(
                "Advertencia!",
                "Diligencie un numero de identificacion válida.",
                false,
              );
              return;
            }
            if (!isDireccionValida) {
              abrirmensajeAlerta(
                "Advertencia!",
                "Diligencie una dirección válida.",
                false,
              );
              return;
            }

            if (checkEmailMask(correo)) {
              generaCertificado = true;
            } else {
              abrirmensajeAlerta(
                "Advertencia!",
                "Diligencie una dirección de correo válida.",
                false,
              );
            }
          }
        }
      }
    } else {
      if (
        visibleTabEdificabilidad ||
        visibleTabAlineamiento ||
        visibleTabEstratificacion ||
        visibleTabNomenclatura ||
        visibleTabInstrumentos ||
        visibleTabInundacion ||
        visibleTabRemocion ||
        visibleTabSueloProt ||
        visibleTabRiesgoRe ||
        visibleTabEspacioPub ||
        visibleTabClasificacion
      ) {
        if (
          nombre === "" ||
          numeroIdentificacion === "" ||
          direccion === "" ||
          correo === "" ||
          grupoPoblacion === ""
        ) {
          generaCertificado = false;

          abrirmensajeAlerta(
            "Advertencia!",
            "Diligencie los datos básicos para la generación del certificado deseado.",
            false,
          );
        } else {
          if (!isNombreValido) {
            abrirmensajeAlerta(
              "Advertencia!",
              "Diligencie un nombre válido.",
              false,
            );
            return;
          }
          if (!isIdentificacionValida) {
            abrirmensajeAlerta(
              "Advertencia!",
              "Diligencie un numero de identificacion válida.",
              false,
            );
            return;
          }
          if (!isDireccionValida) {
            abrirmensajeAlerta(
              "Advertencia!",
              "Diligencie una dirección válida.",
              false,
            );
            return;
          }
          if (checkEmailMask(correo)) {
            generaCertificado = true;
          } else {
            abrirmensajeAlerta(
              "Advertencia!",
              "Diligencie una dirección de correo válida.",
              false,
            );
          }
        }
      }
    }

    if (generaCertificado) {
      setProgress(20);
      setVisibleProgress(true);

      let nombre_certificado = "";
      let qrCode = await generateQRCode(href_validar);

      if (visibleTabUsos) {
        let data_certificado = {
          /*     p_archivo: "",
          p_barrio: `${data.data._barrio}`,
          p_correo: `${correo}`,
          p_direccion: `${direccion}`,
          p_distrital: `${listaEscalas[2].concepto}`,
          p_distritalMA: `${listaEscalas[2].areaMax}`,
          p_distritalMI: `${listaEscalas[2].areaMin}`,
          p_fecha: "",
          p_grupo: `${grupo}`,
          p_id_act_eco: "",
          p_identificacion: `${numeroIdentificacion}`,
          p_local: `${listaEscalas[0].concepto}`,
          p_localMA: `${listaEscalas[0].areaMax}`,
          p_localMI: `${listaEscalas[0].areaMin}`,
          p_metropolitana: `${listaEscalas[3].concepto}`,
          p_metropolitanaMA: `${listaEscalas[3].areaMax}`,
          p_metropolitanaMI: `${listaEscalas[3].areaMin}`,
          p_nom_act_economica: "",
          p_nom_actividad: `${data.data._actividad}`,
          p_nombre: `${nombre}`,
          p_nombreL: "",
          p_nomenclatura: `${data.data._direccion}`,
          p_pieza: `${data.data._piezaUrbana}`,
          p_poligonoP: `${data.data._poligono}`,
          p_refcatastral: `${data.data._referencia}`,
          p_subgrupo: `${subgrupo}`,
          p_tpidentificacion: "CC",
          p_zona: `${listaEscalas[1].concepto}`,
          p_zonaMA: `${listaEscalas[1].areaMax}`,
          p_zonaMI: `${listaEscalas[1].areaMin}`,
          p_descripcionActividad: `${descripcionActividad}`, */
          usuarioCreador: `${user?.usuario || "Público"}`,
          grupoPoblacional: `${grupoPoblacion}`,
          subgrupo: `${dataPdf._subgrupo}`,
          idActEco: idActividadSelected,
          direccion: `${direccion}`,
          nombre: `${nombre}`,
          nombrel: `${data.data._tipoUso}`,
          tpidentificacion: "CC",
          identificacion: `${numeroIdentificacion}`,
          nomBarrio: `${data.data._barrio}`,
          pieza: `${data.data._piezaUrbana}`,
          refCatastral: `${data.data._referencia}`,
          poligono: `${data.data._poligono}`,
          nomActividad: `${dataPdf._actividad}`,
          grupo: `${grupo}`,
          concepto:
            data.data._tipoUso == "PEMP" ? data.data.PEMP_data.p_concepto : "",
          //nomenclatura: `${data.data._direccion}`,
          nomenclatura: formatearDireccion(`${data.data._direccion}`),
          nivelTratamiento: data.data._nivelTratamiento,
          nomActEconomica: `${dataPdf._descripcionActividad}`,
          local: `${data.data._tipoUso == "PEP"
            ? data.data.subgrupo
            : listaEscalas[0]
              ? listaEscalas[0].concepto
              : ""
            }`,
          zona: `${data.data._tipoUso == "PEP"
            ? ""
            : listaEscalas[1]
              ? listaEscalas[1].concepto
              : ""
            }`,
          distrital: `${data.data._tipoUso == "PEP"
            ? ""
            : listaEscalas[2]
              ? listaEscalas[2].concepto
              : ""
            }`,
          metropolitana: `${data.data._tipoUso == "PEP"
            ? ""
            : listaEscalas[3]
              ? listaEscalas[3].concepto
              : ""
            }`,
          localmi: `${data.data._tipoUso == "PEP"
            ? ""
            : listaEscalas[0]
              ? listaEscalas[0].areaMin || "-"
              : ""
            }`,
          localma: `${data.data._tipoUso == "PEP"
            ? ""
            : listaEscalas[0]
              ? listaEscalas[0].areaMax || "-"
              : ""
            }`,
          zonama: `${data.data._tipoUso == "PEP"
            ? ""
            : listaEscalas[1]
              ? listaEscalas[1].areaMax || "-"
              : ""
            }`,
          zonami: `${data.data._tipoUso == "PEP"
            ? ""
            : listaEscalas[1]
              ? listaEscalas[1].areaMin || "-"
              : ""
            }`,
          distritalma: `${data.data._tipoUso == "PEP"
            ? ""
            : listaEscalas[2]
              ? listaEscalas[2].areaMax || "-"
              : ""
            }`,
          distritalmi: `${data.data._tipoUso == "PEP"
            ? ""
            : listaEscalas[2]
              ? listaEscalas[2].areaMin || "-"
              : ""
            }`,
          metropolitanama: `${data.data._tipoUso == "PEP"
            ? ""
            : listaEscalas[3]
              ? listaEscalas[3].areaMax || "-"
              : ""
            }`,
          metropolitanami: `${data.data._tipoUso == "PEP"
            ? ""
            : listaEscalas[3]
              ? listaEscalas[3].areaMin || "-"
              : ""
            }`,
          correo: `${correo}`,
          entidad: hasEntidad ? 2 : 1,
          idUnicoEnt: cedula ?? "",
        };

        let config = {
          method: "post",
          maxBodyLength: Infinity,
          url: `${import.meta.env.VITE_REACT_APP_API_URL_ALT
            // }/insertar/certificado/`,
            }${hasEntidad
              ? "/v2/certificados/crear/usos"
              : "/v1/certificados/crear/usos"
            }`,
          headers: {
            //  "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json",
          },
          data: data_certificado,
        };

        try {
          const response = await axios.request(config);

          let consecutivo = response.data.consecutivo;
          dataPdf._consecutivo = consecutivo;
          dataPdf.poligonoUsos = poligonoUsos;
          dataPdf.poligonoActividadSel = poligonoActividadSel;
          const fechaISO = response.data.fecha_creacion;

          dataPdf._fecha_creacion = formatHour(fechaISO);

          dataPdf._qr_base64 = qrCode;

          if (dataPdf._predio.data._tipoUso == "POT") {
            const blobPdf = await pdf(InvoiceUsosPDF(dataPdf));
            blobPdf.updateContainer(InvoiceUsosPDF(dataPdf));
            const result = await blobPdf.toBlob();

            saveAs(result, `Certificado de Usos ${data.data._referencia}.pdf`);

            setProgress(100);
            setVisibleProgress(false);
          } else {
            if (dataPdf._predio.data._tipoUso == "PEMP") {
              const blobPdf = await pdf(InvoicePempPDF(dataPdf));
              blobPdf.updateContainer(InvoicePempPDF(dataPdf));
              const result = await blobPdf.toBlob();

              saveAs(
                result,
                `Certificado de Usos PEMP ${data.data._referencia}.pdf`,
              );

              setProgress(100);
              setVisibleProgress(false);
            } else {
              if (dataPdf._predio.data._tipoUso == "PEP") {
                const blobPdf = await pdf(InvoicePepPDF(dataPdf));
                blobPdf.updateContainer(InvoicePepPDF(dataPdf));
                const result = await blobPdf.toBlob();

                saveAs(
                  result,
                  `Certificado de Usos PEP ${data.data._referencia}.pdf`,
                );

                setProgress(100);
                setVisibleProgress(false);
              }
            }
          }
        } catch (error) {
          abrirmensajeAlerta(
            "Error",
            "Lo sentimos, ha ocurrido un error. Comuniquese con el administrador e intente más tarde.",
            false,
          );
        }

        setVisibleProgress(false);
      }

      if (visibleTabEdificabilidad) {
        nombre_certificado = "Certificado de Edificabilidad";

        /*  let data_certificado_fake = JSON.stringify({
          p_archivo: "",
          p_correo: `${correo}`,
          p_barrio: `${data.data._barrio}`,
          //p_direcc: `${data.data._direccion}`,
          p_direccion: `${direccion}`,
          p_id_tratamiento: `${data.data._edificabilidad[0].attributes.fid_tratam}`,
          //p_identificacion: `${data.data._numeroIdentificacion}`,
          p_identificacion: `${numeroIdentificacion}`,
          p_nomenclatura: `${data.data._direccion}`,
          //p_nombre: `${data.data._nombre}`,
          p_nombre: `${nombre}`,
          p_nombre_tratamiento: `${data.data._edificabilidad[0].attributes.tratamiento_urbanistico}`,
          p_pieza: `${data.data._piezaUrbana}`,
          p_poligono: `${data.data._poligono}`,
          p_ref: `${data.data._referencia}`,
          p_tipo_tratamiento: `${data.data._tipoTratamiento}`,
          p_tpidentificacion: "CC",
          p_infoalrura: JSON.stringify({
            data: [
              {
                listaEdificabilidadBasica: listaEdificabilidadBasica /* [
                  {
                    EDI_BAS_RANGO: `${listaEdificabilidadBasica[0].EDI_BAS_RANGO}`,
                    EDI_BAS_DENSIDAD: `${listaEdificabilidadBasica[0].EDI_BAS_DENSIDAD}`,
                    EDI_BAS_ALTURA: `${listaEdificabilidadBasica[0].EDI_BAS_ALTURA}`,
                  },
                  {
                    EDI_BAS_RANGO: `${listaEdificabilidadBasica[1].EDI_BAS_RANGO}`,
                    EDI_BAS_DENSIDAD: `${listaEdificabilidadBasica[1].EDI_BAS_DENSIDAD}`,
                    EDI_BAS_ALTURA: `${listaEdificabilidadBasica[1].EDI_BAS_ALTURA}`,
                  },
                  {
                    EDI_BAS_RANGO: `${listaEdificabilidadBasica[2].EDI_BAS_RANGO}`,
                    EDI_BAS_DENSIDAD: `${listaEdificabilidadBasica[2].EDI_BAS_DENSIDAD}`,
                    EDI_BAS_ALTURA: `${listaEdificabilidadBasica[2].EDI_BAS_ALTURA}`,
                  },
                ] ,
              },
              {
                listaEdificabilidadMaxima: listaEdificabilidadMaxima /* [
                  {
                    EDI_MAX_RANGO: `${listaEdificabilidadMaxima[0].EDI_MAX_RANGO}`,
                    EDI_MAX_DENSIDAD: `${listaEdificabilidadMaxima[0].EDI_MAX_DENSIDAD}`,
                    EDI_MAX_ALTURA: `${listaEdificabilidadMaxima[0].EDI_MAX_ALTURA}`,
                  },
                  {
                    EDI_MAX_RANGO: `${listaEdificabilidadMaxima[1].EDI_MAX_RANGO}`,
                    EDI_MAX_DENSIDAD: `${listaEdificabilidadMaxima[1].EDI_MAX_DENSIDAD}`,
                    EDI_MAX_ALTURA: `${listaEdificabilidadMaxima[1].EDI_MAX_ALTURA}`,
                  },
                  {
                    EDI_MAX_RANGO: `${listaEdificabilidadMaxima[2].EDI_MAX_RANGO}`,
                    EDI_MAX_DENSIDAD: `${listaEdificabilidadMaxima[2].EDI_MAX_DENSIDAD}`,
                    EDI_MAX_ALTURA: `${listaEdificabilidadMaxima[2].EDI_MAX_ALTURA}`,
                  },
                ] ,
              },
            ],
          }),
        }); */

        const tipo = data.data._tipoUso;
        let data_certificado = {};

        if (tipo == "PEMP") {
          data_certificado = {
            usuarioCreador: `${user?.usuario || "Público"}`,
            grupoPoblacional: `${grupoPoblacion}`,
            refCatastral: `${data.data._referencia}`,
            direccion: `${direccion}`,
            nomBarrio: `${data.data._barrio}`,
            nomPieza: `${data.data._piezaUrbana}`,
            poligono: `${data.data._poligono}`,
            //tratamiento: `${data.data._edificabilidad[0].attributes.tratamiento_urbanistico}`,
            tratamiento: `${data.data._nivelTratamiento}`,
            nivel: `${data.data._tipoTratamiento}`,
            //nomenclatura: `${data.data._direccion}`,
            nomenclatura: formatearDireccion(`${data.data._direccion}`),
            nombre: `${nombre}`,
            tpidentificacion: "CC",
            identificacion: `${numeroIdentificacion}`,
            idTratamiento: `${data.data._tratamiento[0].attributes[
              `${constans.Edificabilidad_idTratamiento}`
            ]
              }`,
            curaduria: "NO",
            correo: `${correo}`,
            infoaltura: JSON.stringify(edificabilidadPEMP),
          };
        } else {
          data_certificado = {
            usuarioCreador: `${user?.usuario || "Público"}`,
            grupoPoblacional: `${grupoPoblacion}`,
            refCatastral: `${data.data._referencia}`,
            direccion: `${direccion}`,
            nomBarrio: `${data.data._barrio}`,
            nomPieza: `${data.data._piezaUrbana}`,
            poligono: `${data.data._poligono}`,
            //tratamiento: `${data.data._edificabilidad[0].attributes.tratamiento_urbanistico}`,
            tratamiento: `${data.data._nivelTratamiento}`,
            nivel: `${data.data._tipoTratamiento}`,
            //nomenclatura: `${data.data._direccion}`,
            nomenclatura: formatearDireccion(`${data.data._direccion}`),
            nombre: `${nombre}`,
            tpidentificacion: "CC",
            identificacion: `${numeroIdentificacion}`,
            idTratamiento: `${data.data._tratamiento[0].attributes[
              `${constans.Edificabilidad_idTratamiento}`
            ]
              }`,
            curaduria: "NO",
            correo: `${correo}`,
            infoaltura: JSON.stringify({
              data: {
                listaEdificabilidadBasica: listaEdificabilidadBasica,
                listaEdificabilidadMaxima: listaEdificabilidadMaxima,
              },
            }),
          };
        }

        let config = {
          method: "post",
          maxBodyLength: Infinity,
          url: `${import.meta.env.VITE_REACT_APP_API_URL_ALT
            //}/insertar/certificado/edificabilidad`,
            }/v1/certificados/crear/edificabilidad`,
          headers: {
            //  "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json",
          },
          data: data_certificado,
        };

        try {
          const response = await axios.request(config);

          let consecutivo = response.data.consecutivo;
          dataPdf._consecutivo_edificabilidad = consecutivo;
          dataPdf.edificabilidadPEMP = edificabilidadPEMP;
          const fechaISO = response.data.fecha_creacion;

          dataPdf._fecha_creacion = formatHour(fechaISO);

          /*   let data_qr = JSON.stringify({
              referencia: `${data.data._referencia}`,
              url: `${href_validar}`, //${import.meta.env.VITE_REACT_APP_API_URL}/consulta/certificado/edificabilidad/${consecutivo}
              numero_resolucion: nombre_certificado,
              numero_certificado: consecutivo,
            });

            let config_qr = {
              method: "post",
              maxBodyLength: Infinity,
              url: `${
                import.meta.env.VITE_REACT_APP_API_URL_QR
              }/mit_predio/generar-qr`,
              headers: {
                "Content-Type": "application/json",
              },
              data: data_qr,
            };

            try {
              response_qr = await axios.request(config_qr);
            } catch (error) {
              
            }

            if (response_qr) {
              dataPdf._qr_base64_edificabilidad = response_qr.data;
              
            } else {
              dataPdf._qr_base64_edificabilidad = constans.IMG_DEFAULT;
          } */

          dataPdf._qr_base64_edificabilidad = qrCode;

          let result;

          if (tipo == "PEMP") {
            const blobPdf = await pdf(InvoiceEdificabilidadPempPDF(dataPdf));
            blobPdf.updateContainer(InvoiceEdificabilidadPempPDF(dataPdf));
            result = await blobPdf.toBlob();
            nombre_certificado = "Certificado de Edificabilidad PEMP";
          } else {
            const blobPdf = await pdf(InvoiceEdificabilidadPDF(dataPdf));
            blobPdf.updateContainer(InvoiceEdificabilidadPDF(dataPdf));
            result = await blobPdf.toBlob();
          }

          /* await blobToBase64Async(result, consecutivo, "edificabilidad").then(
              (res) => console
            ); */

          saveAs(result, `${nombre_certificado} ${data.data._referencia}.pdf`);

          setProgress(100);
          setVisibleProgress(false);
        } catch (error) {
          abrirmensajeAlerta(
            "Error",
            "Lo sentimos, ha ocurrido un error. Comuniquese con el administrador e intente más tarde.",
            false,
          );
          console.error(error);
        }

        setVisibleProgress(false);
      }

      if (visibleTabAlineamiento) {
        nombre_certificado = "Certificado de Alineamiento";

        let data_certificado = /* JSON.stringify( */ {
          /* p_afectacion: "",
          p_archivo: "",
          p_correo: `${dataPdf._correo}`,
          p_curaduria: "", //`${data.data._actividad}`,
          p_direccion: `${dataPdf._direccion}`,
          p_ev_lb: "",
          p_identificacion: `${dataPdf._numeroIdentificacion}`,
          p_jerarquia: "Local",
          p_lado_manzana_pr: ``,
          p_lado_manzana_pr2: "",
          p_lado_manzana_pr3: "",
          p_lado_manzana_pr4: "",
          p_lado_manzana_pr5: "",
          p_lado_manzana_pr6: "",
          p_lb_lc: `${data.data._alineamiento[0].attributes.lb_lc_prd}`,
          p_lb_lc2: "",
          p_lb_lc3: "",
          p_lb_lc4: "",
          p_lb_lc5: "",
          p_lb_lc6: "",
          p_lb_lcf: "",
          p_lb_lp: "",
          p_manzana_co: "",
          p_nom_barrio: `${data.data._barrio}`,
          p_nom_perfil: `${data.data._alineamiento[0].attributes.perf_lmzpr}`,
          p_nom_perfil2: "",
          p_nom_perfil3: "",
          p_nom_perfil4: "",
          p_nom_perfil5: "",
          p_nom_perfil6: "",
          p_nom_pieza: `${data.data._piezaUrbana}`,
          p_nom_via: `${data.data._alineamiento[0].attributes.via_ldmzpr}`,
          p_nom_via2: "",
          p_nom_via3: "",
          p_nom_via4: "",
          p_nom_via5: "",
          p_nom_via6: "",
          p_nombre: `${dataPdf._nombre}`,
          p_nomenclatura: `${data.data._direccion}`,
          p_poligono: `${data.data._poligono}`,
          p_radicado: "",
          p_ref_catastral: `${data.data._referencia}`,
          p_si_no: "no",
          p_tpidentificacion: "",
          p_tratamiento: `${data.data._nivelTratamiento}`, */
          usuarioCreador: `${user?.usuario || "Público"}`,
          grupoPoblacional: `${grupoPoblacion}`,
          //nomenclatura: `${data.data._direccion}`,
          nomenclatura: formatearDireccion(`${data.data._direccion}`),
          refCatastral: `${data.data._referencia}`,
          nomBarrio: `${data.data._barrio}`,
          nomPieza: `${data.data._piezaUrbana}`,
          /*  nomPerfil: `${
            data.data._alineamiento[0].attributes[
              `${constans.Alineamiento_nomPerfil}`
            ]
          }`,
          nomVia: `${
            data.data._alineamiento[0].attributes[
              `${constans.Alineamiento_nomVia}`
            ]
          }`, */
          codigoAnt: `${data.data._alineamiento[0].attributes[
            `${constans.Alineamiento_codigoAnt}`
          ]
            }`,
          jerarquia: `${data.data._alineamiento[0].attributes[
            `${constans.Alineamiento_Jerarquia}`
          ]
            }`,
          evLb: ``,
          lbLp: ``,
          curaduria: `${data.data._actividad}`,
          /*  lbLc: `${
            data.data._alineamiento[0].attributes[
              `${constans.Alineamiento_lbLc}`
            ]
          }`, */
          manzanaCo: `${data.data._alineamiento[0].attributes.manzana_co}`,
          direccion: `${direccion}`,
          nombre: `${nombre}`,
          tpidentificacion: `CC`,
          identificacion: `${dataPdf._numeroIdentificacion}`,
          tratamiento: `${data.data._nivelTratamiento}`,
          poligono: `${data.data._poligono}`,
          correo: `${correo}`,
          nomPerfil: alineamientoData[0] ? alineamientoData[0][1] : "",
          nomPerfil2: alineamientoData[1] ? alineamientoData[1][1] : "",
          nomPerfil3: alineamientoData[2] ? alineamientoData[2][1] : "",
          nomPerfil4: alineamientoData[3] ? alineamientoData[3][1] : "",
          nomVia: alineamientoData[0] ? alineamientoData[0][0] : "",
          nomVia2: alineamientoData[1] ? alineamientoData[1][0] : "",
          nomVia3: alineamientoData[2] ? alineamientoData[2][0] : "",
          nomVia4: alineamientoData[3] ? alineamientoData[3][0] : "",
          lbLc: alineamientoData[0] ? alineamientoData[0][3] : "",
          lbLc2: alineamientoData[1] ? alineamientoData[1][3] : "",
          lbLc3: alineamientoData[2] ? alineamientoData[2][3] : "",
          lbLc4: alineamientoData[3] ? alineamientoData[3][3] : "",
        };

        /* 

["Perf1", "Via1_LMz", "Codigo_Ant", "LbLc_1"]

*/

        let config = {
          method: "post",
          maxBodyLength: Infinity,
          url: `${
            //  import.meta.env.VITE_REACT_APP_API_URL
            import.meta.env.VITE_REACT_APP_API_URL_ALT
            // }/insertar/certificado/alineamiento`,
            }/v1/certificados/crear/alineamiento`,
          headers: {
            //"Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json",
          },
          data: data_certificado,
        };

        try {
          const response = await axios.request(config);

          /*    let consecutivo = response.data.data.consecutivo; */
          let consecutivo = response.data.consecutivo;
          dataPdf._consecutivo_alineamiento = consecutivo;
          dataPdf.p_nomenclatura = `${response.data.nomenclatura}`;
          dataPdf.alineamientoData = alineamientoData;

          const fechaISO = response.data.fecha_creacion;

          dataPdf._fecha_creacion = formatHour(fechaISO);

          /* let data_qr = JSON.stringify({
              referencia: `${data.data._referencia}`,
              url: `${href_validar}`, //`${import.meta.env.VITE_REACT_APP_API_URL}/consulta/certificado/alineamiento/${consecutivo}`
              numero_resolucion: nombre_certificado,
              numero_certificado: consecutivo,
            });

            let config_qr = {
              method: "post",
              maxBodyLength: Infinity,
              url: `${
                import.meta.env.VITE_REACT_APP_API_URL_QR
              }/mit_predio/generar-qr`,
              headers: {
                "Content-Type": "application/json",
              },
              data: data_qr,
            };

            response_qr = await axios.request(config_qr);

            if (response_qr) {
              dataPdf._qr_base64_alineamiento = response_qr.data;
            } else {
              dataPdf._qr_base64_alineamiento = constans.IMG_DEFAULT;
          } */

          dataPdf._qr_base64_alineamiento = qrCode;
          const blobPdf = await pdf(InvoiceAlineamientoPDF(dataPdf));
          blobPdf.updateContainer(InvoiceAlineamientoPDF(dataPdf));
          const result = await blobPdf.toBlob();

          saveAs(result, `${nombre_certificado} ${data.data._referencia}.pdf`);

          setProgress(100);
          setVisibleProgress(false);
        } catch (error) {
          console.error(error);
          abrirmensajeAlerta(
            "Error",
            "Lo sentimos, ha ocurrido un error. Comuniquese con el administrador e intente más tarde.",
            false,
          );
        }

        setVisibleProgress(false);
      }

      if (visibleTabEstratificacion) {
        nombre_certificado = "Certificado de Estratificación";
        let data_certificado = /* JSON.stringify( */ {
          /*    p_archivo: "",
          p_direccion: `${dataPdf._direccion}`,
          p_identificacion: `${dataPdf._numeroIdentificacion}`,
          p_nom_barrio: `${data.data._barrio}`,
          p_nom_pieza: `${data.data._piezaUrbana}`,
          p_correo: `${correo}`,
          p_nombre: `${dataPdf._nombre}`,
          p_ref_catastral: `${data.data._referencia}`,
          p_tipo_estratificacion: `${data.data._estratificacion[0].attributes.estrato}`,
          p_tpidentificacion: "CC", 
          */
          usuarioCreador: `${user?.usuario || "Público"}`,
          grupoPoblacional: `${grupoPoblacion}`,
          refCatastral: `${data.data._referencia}`,
          tipoEstratificacion: `${data.data._estratificacion[0].attributes[
            `${constans.Estratificacion_tipoEstratificacion}`
          ]
            }`,
          direccion: `${dataPdf._direccion}`,
          nombre: `${dataPdf._nombre}`,
          tpidentificacion: "CC",
          identificacion: `${dataPdf._numeroIdentificacion}`,
          nomBarrio: `${data.data._barrio}`,
          nomPieza: `${data.data._piezaUrbana}`,
          correo: `${correo}`,
          //direccionPredio: `${data.data._direccion}`,
          direccionPredio: formatearDireccion(`${data.data._direccion}`),
        };

        let config = {
          method: "post",
          maxBodyLength: Infinity,
          url: `${import.meta.env.VITE_REACT_APP_API_URL_ALT
            //}/insertar/certificado/estratificacion`,
            }/v1/certificados/crear/estratificacion`,
          headers: {
            //"Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json",
          },
          data: data_certificado,
        };

        try {
          const response = await axios.request(config);

          let consecutivo = response.data.consecutivo;
          dataPdf._consecutivo_estratificacion = consecutivo;

          const fechaISO = response.data.fecha_creacion;

          dataPdf._fecha_creacion = formatHour(fechaISO);
          dataPdf.estratificacionPredio =
            data.data._estratificacion[0].attributes.direccion;
          /* 
            let data_qr = JSON.stringify({
              referencia: `${data.data._referencia}`,
              url: `${href_validar}`, //${import.meta.env.VITE_REACT_APP_API_URL}/consulta/certificado/estratificacion/${consecutivo}
              numero_resolucion: nombre_certificado,
              numero_certificado: consecutivo,
            });

            let config_qr = {
              method: "post",
              maxBodyLength: Infinity,
              url: `${
                import.meta.env.VITE_REACT_APP_API_URL_QR
              }/mit_predio/generar-qr`,
              headers: {
                "Content-Type": "application/json",
              },
              data: data_qr,
            };

            response_qr = await axios.request(config_qr);

            if (response_qr) {
              dataPdf._qr_base64_estratificacion = response_qr.data;
            } else {
              dataPdf._qr_base64_estratificacion = constans.IMG_DEFAULT;
          } */

          dataPdf._qr_base64_estratificacion = qrCode;

          let blobPdf;

          if (data.data._barrio.includes("PLAYA")) {
            blobPdf = await pdf(InvoiceEstratificacionAltPDF(dataPdf));
            blobPdf.updateContainer(InvoiceEstratificacionAltPDF(dataPdf));
          } else {
            blobPdf = await pdf(InvoiceEstratificacionPDF(dataPdf));
            blobPdf.updateContainer(InvoiceEstratificacionPDF(dataPdf));
          }

          const result = await blobPdf.toBlob();

          saveAs(result, `${nombre_certificado} ${data.data._referencia}.pdf`);

          setProgress(100);
        } catch (error) {
          console.error(error);
          abrirmensajeAlerta(
            "Error",
            "Lo sentimos, ha ocurrido un error. Comuniquese con el administrador e intente más tarde.",
            false,
          );
        }
        setVisibleProgress(false);
      }

      if (visibleTabNomenclatura) {
        nombre_certificado = "Certificado de Nomenclatura";
        let data_certificado = /* JSON.stringify( */ {
          /*   p_archivo: "",
          p_cod_postal: "",
          //p_direccion: `${data.data._direccion}`,
          p_direccion: `${direccion}`,
          //p_identificacion: `${data.data._numeroIdentificacion}`,
          p_identificacion: `${numeroIdentificacion}`,
          p_mat_inmobiliaria: "",
          p_nom_barrio: `${data.data._barrio}`,
          p_nom_pieza: `${data.data._piezaUrbana}`,
          p_nomenclatura: `${data.data._nomenclatura[0].attributes.Nombre_Predio}`,
          //p_nombre: `${data.data._nombre}`,
          p_nombre: `${nombre}`,
          p_correo: `${correo}`,
          p_ref_catastral: `${data.data._referencia}`,
          p_tpidentificacion: "CC", */
          usuarioCreador: `${user?.usuario || "Público"}`,
          grupoPoblacional: `${grupoPoblacion}`,
          refCatastral: `${data.data._referencia}`,
          nomenclatura: formatearDireccion(`${data.data._nomenclatura[0].attributes[
            `${constans.Nomenclatura_nomenclatura}`
          ]
            }`),
          nomBarrio: `${data.data._barrio}`,
          nomPieza: `${data.data._piezaUrbana}`,
          direccion: `${direccion}`,
          nombre: `${nombre}`,
          tpidentificacion: "CC",
          identificacion: `${numeroIdentificacion}`,
          correo: `${correo}`,
        };

        let config = {
          method: "post",
          maxBodyLength: Infinity,
          url: `${import.meta.env.VITE_REACT_APP_API_URL_ALT
            //}/insertar/certificado/nomenclatura`,
            }/v1/certificados/crear/nomenclatura`,
          headers: {
            // "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json",
          },
          data: data_certificado,
        };

        try {
          const response = await axios.request(config);

          let consecutivo = response.data.consecutivo;
          dataPdf._consecutivo_nomenclatura = consecutivo;

          const fechaISO = response.data.fecha_creacion;

          dataPdf._fecha_creacion = formatHour(fechaISO);

          /*  let data_qr = JSON.stringify({
              referencia: `${data.data._referencia}`,
              url: `${href_validar}`, //${import.meta.env.VITE_REACT_APP_API_URL}/consulta/certificado/nomenclatura/${consecutivo}
              numero_resolucion: nombre_certificado,
              numero_certificado: consecutivo,
            });

            let config_qr = {
              method: "post",
              maxBodyLength: Infinity,
              url: `${
                import.meta.env.VITE_REACT_APP_API_URL_QR
              }/mit_predio/generar-qr`,
              headers: {
                "Content-Type": "application/json",
              },
              data: data_qr,
            };

            response_qr = await axios.request(config_qr);

            if (response_qr) {
              dataPdf._qr_base64_nomenclatura = response_qr.data;
            } else {
              dataPdf._qr_base64_nomenclatura = constans.IMG_DEFAULT;
          }
          */
          dataPdf._qr_base64_nomenclatura = qrCode;
          const blobPdf = await pdf(InvoiceNomenclaturaPDF(dataPdf));
          blobPdf.updateContainer(InvoiceNomenclaturaPDF(dataPdf));
          const result = await blobPdf.toBlob();

          saveAs(result, `${nombre_certificado} ${data.data._referencia}.pdf`);

          setProgress(100);
          setVisibleProgress(false);
        } catch (error) {
          console.error(error);
          abrirmensajeAlerta(
            "Error",
            "Lo sentimos, ha ocurrido un error. Comuniquese con el administrador e intente más tarde.",
            false,
          );
        }
        setVisibleProgress(false);
      }

      if (visibleTabInstrumentos) {
        nombre_certificado = "Certificado de Instrumentos de Planificación";
        let data_certificado = /* JSON.stringify( */ {
          /* p_acto_admin: `${data.data._instrumentos[0].attributes.decre_adop}`,
          p_archivo: "",
          p_clasifipop: "",
          p_direccion: `${data.data._direccion}`,
          //p_identificacion: `${data.data._numeroIdentificacion}`,
          p_identificacion: `${numeroIdentificacion}`,
          p_instrumentoplan: `${data.data._instrumentos[0].attributes.tipo}`,
          p_nom_instrumento: `${data.data._instrumentos[0].attributes.nombre}`,
          //p_nombre: `${data.data._nombre}`,
          p_nombre: `${nombre}`,
          p_referencia: `${data.data._referencia}`,
          p_tpidentificacion: "CC",
          p_tratamientourb: "",
          p_correo: `${correo}`, */
          // consecutivo: 696969,
          //direccionIga: null,
          usuarioCreador: `${user?.usuario || "Público"}`,
          grupoPoblacional: `${grupoPoblacion}`,
          refCatastral: `${data.data._referencia}`,
          clasificacionPop: `${data.data._clasificacion[0].attributes.clasificac}`,
          tratamientoUrb: `${data.data._nivelTratamiento}`,
          instrumentoPlan:
            `${data.data._instrumentos[0].attributes[
            `${constans.Instrumentos_instrumentoPlan}`
            ]
            }` +
            `, ${data.data._planesParciales.length > 0
              ? data.data._planesParciales[0].attributes.USO_PRINCI
              : ""
            }`,
          nombreInstrumento:
            `${data.data._instrumentos[0].attributes[
            `${constans.Instrumentos_nombreInstrumento}`
            ]
            }` +
            `, ${data.data._planesParciales.length > 0
              ? data.data._planesParciales[0].attributes.NAME_PLAN
              : ""
            }`,
          actoAdministrativo:
            `${data.data._instrumentos[0].attributes[
            `${constans.Instrumentos_actoAdministrativo}`
            ]
            }` +
            `, ${data.data._planesParciales.length > 0
              ? data.data._planesParciales[0].attributes.Acto_Admin.split("D")
                .splice(1)
                .map((p) => `D${p}`.trim())
                .join(", ")
                .capitalize()
              : ""
            }`,
          nombre: `${nombre}`,
          tpidentificacion: "CC",
          identificacion: `${numeroIdentificacion}`,
          direccion: `${direccion}`,
          direccionIga: formatearDireccion(`${data.data._direccion}`),
          correo: `${correo}`,
        };

        /* 
      ["clasificacion_suelo", "tipo", "nombre", "decre_adop"]
        
        */

        let config = {
          method: "post",
          maxBodyLength: Infinity,
          url: `${import.meta.env.VITE_REACT_APP_API_URL_ALT
            //}/insertar/certificado/planificacion`,
            }/v1/certificados/crear/planificacion`,
          headers: {
            //    "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json",
          },
          data: data_certificado,
        };
        try {
          const response = await axios.request(config);

          let consecutivo = response.data.consecutivo;
          dataPdf._consecutivo_instrumentos = consecutivo;

          const fechaISO = response.data.fecha_creacion;

          dataPdf._fecha_creacion = formatHour(fechaISO);

          /*  let data_qr = JSON.stringify({
              referencia: `${data.data._referencia}`,
              url: `${href_validar}`, //${import.meta.env.VITE_REACT_APP_API_URL}/consulta/certificado/planificacion/${consecutivo}
              numero_resolucion: nombre_certificado,
              numero_certificado: consecutivo,
            });

            let config_qr = {
              method: "post",
              maxBodyLength: Infinity,
              url: `${
                import.meta.env.VITE_REACT_APP_API_URL_QR
              }/mit_predio/generar-qr`,
              headers: {
                "Content-Type": "application/json",
              },
              data: data_qr,
            };

            response_qr = await axios.request(config_qr);

            if (response_qr) {
              dataPdf._qr_base64_instrumentos = response_qr.data;
            } else {
              dataPdf._qr_base64_instrumentos = constans.IMG_DEFAULT;
          } */

          dataPdf._qr_base64_instrumentos = qrCode;

          const blobPdf = await pdf(InvoiceInstrumentosPDF(dataPdf));
          blobPdf.updateContainer(InvoiceInstrumentosPDF(dataPdf));
          const result = await blobPdf.toBlob();

          saveAs(result, `${nombre_certificado} ${data.data._referencia}.pdf`);

          setProgress(100);
          setVisibleProgress(false);
        } catch (error) {
          abrirmensajeAlerta(
            "Error",
            "Lo sentimos, ha ocurrido un error. Comuniquese con el administrador e intente más tarde.",
            false,
          );
          console.error("Error", error);
          setVisibleProgress(false);
        }
      }

      if (visibleTabInundacion) {
        nombre_certificado = "Certificado de Inundacion";
        let nuevosEstados = [];

        for (const d of data.data._inundacion) {
          const resultado = await getNameByDomainByLayerUrl(
            d.attributes[`${constans.Inundacion_amenaza}`],
            constans.Inundacion_amenaza,
            constans.INUNDACION_SERVICE[2],
          );
          nuevosEstados.push(resultado);
        }

        nuevosEstados = [...new Set(nuevosEstados)];

        let data_certificado = {
          usuarioCreador: `${user?.usuario || "Público"}`,
          grupoPoblacional: `${grupoPoblacion}`,
          direccion: `${direccion}`,
          refCatastral: `${data.data._referencia}`,
          nomBarrio: `${data.data._barrio}`,
          nomPieza: `${data.data._piezaUrbana}`,
          nombre: `${nombre}`,
          tpidentificacion: `CC`,
          identificacion: `${numeroIdentificacion}`,
          profundidad: `${data.data._inundacion[0].attributes[
            `${constans.Inundacion_profundidad}`
          ]
            }`,
          /*         amenaza: `${data.data._inundacion[0].attributes.NIVEL}`,
          categoria: `${data.data._inundacion[0].attributes.CATEGORIAS}`,
          tipoTratamiento: `${data.data._inundacion[0].attributes.TIPO_TRATA}`,
          tratamiento: `${data.data._inundacion[0].attributes.TRATAMIENT}`, */
          amenaza: `${await getNameByDomainByLayerUrl(
            data.data._inundacion[0].attributes[
            `${constans.Inundacion_amenaza}`
            ],
            constans.Inundacion_amenaza,
            constans.INUNDACION_SERVICE[2],
          )}`,
          categoria: ``,
          tipoTratamiento: ``,
          tratamiento: ``,
          correo: `${correo}`,
          //nomenclatura: `${data.data._direccion}`,
          nomenclatura: formatearDireccion(`${data.data._direccion}`),

          arcillas: data.data._arcillaExpansiva.length > 0,
        };
        let config = {
          method: "post",
          maxBodyLength: Infinity,
          url: `${import.meta.env.VITE_REACT_APP_API_URL_ALT
            }/v1/certificados/crear/inundacion`,
          headers: {
            //    "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json",
          },
          data: data_certificado,
        };

        try {
          const response = await axios.request(config);

          let consecutivo = response.data.consecutivo;
          dataPdf.amenaza = data_certificado.amenaza;
          dataPdf._consecutivo_inundacion = consecutivo;

          const fechaISO = response.data.fecha_creacion;

          dataPdf._fecha_creacion = formatHour(fechaISO);
          /* 
            let data_qr = JSON.stringify({
              referencia: `${data.data._referencia}`,
              url: `${href_validar}`,
              numero_resolucion: nombre_certificado,
              numero_certificado: consecutivo,
            });

            let config_qr = {
              method: "post",
              maxBodyLength: Infinity,
              url: `${
                import.meta.env.VITE_REACT_APP_API_URL_QR
              }/mit_predio/generar-qr`,
              headers: {
                "Content-Type": "application/json",
              },
              data: data_qr,
            };

            try {
              response_qr = await axios.request(config_qr);
            } catch (error) {
              
            }

            if (response_qr) {
              dataPdf._qr_base64_inundacion = response_qr.data;
            } else {
              dataPdf._qr_base64_inundacion = constans.IMG_DEFAULT;
          } */
          dataPdf._qr_base64_inundacion = qrCode;

          const blobPdf = await pdf(InvoiceInundacionPDF(dataPdf));
          blobPdf.updateContainer(InvoiceInundacionPDF(dataPdf));
          const result = await blobPdf.toBlob();
          saveAs(result, `${nombre_certificado} ${data.data._referencia}.pdf`);

          setProgress(100);
          setVisibleProgress(false);
        } catch (error) {
          abrirmensajeAlerta(
            "Error",
            "Lo sentimos, ha ocurrido un error. Comuniquese con el administrador e intente más tarde.",
            false,
          );
          console.error("Error", error);
          setVisibleProgress(false);
        }
      }

      if (visibleTabRemocion) {
        nombre_certificado = "Certificado de Amenaza de Remocion en Masa";

        let nuevosEstados = [];

        for (const d of data.data._remocion) {
          const resultado = await getNameByDomainByLayerUrl(
            d.attributes[constans.Remocion_amenaza],
            constans.Remocion_amenaza,
            constans.REMOCION_SERVICE[2],
          );
          nuevosEstados.push(resultado);
        }

        nuevosEstados = [...new Set(nuevosEstados)];

        let data_certificado = {
          usuarioCreador: `${user?.usuario || "Público"}`,
          grupoPoblacional: `${grupoPoblacion}`,
          direccion: `${direccion}`,
          refCatastral: `${data.data._referencia}`,
          nomBarrio: `${data.data._barrio}`,
          nomPieza: `${data.data._piezaUrbana}`,
          nombre: `${nombre}`,
          tpidentificacion: `CC`,
          identificacion: `${numeroIdentificacion}`,
          amenaza: nuevosEstados.join(", "),
          /* amenaza: `${await getNameByDomainByLayerUrl(
            data.data._remocion[0].attributes[`${constans.Remocion_amenaza}`],
            constans.Remocion_amenaza,
            constans.REMOCION_SERVICE[2]
          )}`, */
          /* categoria: `${data.data._remocion[0].attributes.CATEGORIAS}`,
          tipoTratamiento: `${data.data._remocion[0].attributes.TIPO_TRATA}`,
          tratamiento: `${data.data._remocion[0].attributes.TRATAMIENT}`, */
          categoria: ``,
          tipoTratamiento: ``,
          tratamiento: ``,
          correo: `${correo}`,
          //nomenclatura: `${data.data._direccion}`,
          nomenclatura: formatearDireccion(`${data.data._direccion}`),
          arcillas: data.data._arcillaExpansiva.length > 0,
        };
        let config = {
          method: "post",
          maxBodyLength: Infinity,
          url: `${import.meta.env.VITE_REACT_APP_API_URL_ALT
            }/v1/certificados/crear/remocion`,
          headers: {
            //    "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json",
          },
          data: data_certificado,
        };
        try {
          const response = await axios.request(config);

          let consecutivo = response.data.consecutivo;
          dataPdf._consecutivo_remocion = consecutivo;
          dataPdf.amenaza = data_certificado.amenaza;

          const fechaISO = response.data.fecha_creacion;

          dataPdf._fecha_creacion = formatHour(fechaISO);

          /* let data_qr = JSON.stringify({
              referencia: `${data.data._referencia}`,
              url: `${href_validar}`, //${import.meta.env.VITE_REACT_APP_API_URL}/consulta/certificado/planificacion/${consecutivo}
              numero_resolucion: nombre_certificado,
              numero_certificado: consecutivo,
            });

            let config_qr = {
              method: "post",
              maxBodyLength: Infinity,
              url: `${
                import.meta.env.VITE_REACT_APP_API_URL_QR
              }/mit_predio/generar-qr`,
              headers: {
                "Content-Type": "application/json",
              },
              data: data_qr,
            };

            try {
              response_qr = await axios.request(config_qr);
            } catch (error) {
              
            }

            if (response_qr) {
              dataPdf._qr_base64_remocion = response_qr.data;
            } else {
              dataPdf._qr_base64_remocion = constans.IMG_DEFAULT;
          } */
          dataPdf._qr_base64_remocion = qrCode;

          const blobPdf = await pdf(InvoiceRemocionPDF(dataPdf));
          blobPdf.updateContainer(InvoiceRemocionPDF(dataPdf));
          const result = await blobPdf.toBlob();

          saveAs(result, `${nombre_certificado} ${data.data._referencia}.pdf`);

          setProgress(100);
          setVisibleProgress(false);

          setVisibleProgress(false);
        } catch (error) {
          abrirmensajeAlerta(
            "Error",
            "Lo sentimos, ha ocurrido un error. Comuniquese con el administrador e intente más tarde.",
            false,
          );
          console.error("Error", error);
          setVisibleProgress(false);
        }
      }

      if (visibleTabSueloProt) {
        nombre_certificado = "Certificado de Suelos de Proteccion";
        let data_certificado = {
          usuarioCreador: `${user?.usuario || "Público"}`,
          grupoPoblacional: `${grupoPoblacion}`,
          direccion: `${direccion}`,
          refCatastral: `${data.data._referencia}`,
          nomBarrio: `${data.data._barrio}`,
          nomPieza: `${data.data._piezaUrbana}`,
          nombre: `${nombre}`,
          //nomenclatura: `${data.data._direccion}`,
          nomenclatura: formatearDireccion(`${data.data._direccion}`),
          identificacion: `${numeroIdentificacion}`,
          correo: `${correo}`,
        };

        let config = {
          method: "post",
          maxBodyLength: Infinity,
          url: `${import.meta.env.VITE_REACT_APP_API_URL_ALT
            }/v1/certificados/crear/sueloProteccion`,
          headers: {
            //    "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json",
          },
          data: data_certificado,
        };

        try {
          const response = await axios.request(config);

          let consecutivo = response.data.consecutivo;
          dataPdf._consecutivo_proteccion = consecutivo;

          const fechaISO = response.data.fecha_creacion;

          dataPdf._fecha_creacion = formatHour(fechaISO);

          /* let data_qr = JSON.stringify({
              referencia: `${data.data._referencia}`,
              url: `${href_validar}`, //${import.meta.env.VITE_REACT_APP_API_URL}/consulta/certificado/planificacion/${consecutivo}
              numero_resolucion: nombre_certificado,
              numero_certificado: consecutivo,
            });

            let config_qr = {
              method: "post",
              maxBodyLength: Infinity,
              url: `${
                import.meta.env.VITE_REACT_APP_API_URL_QR
              }/mit_predio/generar-qr`,
              headers: {
                "Content-Type": "application/json",
              },
              data: data_qr,
            };

            response_qr = await axios.request(config_qr);

            if (response_qr) {
              dataPdf._qr_base64_proteccion = response_qr.data;
            } else {
              dataPdf._qr_base64_proteccion = constans.IMG_DEFAULT;
          } */
          dataPdf._qr_base64_proteccion = qrCode;

          const blobPdf = await pdf(InvoiceProteccionPDF(dataPdf));
          blobPdf.updateContainer(InvoiceProteccionPDF(dataPdf));
          const result = await blobPdf.toBlob();

          saveAs(result, `${nombre_certificado} ${data.data._referencia}.pdf`);

          setProgress(100);
          setVisibleProgress(false);

          setVisibleProgress(false);
        } catch (error) {
          abrirmensajeAlerta(
            "Error",
            "Lo sentimos, ha ocurrido un error. Comuniquese con el administrador e intente más tarde.",
            false,
          );
          console.error("Error", error);
          setVisibleProgress(false);
        }
      }

      if (visibleTabRiesgoRe) {
        nombre_certificado = "Certificado de Riesgo de Remocion en Masa";
        //0104000006330006000000000

        let nuevosEstados = [];

        for (const d of data.data._riesgoRemocion) {
          const resultado = await getNameByDomainByLayerUrl(
            d.attributes[`${constans.RiesgoRe_riesgoRemocion}`],
            constans.RiesgoRe_riesgoRemocion,
            constans.RIESGO_REMOCION_SERVICE[2],
          );
          nuevosEstados.push(resultado);
        }

        nuevosEstados = [...new Set(nuevosEstados)];

        let data_certificado = {
          usuarioCreador: `${user?.usuario || "Público"}`,
          grupoPoblacional: `${grupoPoblacion}`,
          direccion: `${direccion}`,
          refCatastral: `${data.data._referencia}`,
          nomBarrio: `${data.data._barrio}`,
          nomPieza: `${data.data._piezaUrbana}`,
          nombre: `${nombre}`,
          tpidentificacion: `CC`,
          identificacion: `${numeroIdentificacion}`,
          riesgoRemocion: nuevosEstados.join(", "),

          /*  riesgoRemocion: `${await getNameByDomainByLayerUrl(
            data.data._riesgoRemocion[0].attributes[
              `${constans.RiesgoRe_riesgoRemocion}`
            ],
            constans.RiesgoRe_riesgoRemocion,
            constans.RIESGO_REMOCION_SERVICE[2]
          )}`, */
          correo: `${correo}`,
          //nomenclatura: `${data.data._direccion}`,
          nomenclatura: formatearDireccion(`${data.data._direccion}`),

          arcillas: data.data._arcillaExpansiva.length > 0,
        };

        dataPdf.riesgoRemocion = data_certificado.riesgoRemocion;
        let config = {
          method: "post",
          maxBodyLength: Infinity,
          url: `${import.meta.env.VITE_REACT_APP_API_URL_ALT
            }/v1/certificados/crear/riesgoRemocion`,
          headers: {
            //    "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json",
          },
          data: data_certificado,
        };

        try {
          const response = await axios.request(config);

          let consecutivo = response.data.consecutivo;
          dataPdf._consecutivo_riesgo_remocion = consecutivo;
          const fechaISO = response.data.fecha_creacion;

          dataPdf._fecha_creacion = formatHour(fechaISO);
          /* 
            let data_qr = JSON.stringify({
              referencia: `${data.data._referencia}`,
              url: `${href_validar}`, //${import.meta.env.VITE_REACT_APP_API_URL}/consulta/certificado/planificacion/${consecutivo}
              numero_resolucion: nombre_certificado,
              numero_certificado: consecutivo,
            });

            let config_qr = {
              method: "post",
              maxBodyLength: Infinity,
              url: `${
                import.meta.env.VITE_REACT_APP_API_URL_QR
              }/mit_predio/generar-qr`,
              headers: {
                "Content-Type": "application/json",
              },
              data: data_qr,
            };

            try {
              response_qr = await axios.request(config_qr);
            } catch (error) {
              
            }

            if (response_qr) {
              dataPdf._qr_base64_riesgo_remocion = response_qr.data;
            } else {
              dataPdf._qr_base64_riesgo_remocion = constans.IMG_DEFAULT;
          } */
          dataPdf._qr_base64_riesgo_remocion = qrCode;

          const blobPdf = await pdf(InvoiceRiesgoPDF(dataPdf));
          blobPdf.updateContainer(InvoiceRiesgoPDF(dataPdf));
          const result = await blobPdf.toBlob();

          saveAs(result, `${nombre_certificado} ${data.data._referencia}.pdf`);

          setProgress(100);
          setVisibleProgress(false);

          setVisibleProgress(false);
        } catch (error) {
          abrirmensajeAlerta(
            "Error",
            "Lo sentimos, ha ocurrido un error. Comuniquese con el administrador e intente más tarde.",
            false,
          );
          console.error("Error", error);
          setVisibleProgress(false);
        }
      }

      if (visibleTabEspacioPub) {
        nombre_certificado = "Certificado de Espacio Publico";
        let data_certificado = {
          usuarioCreador: `${user?.usuario || "Público"}`,
          grupoPoblacional: `${grupoPoblacion}`,
          direccion: `${direccion}`,
          refCatastral: `${data.data._referencia}`,
          nomBarrio: `${data.data._barrio}`,
          nomPieza: `${data.data._piezaUrbana}`,
          nombre: `${nombre}`,
          //nomenclatura: `${data.data._direccion}`,
          nomenclatura: formatearDireccion(`${data.data._direccion}`),

          identificacion: `${numeroIdentificacion}`,
          correo: `${correo}`,
        };

        let config = {
          method: "post",
          maxBodyLength: Infinity,
          url: `${import.meta.env.VITE_REACT_APP_API_URL_ALT
            }/v1/certificados/crear/espacioPublico`,
          headers: {
            //    "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json",
          },
          data: data_certificado,
        };

        try {
          const response = await axios.request(config);

          let consecutivo = response.data.consecutivo;
          dataPdf._consecutivo = consecutivo;

          const fechaISO = response.data.fecha_creacion;

          dataPdf._fecha_creacion = formatHour(fechaISO);

          /*  let data_qr = JSON.stringify({
              referencia: `${data.data._referencia}`,
              url: `${href_validar}`, //${import.meta.env.VITE_REACT_APP_API_URL}/consulta/certificado/planificacion/${consecutivo}
              numero_resolucion: nombre_certificado,
              numero_certificado: consecutivo,
            });

            let config_qr = {
              method: "post",
              maxBodyLength: Infinity,
              url: `${
                import.meta.env.VITE_REACT_APP_API_URL_QR
              }/mit_predio/generar-qr`,
              headers: {
                "Content-Type": "application/json",
              },
              data: data_qr,
            };

            response_qr = await axios.request(config_qr);

            if (response_qr) {
              dataPdf._qr_base64 = response_qr.data;
            } else {
              dataPdf._qr_base64 = constans.IMG_DEFAULT;
          } */
          dataPdf._qr_base64 = qrCode;

          const blobPdf = await pdf(InvoiceEspacioPDF(dataPdf));
          blobPdf.updateContainer(InvoiceEspacioPDF(dataPdf));
          const result = await blobPdf.toBlob();

          saveAs(result, `${nombre_certificado} ${data.data._referencia}.pdf`);

          setProgress(100);
          setVisibleProgress(false);

          setVisibleProgress(false);
        } catch (error) {
          abrirmensajeAlerta(
            "Error",
            "Lo sentimos, ha ocurrido un error. Comuniquese con el administrador e intente más tarde.",
            false,
          );
          console.error("Error", error);
          setVisibleProgress(false);
        }
      }

      if (visibleTabClasificacion) {
        nombre_certificado = "Certificado de Clasificacion de Suelos";
        let data_certificado = {
          usuarioCreador: `${user?.usuario || "Público"}`,
          grupoPoblacional: `${grupoPoblacion}`,
          direccion: `${direccion}`,
          refCatastral: `${data.data._referencia}`,
          nomBarrio: `${data.data._barrio}`,
          nomPieza: `${data.data._piezaUrbana}`,
          nombre: `${nombre}`,
          //nomenclatura: `${data.data._direccion}`,
          nomenclatura: formatearDireccion(`${data.data._direccion}`),

          identificacion: `${numeroIdentificacion}`,
          correo: `${correo}`,
          clasificacion: `${data.data._clasificacion
            .map((c) => c.attributes.clasificac)
            .join(" y ")}`,
        };

        let config = {
          method: "post",
          maxBodyLength: Infinity,
          url: `${import.meta.env.VITE_REACT_APP_API_URL_ALT
            }/v1/certificados/crear/clasificacion`,
          headers: {
            //    "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json",
          },
          data: data_certificado,
        };

        try {
          const response = await axios.request(config);

          let consecutivo = response.data.consecutivo;
          dataPdf._consecutivo = consecutivo;

          const fechaISO = response.data.fecha_creacion;

          dataPdf._fecha_creacion = formatHour(fechaISO);

          dataPdf._qr_base64 = qrCode;

          const blobPdf = await pdf(InvoiceClasificacionPDF(dataPdf));
          blobPdf.updateContainer(InvoiceClasificacionPDF(dataPdf));
          const result = await blobPdf.toBlob();

          saveAs(result, `${nombre_certificado} ${data.data._referencia}.pdf`);

          setProgress(100);
          setVisibleProgress(false);

          setVisibleProgress(false);
        } catch (error) {
          abrirmensajeAlerta(
            "Error",
            "Lo sentimos, ha ocurrido un error. Comuniquese con el administrador e intente más tarde.",
            false,
          );
          console.error("Error", error);
          setVisibleProgress(false);
        }
      }
    }
  };

  const getActividadesByPol = async () => {
    try {
      const urls = {
        PEP: [
          `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/actividadPEPByPol`,
          "id_poligono",
        ],
        PEMP: [
          `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/actividadPEMPByPol`,
          "id_poligono",
        ],
        POT: [
          `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/actividadByPol`,
          "POLIGONO",
        ],
      };

      const url = urls[`${data.data._tipoUso}`][0] || "";

      const response = await axios.get(
        `${url}/[${data.data._poligono.map((p) => `'${p}'`)}]`,
      );
      let responseData = response.data;

      //      console.log(responseData);
      responseData = responseData.reduce((acc, item) => {
        const poligono = item[urls[`${data.data._tipoUso}`][1]]; // Obtener el polígono

        if (!acc[poligono]) {
          acc[poligono] = [];
        }

        acc[poligono].push(item);
        return acc;
      }, {});

      setActividades(responseData);
      //console.log(responseData);
    } catch (error) {
      abrirmensajeAlerta(
        "Error",
        //"Lo sentimos, no se han encontrados actividades a estos poligonos. Intente más tarde.",
        "Lo sentimos, ha ocurrido un error al obtener las actividades. Contactese con el administrador del sistema.",
        false,
      );
      console.error("Error al obtener actividades:", error);
    }
  };

  const generateActividadesPDF = async () => {
    if (
      nombre === "" ||
      numeroIdentificacion === "" ||
      direccion === "" ||
      correo === "" ||
      grupoPoblacion === ""
    ) {
      abrirmensajeAlerta(
        "Advertencia!",
        "Diligencie los datos básicos para la generación del certificado deseado.",
        false,
      );
    } else if (!checkEmailMask(correo)) {
      abrirmensajeAlerta(
        "Advertencia!",
        "Diligencie una dirección de correo válida.",
        false,
      );
    } else {
      const isNombreValido = validarNombre(nombre);
      const isIdentificacionValida =
        validarIdentificacion(numeroIdentificacion);
      const isDireccionValida = validarDireccion(direccion);

      if (!isNombreValido) {
        abrirmensajeAlerta(
          "Advertencia!",
          "Diligencie un nombre válido.",
          false,
        );
        return;
      }
      if (!isIdentificacionValida) {
        abrirmensajeAlerta(
          "Advertencia!",
          "Diligencie un numero de identificacion válida.",
          false,
        );
        return;
      }
      if (!isDireccionValida) {
        abrirmensajeAlerta(
          "Advertencia!",
          "Diligencie una dirección válida.",
          false,
        );
        return;
      }

      console.log(actividades);

      if (Object.entries(actividades).length > 0) {
        try {
          const casos = { POT: "ID_ACT_ECO", PEP: "p_pac_id", PEMP: "p_id" };
          const attr = casos[`${data.data._tipoUso}`];

          const data_certificado = {
            usuarioCreador: `${user?.usuario || "Público"}`,
            grupoPoblacional: `${grupoPoblacion}`,
            refCatastral: `${data.data._referencia}`,

            direcc: `${direccion}`,
            nombre: `${nombre}`,

            identificacion: `${numeroIdentificacion}`,
            nomBarrio: `${data.data._barrio}`,
            nomPieza: `${data.data._piezaUrbana}`,
            correo: `${correo}`,

            //nomenclatura: `${data.data._direccion}`,
            nomenclatura: formatearDireccion(`${data.data._direccion}`),


            poligonos: `${data.data._poligono}`,
            tipoPoligono: `${data.data._tipoUso}`,
            actividades: Object.entries(actividades)
              .map(([_, act]) => {
                return act.map((acti) => acti[attr]);
              })
              .reduce((a, b) => [...a, ...b])
              .map((id) => Number(id)),
          };

          const response = await axios.post(
            `${import.meta.env.VITE_REACT_APP_API_URL_ALT
            }/v1/certificados/crear/actividades`,
            data_certificado,
          );

          const consecutivo = response.data.consecutivo;
          dataPdf._consecutivo_actividades = consecutivo;
          const fechaISO = response.data.fecha_creacion;
          dataPdf._fecha_creacion = formatHour(fechaISO);
          let qrCode = await generateQRCode(
            `${window.location.href}/Validar/Documento`,
          );
          dataPdf._qr_base64_actividades = qrCode;

          const blobPdf = await pdf(
            InvoiceActividadesPDF({ props: { actividades, ...dataPdf } }),
          );
          blobPdf.updateContainer(
            InvoiceActividadesPDF({ props: { actividades, ...dataPdf } }),
          );
          const result = await blobPdf.toBlob();

          saveAs(result, `Listado de actividades ${data.data._referencia}.pdf`);
        } catch (error) {
          console.error(error);
        }
      } else {
        abrirmensajeAlerta(
          "Advertencia!",
          //  "Lo sentimos, no se han encontrados actividades a estos poligonos. Intente más tarde.",
          "Lo sentimos, no se han encontrado actividades asociadas a estos polígonos. Verifique esta información con el administrador del sistema.",
          false,
        );
      }
    }
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/*   <img src={qrImage} alt="Hola" /> */}
      {/*  <button onClick={() => {
       console.log('test');
       
          try {
            saveAs(new Blob(["test"]), "test.txt");
          } catch (error) {
            alert(
              "Parece que tu navegador está bloqueando las descargas. Revisa la configuración de descargas automáticas."
            );
          }
       
      }}>probar</button> */}

      <VerificadorVentanas />

      <Grid container spacing={2}>
        <Grid item xs={4} sm={3}>
          <Box sx={{ width: "100%" /*  maxWidth:  "200px"  */ }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1, // Espacio exacto entre el icono y el texto
                px: 1,
                py: 0.5,
                mb: 2
              }}
            >
              <FactCheckOutlinedIcon
                sx={{
                  fontSize: '16px', // Tamaño compacto para que no compita
                  color: 'text.secondary'
                }}
              />

              <Typography
                variant="caption"
                component="span"
                sx={{
                  fontWeight: 600,
                  color: 'text.secondary',
                  fontSize: '0.73rem', // Sutilmente más pequeño para balancear el icono
                  //textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  display: 'block',
                  textAlign: 'left'
                }}
              >
                Seleccione el tipo de certificado que desee generar:
              </Typography>
            </Box>

            <List
              sx={{
                width: "100%",
                //maxWidth: isSmallScreen ? '50%' : "360px" ,
                maxHeight: 350,
                overflowY: "auto",
              }}
            >
              <CertificadoListItem
                img={UsosImg}
                primaryText={"Reporte de"}
                secondaryText={"Usos de Suelo"}
                checked={visibleTabUsos}
                onChange={handleTabUsos}
              />
              <Divider
                variant={isSmallScreen ? "fullWidth" : "inset"}
                component="li"
              />
              {!hasEntidad && (
                <>
                  <CertificadoListItem
                    img={EdificabilidadImg}
                    primaryText={"Reporte de"}
                    secondaryText={"Edificabilidad"}
                    checked={visibleTabEdificabilidad}
                    onChange={handleTabEdificabilidad}
                  />
                  <Divider
                    variant={isSmallScreen ? "fullWidth" : "inset"}
                    component="li"
                  />

                  <CertificadoListItem
                    img={AlineamientoImg}
                    primaryText={"Reporte de"}
                    secondaryText={"Alineamiento"}
                    checked={visibleTabAlineamiento}
                    onChange={handleTabAlineamiento}
                  />
                  <Divider
                    variant={isSmallScreen ? "fullWidth" : "inset"}
                    component="li"
                  />

                  <CertificadoListItem
                    img={EstratificacionImg}
                    primaryText={"Certificado de"}
                    secondaryText={"Estratificación"}
                    checked={visibleTabEstratificacion}
                    onChange={handleTabEstratificacion}
                  />
                  <Divider
                    variant={isSmallScreen ? "fullWidth" : "inset"}
                    component="li"
                  />

                  <CertificadoListItem
                    img={NomenclaturaImg}
                    primaryText={"Certificado de"}
                    secondaryText={"Nomenclatura"}
                    checked={visibleTabNomenclatura}
                    onChange={handleTabNomenclatura}
                  />
                  <Divider
                    variant={isSmallScreen ? "fullWidth" : "inset"}
                    component="li"
                  />

                  <CertificadoListItem
                    img={InstrumentosImg}
                    primaryText={"Reporte de"}
                    secondaryText={"Instrumentos de Planificación"}
                    checked={visibleTabInstrumentos}
                    onChange={handleTabInstrumentos}
                  />
                  <Divider
                    variant={isSmallScreen ? "fullWidth" : "inset"}
                    component="li"
                  />

                  <CertificadoListItem
                    img={InundacionImg}
                    primaryText={"Certificado de"}
                    secondaryText={"Amenaza de Inundacion"}
                    checked={visibleTabInundacion}
                    onChange={handleTabInundacion}
                  />
                  <Divider
                    variant={isSmallScreen ? "fullWidth" : "inset"}
                    component="li"
                  />

                  <CertificadoListItem
                    img={RemocionImg}
                    primaryText={"Certificado de"}
                    secondaryText={"Amenaza de Remoción en Masa"}
                    checked={visibleTabRemocion}
                    onChange={handleTabRemocion}
                  />
                  <Divider
                    variant={isSmallScreen ? "fullWidth" : "inset"}
                    component="li"
                  />
                  <CertificadoListItem
                    img={ProteccionImg}
                    primaryText={"Certificado de"}
                    secondaryText={"Suelos de proteccion"}
                    checked={visibleTabSueloProt}
                    onChange={handleTabSueloProt}
                  />
                  <Divider
                    variant={isSmallScreen ? "fullWidth" : "inset"}
                    component="li"
                  />
                  <CertificadoListItem
                    img={RiesgoRemocionImg}
                    primaryText={"Certificado de"}
                    secondaryText={"Riesgo de Remocion en Masa"}
                    checked={visibleTabRiesgoRe}
                    onChange={handleTabRiesgoRemocion}
                  />
                  <CertificadoListItem
                    img={EspacioPublicoImg}
                    primaryText={"Certificado de"}
                    secondaryText={"Espacio Publico"}
                    checked={visibleTabEspacioPub}
                    onChange={handleTabEspacioPublico}
                  />
                  <CertificadoListItem
                    img={ClasificacionImg}
                    primaryText={"Certificado de"}
                    secondaryText={"Clasificacion de suelos"}
                    checked={visibleTabClasificacion}
                    onChange={handleTabClasificacionSuelos}
                  />
                </>
              )}
            </List>
          </Box>

          <Grid textAlign="center" style={{ marginTop: "1em" }}>
            <Typography fontSize={14} fontWeight="bold" pb={3}>
              Se generará(n){" "}
              <strong style={{ color: "green", fontSize: "18px" }}>
                {valueNumeroCertificados}
              </strong>{" "}
              certificado(s)
            </Typography>
            {/* <ReCAPTCHA
              ref={recaptchaRef}
              //    sitekey="6Lf5RPspAAAAAHFdgqYurmj6Pxhwk1TX_cC6msaX"
              sitekey={import.meta.env.VITE_CAPTCHA_SITEKEY}
              onChange={handleRecaptchaChange}
            /> */}
            <br />
            <Button
              variant="outlined"
              size="small"
              startIcon={<FileDownloadIcon sx={{ fontSize: '18px !important' }} />}
              onClick={verPrevisualizacion}
              /* disabled={!captchaSelected} */
              sx={{
                // 1. Vinculación limpia con tu paleta personalizada
                bgcolor: 'certificate.primary',
                color: '#ffffff', // Asegura el contraste del texto/icono
                mb: 4,

                // 2. Tipografía y espaciado profesional
                fontWeight: 600,
                textTransform: 'none', // Evita que todo salga en mayúsculas sostenidas si prefieres un look moderno
                letterSpacing: '0.3px',
                px: 4, // Más padding horizontal para que respire el texto
                py: 1.2,
                borderRadius: '8px', // Bordes ligeramente más modernos/suaves

                // 3. Sombras y transiciones
                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.2s ease-in-out',

                // 4. Comportamiento interactivo
                '&:hover': {
                  bgcolor: 'certificate.primary', // Mantiene la base
                  filter: 'brightness(0.9)', // Oscurece sutilmente de forma automática sin romper tu color
                  boxShadow: '0px 6px 14px rgba(0, 0, 0, 0.15)',
                },
                '&:active': {
                  transform: 'scale(0.98)', // Pequeño efecto de pulsación física al hacer clic
                }
              }}
            >
              Generar Certificados
            </Button>
          </Grid>
        </Grid>
        <Grid item xs={6} md={8}>
          <div>
            <Backdrop
              //  className={classes.backdrop}
              sx={{
                /*      display: "flex",
                bottom: "0",
                border: "1px solid red",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center", */
                backgroundColor: "#000000AA",
                zIndex: "2000000",
                /* height: "fit-content",
                width: "fit-content", */
              }}
              open={visibleProgress}
            >
              <Paper sx={{ padding: "1em" }}>
                <Grid item xs={12} p={1} textAlign="center">
                  {/* <CircularProgress color="inherit" /> */}
                  <CircularProgressWithLabel value={progress} color="inherit" />

                  {progress < 5 ? (
                    <Grid item xs={12} p={1}>
                      <Typography
                        fontSize={13}
                        fontWeight="bold"
                        color="primary"
                      >
                        Espere un momento...
                      </Typography>
                    </Grid>
                  ) : progress < 15 ? (
                    <Grid item xs={12} p={1}>
                      <Typography
                        fontSize={13}
                        fontWeight="bold"
                        color="primary"
                      >
                        Consultando palabra clave
                      </Typography>

                      <br />
                      <Typography
                        fontSize={13}
                        fontWeight="bold"
                        color="primary"
                      >
                        Espere un momento...
                      </Typography>
                    </Grid>
                  ) : progress < 25 ? (
                    <Grid item xs={12} p={1}>
                      <Typography
                        fontSize={13}
                        fontWeight="bold"
                        color="primary"
                      >
                        Consultando información del predio
                      </Typography>
                      <Typography
                        fontSize={13}
                        fontWeight="bold"
                        color="primary"
                      >
                        con Referencia Catastral {data.data._referencia}
                      </Typography>
                      <br />
                      <Typography
                        fontSize={13}
                        fontWeight="bold"
                        color="primary"
                      >
                        Espere un momento...
                      </Typography>
                    </Grid>
                  ) : progress < 60 ? (
                    <Grid item xs={12} p={1}>
                      <Typography
                        fontSize={13}
                        fontWeight="bold"
                        color="lightgreen"
                      >
                        Consultando información geográfica del predio
                      </Typography>
                      <Typography
                        fontSize={13}
                        fontWeight="bold"
                        color="lightgreen"
                      >
                        con Referencia Catastral {data.data._referencia}
                      </Typography>

                      <br />
                      <Typography
                        fontSize={13}
                        fontWeight="bold"
                        color="lightgreen"
                      >
                        Espere un momento...
                      </Typography>
                    </Grid>
                  ) : (
                    <Grid item xs={12} p={1}>
                      <Typography
                        fontSize={13}
                        fontWeight="bold"
                        color="lightgreen"
                      >
                        Generando {valueNumeroCertificados} certificado(s) del
                        predio
                      </Typography>
                      <Typography
                        fontSize={13}
                        fontWeight="bold"
                        color="lightgreen"
                      >
                        con Referencia Catastral {data.data._referencia}
                      </Typography>

                      <br />
                      <Typography
                        fontSize={13}
                        fontWeight="bold"
                        color="lightgreen"
                      >
                        Espere un momento...
                      </Typography>
                    </Grid>
                  )}
                </Grid>
              </Paper>
            </Backdrop>
          </div>

          <div className="container-fluid mt-1 mb-1">
            <div className="row justify-content-center margin">
              <div className="col-md-12 justify-content-center">
                <div>
                  <div className="card-body">
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1, // Espacio entre el icono y el texto
                        borderLeft: '4px solid',
                        borderColor: 'primary.main', // O 'certificate.primary'
                        pl: 1.5,
                        mb: 3
                      }}
                    >
                      <AssignmentIndOutlinedIcon
                        sx={{
                          fontSize: '20px', // Un tamaño equilibrado para la jerarquía del título
                          color: 'primary.main' // Mantiene la armonía con la línea de color
                        }}
                      />

                      <Typography
                        variant="subtitle1"
                        component="h6"
                        sx={{
                          fontWeight: 600,
                          color: 'text.primary',
                          textTransform: 'uppercase',
                          textAlign: 'left',
                          letterSpacing: '0.2px'
                        }}
                      >
                        Datos Básicos del Solicitante
                      </Typography>
                    </Box>

                    <Grid
                      container
                      rows={1}
                      columns={10}
                      direction="row"
                      spacing={2}
                      className={`${mediaQuerys.gridBasicData}`}
                    >
                      <Grid item xs={7}>
                        <TextField
                          id="outlined-controlled"
                          value={nombre}
                          onChange={handleChangeTextNombre}
                          label="Nombre"
                          required
                          fullWidth
                          disabled={!nombreEnabled}
                        />
                      </Grid>

                      <Grid item xs={3}>
                        <TextField
                          id="outlined-controlled"
                          value={numeroIdentificacion}
                          onChange={handleChangeTextNumeroIdentificacion}
                          label="Identificación"
                          required
                          fullWidth
                          disabled={!numeroIdentificacionEnabled}
                        />
                      </Grid>

                      <Grid item xs={4}>
                        <FormControl fullWidth>
                          <InputLabel id="demo-simple-select-standard-label">
                            Grupo Poblacional
                          </InputLabel>
                          <Select
                            value={grupoPoblacion}
                            label="negro?"
                            onChange={(e) => {
                              setGrupoPoblacion(e.target.value);
                            }}
                            sx={{ minWidth: 80 }}
                            fullWidth
                            disabled={!grupoPoblacionEnabled}
                          >
                            {constans.GRUPOS_POBLACIONALES.map((g) => (
                              <MenuItem key={g} value={g}>
                                {g}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>

                      <Grid item xs={3}>
                        <Tooltip
                          title="Ejemplo: Calle 12 54 23 AP 201"
                          arrow // El tooltip se muestra solo cuando el campo está enfocado
                          placement="top"
                        >
                          <TextField
                            id="direccion"
                            label="Dirección"
                            value={direccion}
                            onChange={handleChangeTextDireccion}
                            required
                            fullWidth
                            disabled={!direccionEnabled}
                          />
                        </Tooltip>
                      </Grid>

                      <Grid item xs={3}>
                        <TextField
                          id="outlined-controlled"
                          label="Correo electrónico"
                          placeholder="example@domain.com"
                          value={correo}
                          onChange={handleChangeTextCorreo}
                          required
                          type={"email"}
                          disabled={!correoEnabled}
                          fullWidth
                        />
                      </Grid>
                    </Grid>
                    {/* <div style={{ display: "flex", gap: "1em" }}>
                      <Typography fontSize={13} fontWeight="">
                        Tipos de poligonos de este predio:
                        {data.data._poligono[0] ? (
                          <b>{data.data._poligono.join(", ")}</b>
                        ) : (
                          " - "
                        )}
                      </Typography>

                      {data.data._poligono[0] && Object.keys(actividades) && (
                        <a
                          onClick={generateActividadesPDF}
                          color="primary.main"
                          style={{
                            //   color: "primary.main",
                            color: theme.palette.primary.main,
                            textDecoration: "underline",
                            textAlign: "center",
                            cursor: "pointer",

                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          Descargar listado de actividades
                        </a>
                      )}
                    </div> */}
                    <br />
                    <Box
                      display="flex"
                      alignItems="center"
                      flexWrap="wrap"
                      gap={2}
                      sx={{ mt: -1, mb: 2 }}
                    >
                      <Typography fontSize={13} color="text.secondary" display="flex" alignItems="center" gap={1}>
                        Tipos de polígonos del predio:
                        {data.data._poligono?.[0] ? (
                          <Box display="flex" gap={0.5} component="span">
                            {data.data._poligono.map((pol, index) => (
                              <Chip
                                key={index}
                                label={pol}
                                size="small"
                                variant="outlined"
                                color="primary"
                                sx={{
                                  fontWeight: 'bold',
                                  fontSize: '11px',
                                  height: '20px',
                                  backgroundColor: (theme) => `${theme.palette.primary.main}0A` // 4% de opacidad para un fondo sutil
                                }}
                              />
                            ))}
                          </Box>
                        ) : (
                          <Typography component="span" fontSize={13} fontWeight="bold" color="text.disabled">—</Typography>
                        )}
                      </Typography>

                      {data.data._poligono?.[0] && Object.keys(actividades || {}).length > 0 && (
                        <Link
                          component="button"
                          onClick={generateActividadesPDF}
                          variant="body2"
                          fontSize={13}
                          fontWeight="medium"
                          underline="hover"
                          display="flex"
                          alignItems="center"
                          gap={0.5}
                          sx={{
                            color: 'primary.main',
                            cursor: 'pointer',
                            border: 'none',
                            backgroundColor: 'transparent',
                            p: 0,
                            '&:hover': {
                              color: 'primary.dark',
                            }
                          }}
                        >
                          <DownloadIcon sx={{ fontSize: 16 }} />
                          Descargar listado de actividades
                        </Link>
                      )}
                    </Box>

                    {valueNumeroCertificados > 0 && (
                      <Typography
                        variant="subtitle2"
                        component="h6"
                        sx={{
                          fontWeight: 600,
                          color: 'text.secondary',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          fontSize: '0.75rem', // 12px
                          mb: 2,
                          textAlign: 'left'
                        }}
                      >
                        Ver Información de:
                      </Typography>
                    )}

                    {tipos.map((item, index) => {
                      return visibleTabUsos && item.id == 1 ? (
                        <>
                          <div
                            className="rc-accordion-card"
                            style={{ width: "100%" }}
                          >
                            <div className="rc-accordion-header">
                              <div
                                className={`rc-accordion-toggle p-3 ${activeAccordion === -1 ? "active" : ""
                                  }`}
                                onClick={() => handleToggle(-1)}
                              >
                                <h5 className="rc-accordion-title">
                                  Usos de Suelos
                                </h5>
                                <i className="fa fa-chevron-down rc-accordion-icon"></i>
                              </div>
                            </div>
                            <div
                              //ref={contentEl}
                              className={`rc-collapse ${activeAccordion === -1 ? "show" : ""
                                }`}
                              style={{
                                transition: "all 1s ease",
                                height:
                                  activeAccordion === -1
                                    ? "fit-content"
                                    : "0px",
                                WebkitTransition: "all 1s ease",
                                msTransition: "all 1s ease",

                                MozAnimation: "all 1s ease",

                                /*  contentEl.current != undefined
                    ? contentEl.current.scrollHeight
                    : "0px", */
                              }}
                            >
                              <div className="rc-accordion-body">
                                <Box sx={{ width: "100%" }}>
                                  {visiblePanelConsulta ? (
                                    <>
                                      <Box>
                                        <Grid item xs={12} p={2}>
                                          <Typography
                                            fontSize={14}
                                            fontWeight="bold"
                                          >
                                            Consulte certificado por palabra
                                            clave
                                          </Typography>

                                          <Paper
                                            className={`${mediaQuerys.paperScreenStyles}`}
                                            component="form"
                                            sx={{
                                              p: "2px 4px",
                                              display: "flex",
                                              alignItems: "center",
                                              width: 400,
                                            }}
                                          >
                                            <InputBase
                                              sx={{ ml: 1, flex: 1 }}
                                              value={valuePalabraClave}
                                              onChange={
                                                handleChangeTextPalabraClave
                                              }
                                              placeholder="Digite Palabra Clave"
                                              inputProps={{
                                                "aria-label":
                                                  "Digite palabra clave",
                                              }}
                                              helperText="Ejemplo_ primaria, Ferretería, Escuela..."
                                              onKeyDown={handleKeyDown}
                                            />

                                            <Divider
                                              sx={{ height: 28, m: 0.5 }}
                                              orientation="vertical"
                                            />
                                            <IconButton
                                              color="primary"
                                              sx={{ p: "10px" }}
                                              onClick={
                                                consultarActividadEconomica
                                              }
                                              aria-label="Consultar Actividad"
                                            >
                                              <SearchIcon />
                                              <Typography
                                                fontSize={12}
                                                fontWeight="bold"
                                              >
                                                Buscar
                                              </Typography>
                                            </IconButton>
                                          </Paper>
                                          <Typography
                                            fontSize={12}
                                            fontWeight="bold"
                                          >
                                            Ejemplo: Primaria, Ferretería,
                                            Escuela...{" "}
                                          </Typography>

                                          {/*   <Typography
                                            fontSize={14}
                                            fontWeight="bold"
                                          >
                                            Tipos de poligonos de este predio:{" "}
                                            <b>
                                              {data.data._poligono.join(", ")}
                                            </b>
                                           
                                          </Typography> */}
                                        </Grid>

                                        <ActividadesItem />
                                      </Box>
                                    </>
                                  ) : null}

                                  {visiblePanelPrevisualizacion ? (
                                    <Grid container spacing={1}>
                                      <Grid container>
                                        <Grid item xs={12} textAlign="right">
                                          <Button
                                            color="inherit"
                                            onClick={verConsultas}
                                            startIcon={<ArrowBackIcon />}
                                            sx={{ mr: 1 }}
                                          >
                                            Regresar a Consulta de Actividades
                                          </Button>
                                        </Grid>

                                        <Grid item xs={12} p={2}>
                                          <Typography
                                            fontSize={14}
                                            fontWeight="bold"
                                          >
                                            El predio en consulta presenta la
                                            siguiente normativa urbanística:
                                          </Typography>
                                        </Grid>

                                        <Grid
                                          item
                                          xs={12}
                                          p={2}
                                        //className={`${mediaQuerys.listUso}`}
                                        >
                                          <Grid
                                            className={`${mediaQuerys.listUso}`}
                                            container
                                            xs={20}
                                            p={0}
                                            direction={"row"}
                                            sx={{
                                              width: "100%",
                                              bgcolor: `${"grey.200"}`,
                                              borderRadius: "8px",
                                            }}
                                          >
                                            <Grid item xs={4}>
                                              <ListItem sx={{}}>
                                                <ListItemAvatar
                                                  sx={{
                                                    width: "fit-content",
                                                    minWidth: "0px",
                                                    padding: ".3em",
                                                  }}
                                                >
                                                  <Avatar
                                                    sx={{
                                                      width: "fit-content",
                                                      height: "fit-content",
                                                    }}
                                                  >
                                                    <PlaceIcon
                                                      sx={{ width: "60%" }}
                                                    />
                                                  </Avatar>
                                                </ListItemAvatar>
                                                <ListItemText
                                                  primary={
                                                    <>
                                                      <strong
                                                        style={{
                                                          fontSize: "12px",
                                                        }}
                                                      >
                                                        Dirección Predio
                                                      </strong>
                                                    </>
                                                  }
                                                  secondary={
                                                    data.data._direccion
                                                  }
                                                />
                                              </ListItem>
                                            </Grid>
                                            <Grid item xs={6}>
                                              <ListItem sx={{}}>
                                                <ListItemAvatar
                                                  sx={{
                                                    width: "fit-content",
                                                    minWidth: "0px",
                                                    padding: ".3em",
                                                  }}
                                                >
                                                  <Avatar
                                                    sx={{
                                                      width: "fit-content",
                                                      height: "fit-content",
                                                    }}
                                                  >
                                                    <HomeIcon
                                                      sx={{ width: "60%" }}
                                                    />
                                                  </Avatar>
                                                </ListItemAvatar>
                                                <ListItemText
                                                  sx={{
                                                    width: "fit-content",
                                                    lineBreak: "auto",
                                                  }}
                                                  primary={
                                                    <>
                                                      <strong
                                                        style={{
                                                          fontSize: "12px",
                                                        }}
                                                      >
                                                        Referencia Catastral
                                                      </strong>
                                                    </>
                                                  }
                                                  secondary={
                                                    data.data._referencia
                                                  }
                                                />
                                              </ListItem>
                                            </Grid>
                                            <Grid item xs={4}>
                                              <ListItem>
                                                <ListItemAvatar
                                                  sx={{
                                                    width: "fit-content",
                                                    minWidth: "0px",
                                                    padding: ".3em",
                                                  }}
                                                >
                                                  <Avatar
                                                    sx={{
                                                      width: "fit-content",
                                                      height: "fit-content",
                                                    }}
                                                  >
                                                    <StreetviewIcon
                                                      sx={{ width: "60%" }}
                                                    />
                                                  </Avatar>
                                                </ListItemAvatar>
                                                <ListItemText
                                                  primary={
                                                    <>
                                                      <strong
                                                        style={{
                                                          fontSize: "12px",
                                                        }}
                                                      >
                                                        Barrio
                                                      </strong>
                                                    </>
                                                  }
                                                  secondary={data.data._barrio}
                                                />
                                              </ListItem>
                                            </Grid>
                                            <Grid item xs={4}>
                                              <ListItem>
                                                <ListItemAvatar
                                                  sx={{
                                                    width: "fit-content",
                                                    minWidth: "0px",
                                                    padding: ".3em",
                                                  }}
                                                >
                                                  <Avatar
                                                    sx={{
                                                      width: "fit-content",
                                                      height: "fit-content",
                                                    }}
                                                  >
                                                    <MapsHomeWorkIcon
                                                      sx={{ width: "60%" }}
                                                    />
                                                  </Avatar>
                                                </ListItemAvatar>
                                                <ListItemText
                                                  primary={
                                                    <>
                                                      <strong
                                                        style={{
                                                          fontSize: "12px",
                                                        }}
                                                      >
                                                        Pieza Urbana
                                                      </strong>
                                                    </>
                                                  }
                                                  secondary={
                                                    data.data._piezaUrbana
                                                  }
                                                />
                                              </ListItem>
                                            </Grid>
                                            <Grid item xs={4}>
                                              <ListItem>
                                                <ListItemAvatar
                                                  sx={{
                                                    width: "fit-content",
                                                    minWidth: "0px",
                                                    padding: ".3em",
                                                  }}
                                                >
                                                  <Avatar
                                                    sx={{
                                                      width: "fit-content",
                                                      height: "fit-content",
                                                    }}
                                                  >
                                                    <MapIcon
                                                      sx={{ width: "60%" }}
                                                    />
                                                  </Avatar>
                                                </ListItemAvatar>
                                                <ListItemText
                                                  primary={
                                                    <>
                                                      <strong
                                                        style={{
                                                          fontSize: "12px",
                                                        }}
                                                      >
                                                        Polígono Normativo
                                                      </strong>
                                                    </>
                                                  }
                                                  secondary={
                                                    poligonoUsos.join(", ") ||
                                                    [
                                                      ...data.data._poligono,
                                                    ].join(", ")
                                                  }
                                                />
                                              </ListItem>
                                            </Grid>
                                          </Grid>
                                        </Grid>

                                        {visibleInfoPrevisualizacion ? (
                                          <Grid item xs={12} p={0}>
                                            <Grid
                                              className={`${mediaQuerys.tableUso}`}
                                              item
                                              xs
                                              container
                                              direction="column"
                                              spacing={2}
                                            >
                                              <Grid item xs>
                                                <TableContainer
                                                  component={Paper}
                                                >
                                                  <Table
                                                    sx={{ border: 0 }}
                                                    aria-label="simple table"
                                                  >
                                                    <TableHead>
                                                      <TableRow>
                                                        <StyledTableCell align="center">
                                                          {tituloGrupo}
                                                        </StyledTableCell>
                                                        <StyledTableCell align="center">
                                                          {tituloSubgrupo}
                                                        </StyledTableCell>
                                                        <StyledTableCell align="center">
                                                          Descripción de la
                                                          Actividad Económica
                                                        </StyledTableCell>
                                                      </TableRow>
                                                    </TableHead>
                                                    <TableBody>
                                                      <TableRow
                                                        key={grupo}
                                                        sx={{
                                                          "&:last-child td, &:last-child th":
                                                            { border: 0 },
                                                        }}
                                                      >
                                                        <TableCell align="center">
                                                          {grupo}
                                                        </TableCell>
                                                        <TableCell align="center">
                                                          {subgrupo}
                                                        </TableCell>
                                                        <TableCell align="left">
                                                          {descripcionActividad}
                                                        </TableCell>
                                                      </TableRow>
                                                    </TableBody>
                                                  </Table>
                                                </TableContainer>
                                              </Grid>

                                              <Grid item>
                                                {tituloSubgrupo ==
                                                  "Subgrupo" ? (
                                                  <TableContainer
                                                    component={Paper}
                                                  >
                                                    <Table aria-label="simple table">
                                                      <TableHead>
                                                        <TableRow>
                                                          <StyledTableCell align="center">
                                                            Escala
                                                          </StyledTableCell>
                                                          <StyledTableCell align="center">
                                                            Área Min. de
                                                            Construcción
                                                          </StyledTableCell>
                                                          <StyledTableCell align="center">
                                                            Área Max. de
                                                            Construcción
                                                          </StyledTableCell>
                                                          <StyledTableCell align="center">
                                                            Concepto
                                                          </StyledTableCell>
                                                        </TableRow>
                                                      </TableHead>
                                                      <TableBody>
                                                        {listaEscalas.map(
                                                          (row) => (
                                                            <TableRow
                                                              key={row.escala}
                                                              sx={{
                                                                "&:last-child td, &:last-child th":
                                                                {
                                                                  border: 0,
                                                                },
                                                              }}
                                                            >
                                                              <TableCell align="center">
                                                                {row.escala}
                                                              </TableCell>
                                                              <TableCell align="center">
                                                                {row.areaMin}
                                                              </TableCell>
                                                              <TableCell align="center">
                                                                {row.areaMax}
                                                              </TableCell>
                                                              <TableCell align="center">
                                                                {row.concepto}
                                                              </TableCell>
                                                            </TableRow>
                                                          ),
                                                        )}
                                                      </TableBody>
                                                    </Table>
                                                  </TableContainer>
                                                ) : null}

                                                {tituloSubgrupo == "Concepto" &&
                                                  listaEscalas.length > 0 ? (
                                                  <TableContainer
                                                    component={Paper}
                                                  >
                                                    <Table aria-label="simple table">
                                                      <TableHead>
                                                        <TableRow>
                                                          <StyledTableCell align="center">
                                                            Escala
                                                          </StyledTableCell>
                                                          <StyledTableCell align="center">
                                                            Área Max. de
                                                            Construcción
                                                          </StyledTableCell>
                                                          <StyledTableCell align="center">
                                                            Condiciones
                                                          </StyledTableCell>
                                                        </TableRow>
                                                      </TableHead>
                                                      <TableBody>
                                                        {listaEscalas.map(
                                                          (row) => (
                                                            <TableRow
                                                              key={row.escala}
                                                              sx={{
                                                                "&:last-child td, &:last-child th":
                                                                {
                                                                  border: 0,
                                                                },
                                                              }}
                                                            >
                                                              <TableCell align="center">
                                                                {row.escala}
                                                              </TableCell>
                                                              <TableCell align="center">
                                                                {row.areaMax}
                                                              </TableCell>
                                                              <TableCell align="center">
                                                                {row.concepto}
                                                              </TableCell>
                                                            </TableRow>
                                                          ),
                                                        )}
                                                      </TableBody>
                                                    </Table>
                                                  </TableContainer>
                                                ) : null}
                                              </Grid>
                                            </Grid>
                                          </Grid>
                                        ) : null}
                                      </Grid>
                                    </Grid>
                                  ) : null}

                                  <ErrorTecnico
                                    handleOpenAlertError={handleOpenAlertError}
                                    handleSetFormulario={handleSetFormulario}
                                    formulario="USO DE SUELO"
                                  />
                                </Box>
                              </div>
                            </div>
                          </div>
                        </>
                      ) : visibleTabEdificabilidad && item.id == 2 ? (
                        <AccordionItem
                          key={index}
                          active={activeAccordion}
                          handleToggle={handleToggle}
                          faq={item}
                          datosPredio={{ ...data, edificabilidadPEMP }}
                          listaEdificabilidadBasica={listaEdificabilidadBasica}
                          listaEdificabilidadMaxima={listaEdificabilidadMaxima}
                          listaEdificabilidades={listaEdificabilidades}
                          handleOpenAlertError={handleOpenAlertError}
                          handleSetFormulario={handleSetFormulario}
                        />
                      ) : visibleTabAlineamiento && item.id == 3 ? (
                        <AccordionItem
                          key={index}
                          active={activeAccordion}
                          handleToggle={handleToggle}
                          faq={item}
                          datosPredio={data}
                          listaEdificabilidadBasica={listaEdificabilidadBasica}
                          listaEdificabilidadMaxima={listaEdificabilidadMaxima}
                          listaEdificabilidades={listaEdificabilidades}
                          handleOpenAlertError={handleOpenAlertError}
                          handleSetFormulario={handleSetFormulario}
                          setAlineamientoData={setAlineamientoData}
                        />
                      ) : visibleTabEstratificacion && item.id == 4 ? (
                        <AccordionItem
                          key={index}
                          active={activeAccordion}
                          handleToggle={handleToggle}
                          faq={item}
                          datosPredio={data}
                          listaEdificabilidadBasica={listaEdificabilidadBasica}
                          listaEdificabilidadMaxima={listaEdificabilidadMaxima}
                          listaEdificabilidades={listaEdificabilidades}
                          handleOpenAlertError={handleOpenAlertError}
                          handleSetFormulario={handleSetFormulario}
                        />
                      ) : visibleTabNomenclatura && item.id == 5 ? (
                        <AccordionItem
                          key={index}
                          active={activeAccordion}
                          handleToggle={handleToggle}
                          faq={item}
                          datosPredio={data}
                          listaEdificabilidadBasica={listaEdificabilidadBasica}
                          listaEdificabilidadMaxima={listaEdificabilidadMaxima}
                          listaEdificabilidades={listaEdificabilidades}
                          handleOpenAlertError={handleOpenAlertError}
                          handleSetFormulario={handleSetFormulario}
                        />
                      ) : visibleTabInstrumentos && item.id == 6 ? (
                        <AccordionItem
                          key={index}
                          active={activeAccordion}
                          handleToggle={handleToggle}
                          faq={item}
                          datosPredio={data}
                          listaEdificabilidadBasica={listaEdificabilidadBasica}
                          listaEdificabilidadMaxima={listaEdificabilidadMaxima}
                          listaEdificabilidades={listaEdificabilidades}
                          handleOpenAlertError={handleOpenAlertError}
                          handleSetFormulario={handleSetFormulario}
                        />
                      ) : visibleTabInundacion && item.id == 7 ? (
                        <AccordionItem
                          key={index}
                          active={activeAccordion}
                          handleToggle={handleToggle}
                          faq={item}
                          datosPredio={data}
                          listaEdificabilidadBasica={listaEdificabilidadBasica}
                          listaEdificabilidadMaxima={listaEdificabilidadMaxima}
                          listaEdificabilidades={listaEdificabilidades}
                          handleOpenAlertError={handleOpenAlertError}
                          handleSetFormulario={handleSetFormulario}
                        />
                      ) : visibleTabRemocion && item.id == 8 ? (
                        <AccordionItem
                          key={index}
                          active={activeAccordion}
                          handleToggle={handleToggle}
                          faq={item}
                          datosPredio={data}
                          listaEdificabilidadBasica={listaEdificabilidadBasica}
                          listaEdificabilidadMaxima={listaEdificabilidadMaxima}
                          listaEdificabilidades={listaEdificabilidades}
                          handleOpenAlertError={handleOpenAlertError}
                          handleSetFormulario={handleSetFormulario}
                        />
                      ) : visibleTabSueloProt && item.id == 9 ? (
                        <>
                          <div
                            className="rc-accordion-card"
                            style={{ width: "100%" }}
                          >
                            <div className="rc-accordion-header">
                              <div className={`rc-accordion-toggle p-3`}>
                                <h5 className="rc-accordion-title">
                                  Este predio se encuentra en{" "}
                                  <b> Suelo de protección</b>
                                </h5>
                              </div>
                            </div>
                            <div
                              className={`rc-collapse show`}
                              style={{
                                height: "0px",
                              }}
                            >
                              <div className="rc-accordion-body"></div>
                            </div>
                          </div>
                        </>
                      ) : visibleTabRiesgoRe && item.id == 10 ? (
                        <AccordionItem
                          key={index}
                          active={activeAccordion}
                          handleToggle={handleToggle}
                          faq={item}
                          datosPredio={data}
                          listaEdificabilidadBasica={listaEdificabilidadBasica}
                          listaEdificabilidadMaxima={listaEdificabilidadMaxima}
                          listaEdificabilidades={listaEdificabilidades}
                          handleOpenAlertError={handleOpenAlertError}
                          handleSetFormulario={handleSetFormulario}
                        />
                      ) : visibleTabEspacioPub && item.id == 11 ? (
                        <>
                          <div
                            className="rc-accordion-card"
                            style={{ width: "100%" }}
                          >
                            <div className="rc-accordion-header">
                              <div className={`rc-accordion-toggle p-3`}>
                                <h5 className="rc-accordion-title">
                                  Este predio se encuentra en{" "}
                                  <b>Espacio Público</b>
                                </h5>
                              </div>
                            </div>
                            <div
                              className={`rc-collapse show`}
                              style={{
                                height: "0px",
                              }}
                            >
                              <div className="rc-accordion-body"></div>
                            </div>
                          </div>
                        </>
                      ) : visibleTabClasificacion && item.id == 12 ? (
                        <>
                          <div
                            className="rc-accordion-card"
                            style={{ width: "100%" }}
                          >
                            <div className="rc-accordion-header">
                              <div className={`rc-accordion-toggle p-3`}>
                                <h5 className="rc-accordion-title">
                                  Este predio se encuentra en{" "}
                                  <b>
                                    {
                                      data.data._clasificacion
                                        .map((c) => c.attributes.clasificac)
                                        .join(" y ")

                                      /* data.data._clasificacion[0].attributes
                                        .clasificac */
                                    }
                                  </b>
                                </h5>
                              </div>
                            </div>
                            <div
                              className={`rc-collapse show`}
                              style={{
                                height: "0px",
                              }}
                            >
                              <div className="rc-accordion-body"></div>
                            </div>
                          </div>
                        </>
                      ) : null;
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Alert */}
            <BootstrapDialog
              open={openAlert}
              TransitionComponent={Transition}
              keepMounted
              onClose={handleCloseAlert}
              aria-describedby="alert-dialog-slide-description"
              aria-labelledby="customized-dialog-title"
            /* PaperProps={{
          style: {
            backgroundColor: `${colorAlert}`,
          },
        }} */
            >
              <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "start",
                    alignItems: "center",
                    gap: ".5em",
                  }}
                >
                  {titleAlert.includes("!") && (
                    <WarningAmberIcon color="warning" />
                  )}

                  {titleAlert.includes("Error") && <ErrorIcon color="error" />}
                  {titleAlert}
                </div>
              </DialogTitle>
              <DialogContent dividers>
                {msgAlert}

                {visibleLinkSolicitud ? (
                  <strong>
                    <Link
                      href="https://www.barranquilla.gov.co/atencion-al-ciudadano/pqrsd"
                      target="_blank"
                      rel="noopener"
                    >
                      Haga su solicitud aquí.
                    </Link>
                  </strong>
                ) : null}
              </DialogContent>
              <DialogActions>
                <Button autoFocus onClick={handleCloseAlert}>
                  Aceptar
                </Button>
              </DialogActions>
            </BootstrapDialog>

            {/* Alert */}
            <Dialog
              open={openAlertError}
              TransitionComponent={Transition}
              keepMounted
              onClose={handleCloseAlertError}
              aria-describedby="alert-dialog-slide-description"
              PaperProps={{
                style: {
                  backgroundColor: "#fff",
                  zIndex: "2",
                },
              }}
            >
              <DialogTitle>Reportar Error Técnico</DialogTitle>
              <DialogContent>
                <Dialog
                  open={errorTecnicoOpen}
                  TransitionComponent={Transition}
                  keepMounted
                >
                  <DialogTitle>Error!</DialogTitle>
                  <DialogContent>
                    Seleccione una de las opciones anteriores.
                  </DialogContent>
                  <DialogActions>
                    <Button onClick={() => setErrorTecnicoOpen(false)}>
                      Cerrar
                    </Button>
                  </DialogActions>
                </Dialog>

                <Grid item xs={12} p={1} textAlign="left">
                  <Grid container spacing={2} pt={2} pb={2} px={2}>
                    <Typography
                      fontSize={12}
                      fontWeight="bold"
                      color="black"
                      paddingBottom="20px"
                      paddingTop="10px"
                    >
                      Si el predio consultado presenta inconsistencias en la
                      información mostrada de {valueFormulario} reportelo a
                      continuación, puede radicar un PQRSD si su petición no se
                      encuentra en ninguna de las siguientes opciones:
                      <Typography fontSize={12} color="gray">
                        (Tenga en cuenta diligenciar un correo electrónico
                        existente para poder tener un contacto efectivo)
                      </Typography>
                    </Typography>

                    <RadioGroup
                      aria-labelledby="demo-controlled-radio-buttons-group"
                      name="controlled-radio-buttons-group"
                      value={valueErrorTecnico}
                      onChange={handleChangeErrorTecnico}
                    >
                      {itemsErrorTecnico.map((i) => {
                        return (
                          <>
                            <FormControlLabel
                              value={i}
                              control={<Radio />}
                              label={i}
                            />
                          </>
                        );
                      })}

                      {/*       <FormControlLabel
                        value="Error geográfico"
                        control={<Radio />}
                        label="Error geográfico"
                      />
                      <FormControlLabel
                        value="Error en datos básicos del predio"
                        control={<Radio />}
                        label="Error en datos básicos del predio"
                      />
                      <FormControlLabel
                        value="Error en datos temáticos del certificado"
                        control={<Radio />}
                        label="Error en datos temáticos del certificado"
                      />
                      <FormControlLabel
                        value="Los datos salen en blanco"
                        control={<Radio />}
                        label="Los datos salen en blanco"
                      /> */}
                    </RadioGroup>
                  </Grid>

                  <Grid item xs={12} p={1}>
                    <Button
                      sx={{
                        bgcolor: `${"certificate.primary"}`,
                        textAlign: "right",
                      }}
                      variant="contained"
                      size="large"
                      fullWidth
                      startIcon={<SaveIcon />}
                      onClick={enviarErrorTecnico}
                    >
                      Reportar Error Técnico
                    </Button>
                  </Grid>
                </Grid>
              </DialogContent>
              <DialogActions>
                <Button onClick={handleCloseAlertError}>Cerrar</Button>
              </DialogActions>
            </Dialog>
          </div>
        </Grid>
      </Grid>
    </Box>
  );
};
