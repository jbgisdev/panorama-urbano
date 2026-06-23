import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { useEffect, useState } from "react";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Radio from "@mui/material/Radio";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Divider from "@mui/material/Divider";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import ListItemButton from "@mui/material/ListItemButton";
import { GlobalVars, seleccionarDirecciones } from "../../../layouts/map/index";
import { Checkbox, FormControlLabel, Typography, Paper, Stack } from "@mui/material";
import PlaceIcon from "@mui/icons-material/Place";
import ReactLoading from "react-loading";
//import { Transition } from "../../global/utils/Transition";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { constans } from "../../../global";

import { useMediaQuery } from "@mui/material";
import fetchWithAuth from "../../../global/utils/refreshToken";
import { loadModules } from "esri-loader";
import ConfirmDialog from "../../../global/utils/ConfirmDialog";
import getArcGISToken from "../../../global/authToken";
import useAuthStore from "../../../global/store/authStore";
import { Transition } from "../../../global/utils/Transition";

const letras = [
  "",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

const style = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "start",
  position: "relative",
  //  top: "50%",
  //left: "50%",
  //transform: "translate(-50%, -50%)",
  maxWidth: "lg",
  maxHeight: "lg",
  height: { lg: "90%", xs: "90%" },
  //width: { lg: "80%", xs: "90%" },
  //width: "100vh",
  //height: "80vh",
  bgcolor: "background.paper",

  boxShadow: 24,
  p: 4,
};

export const EditNomenclatura = ({
  open,
  setOpen,
  dataDireccion,
  direccionVieja,
  referencia,
  geometria,
  attributes,
  onUpdate,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const user = useAuthStore((state) => state.user);
  /* Location component */

  const [viaPrimaria, setViaPrimaria] = useState("");
  const [numeroViaPrimaria, setNumeroViaPrimaria] = useState("");
  const [letraViaPrimaria, setLetraViaPrimaria] = useState("");
  const [numeroViaSecundaria, setNumeroViaSecundaria] = useState("");
  const [numeroLetraViaPrincipal, setNumero2ViaSecundaria] = useState(" ");
  const [letraViaSecundaria, setLetraViaSecundaria] = useState("");
  const [numeroViaGeneradora, setNumeroViaGeneradora] = useState(" ");
  const [complemento, setComplemento] = useState("");
  const [direccionCompleta, setDireccionCompleta] = useState(dataDireccion);
  const [listaDirecciones, setListaDirecciones] = useState([]);
  const [radioSelectedValue, setRadioSelectedValue] = useState("");

  const [sufijoValue, setSufijoValue] = useState("");
  const [sufijo2Value, setSufijo2Value] = useState("");

  var direccionConsulta = [];
  const [direccionConsultaState, setDireccionConsultaState] = useState([]);

  const [existeConsulta, setExisteConsulta] = useState(false);
  const [debouncedValues, setDebouncedValues] = useState({});

  const [observaciones, setObservaciones] = useState("");
  const [resolucion, setResolucion] = useState("");
  const [tipoCaso, setTipoCaso] = useState("");
  const isMobile = useMediaQuery("(max-width:599px)"); // Detecta XS

  let direccionSinEspacio = [];

  useEffect(() => {
    const handler = setTimeout(() => {
      // Actualizar el estado con todos los valores después del debounce
      setDebouncedValues({
        // viaPrimaria,
        numeroViaPrimaria,
        letraViaPrimaria,
        numeroViaSecundaria,
        numeroLetraViaPrincipal,
        sufijoValue,
        letraViaSecundaria,
        numeroViaGeneradora,
        sufijo2Value,
        complemento,
      });
    }, 2000);

    return () => {
      clearTimeout(handler);
    };
  }, [
    //  viaPrimaria,
    numeroViaPrimaria,
    letraViaPrimaria,
    numeroViaSecundaria,
    numeroLetraViaPrincipal,
    sufijoValue,
    letraViaSecundaria,
    numeroViaGeneradora,
    sufijo2Value,
    complemento,
  ]);

  const updateConsulta = () => {
    direccionConsulta = [
      viaPrimaria,
      numeroViaPrimaria,
      letraViaPrimaria,
      numeroLetraViaPrincipal,
      sufijoValue,
      numeroViaSecundaria,
      letraViaSecundaria,
      numeroViaGeneradora,
      sufijo2Value,
      complemento,
    ];
  };

  const formatDireccion = () => {
    // Aseguramos que existan datos en el estado
    if (!direccionConsultaState || direccionConsultaState.length === 0) return '';

    // Función auxiliar para limpiar y estandarizar textos de los inputs
    const val = (index) => {
      const item = direccionConsultaState[index];
      return (item !== undefined && item !== null) ? item.toString().trim() : '';
    };

    // 1. EXTRAER COMPONENTES POR SU ROL ESTRUCTURAL EN EL FORMULARIO
    const viaPrincipal = val(0); // Calle, Carrera
    const numViaPrincipal = val(1); // 27, 24
    const letraViaPrincipal = val(2); // C, B
    const numLetraPrincipal = val(3); // 1
    const sufijoPrincipal = val(4); // Bis, SUR

    // Dependiendo de si tu array tiene 7 o 10 posiciones, adaptamos dinámicamente los índices:
    // Si la placa está en la posición 6 significa que es un array corto (sin modificadores en la generadora)
    const esArrayCorto = direccionConsultaState.length <= 7 && val(5) !== '' && val(6) !== '';

    const numViaGeneradora = esArrayCorto ? val(5) : val(5);
    const letraViaGeneradora = esArrayCorto ? '' : val(6); // A
    const numLetraGeneradora = esArrayCorto ? '' : val(7); // 1
    const sufijoGeneradora = esArrayCorto ? '' : val(8); // Bis
    const placa = esArrayCorto ? val(6) : val(9); // 19

    // 2. CONSTRUIR EL BLOQUE DE LA VÍA PRINCIPAL (Ej: "Calle 27C1 Bis")
    let partePrincipal = viaPrincipal;
    if (numViaPrincipal) partePrincipal += ` ${numViaPrincipal}`;
    if (letraViaPrincipal) partePrincipal += `${letraViaPrincipal.toUpperCase()}`;
    if (numLetraPrincipal) partePrincipal += `${numLetraPrincipal}`;
    if (sufijoPrincipal) partePrincipal += ` ${sufijoPrincipal.toUpperCase()}`;

    // 3. CONSTRUIR EL BLOQUE DE LA VÍA GENERADORA Y PLACA (Ej: "4A1 - 19")
    let parteGeneradora = '';
    if (numViaGeneradora) parteGeneradora += `${numViaGeneradora}`;
    if (letraViaGeneradora) parteGeneradora += `${letraViaGeneradora.toUpperCase()}`;
    if (numLetraGeneradora) parteGeneradora += `${numLetraGeneradora}`;
    if (sufijoGeneradora) parteGeneradora += ` ${sufijoGeneradora.toUpperCase()}`;

    if (placa) {
      // Agrega el guion de separación reglamentario antes de la placa
      parteGeneradora += parteGeneradora ? ` ${placa}` : placa;
    }

    // 4. UNIÓN FINAL CON EL SÍMBOLO "#"
    if (partePrincipal && parteGeneradora) {
      return `${partePrincipal} ${parteGeneradora}`;
    }

    return partePrincipal || parteGeneradora;
  };

  const formatDireccion_old = () => {
    const partes = direccionConsultaState.filter(p => p !== undefined && p !== null && p !== '');
    console.log("partes", partes);
    console.log("direccionConsultaState", direccionConsultaState);


    if (partes.length === 0) return '';

    let resultado = partes[0].toString().trim();

    for (let i = 1; i < partes.length; i++) {
      const actual = partes[i].toString().trim();
      const anterior = partes[i - 1].toString().trim();

      // REGLA 1: Es una letra sola que va después de un número (Ej: 13 -> C)
      const esLetraSola = /^[A-Z]$/i.test(actual);
      const anteriorEsNumero = /^\d+$/.test(anterior);
      const mapeoLetraNumero = esLetraSola && anteriorEsNumero;

      // REGLA 2: Es un número modificador de un solo dígito que va después de una letra (Ej: C -> 1)
      const esNumeroModificador = /^\d$/.test(actual);
      const anteriorEsLetra = /^[A-Z]$/i.test(anterior);
      const mapeoNumeroLetra = esNumeroModificador && anteriorEsLetra;

      if (mapeoLetraNumero || mapeoNumeroLetra) {
        resultado += actual.toUpperCase(); // Se pega sin espacio (Ej: 13C o C1)
      } else {
        resultado += " " + actual; // Espacio normal para componentes principales (Ej: entre 13C1 y 84B1)
      }
    }

    return resultado;
  };

  const formatDireccionOld = () => {
    // 1. Limpiamos y aseguramos que tenemos strings válidos
    const partes = direccionConsultaState.filter(p => p !== undefined && p !== null && p !== '');

    if (partes.length === 0) return '';

    // 2. Iniciamos con el primer elemento
    let resultado = partes[0].toString();

    for (let i = 1; i < partes.length; i++) {
      const actual = partes[i].toString().trim();
      const anterior = partes[i - 1].toString().trim();

      // REGLA DE EXCELENCIA:
      // Solo unimos SIN ESPACIO si el actual es una LETRA sola (A, B, C...)
      // Y el anterior era un NÚMERO.
      const esLetraSola = /^[A-Z]$/i.test(actual);
      const anteriorEsNumero = /^\d+$/.test(anterior);

      if (esLetraSola && anteriorEsNumero) {
        resultado += actual.toUpperCase(); // Se pega (ej: 27C)
      } else {
        resultado += " " + actual; // Espacio normal para todo lo demás
      }
    }

    return resultado;
  };



  useEffect(() => {
    if (Object.keys(debouncedValues).length > 0) {
      // Coloca tu lógica de búsqueda aquí
      let direccion = formatDireccion();
      // listarDirecciones(direccion);
    }
  }, [debouncedValues]);

  useEffect(() => {
    limpiar();
  }, []);

  const limpiar = () => {
    setViaPrimaria("");
    setNumeroViaPrimaria("");
    setLetraViaPrimaria("");
    setNumeroViaSecundaria("");
    setLetraViaSecundaria("");
    setComplemento("");
    //setListaDirecciones([ { attributes: { OBJECTID_1: 1,  Direccion: "hola", Codigo: 'hola' } },]);
    setListaDirecciones([]);

    setRadioSelectedValue("");
    setNumeroViaGeneradora("");
    setNumero2ViaSecundaria("");
    setExisteConsulta(false);
    setSufijoValue("");
    setSufijo2Value("");
    setDireccionConsultaState([]);
  };

  const isDireccionVacia = () => {
    const empty = (element, _, __) => element.length === 0;
    return [
      viaPrimaria,
      numeroViaPrimaria,
      letraViaPrimaria,
      numeroViaSecundaria,
      letraViaSecundaria,
      complemento,
    ].every(empty);
  };

  const actualizarDireccionConsulta = (index, newValue) => {
    setDireccionConsultaState((prevState) => {
      // Crear una copia del estado anterior
      const updatedArray = [...prevState];
      // Actualizar el valor en el índice especificado
      updatedArray[index] = newValue;
      // Retornar el nuevo array
      return updatedArray;
    });
  };

  const setValueDireccion = () => {
    let dataDireccion = {
      viaPrimaria: viaPrimaria,
      numeroViaPrimaria: numeroViaPrimaria,
      letraViaPrimaria: letraViaPrimaria,
      numeroLetraViaPrincipal: numeroLetraViaPrincipal,
      surChecked: sufijoValue,
      numeroViaSecundaria: numeroViaSecundaria,
      letraViaSecundaria: letraViaSecundaria,
      numeroViaGeneradora: numeroViaGeneradora,
      sur2Checked: sufijo2Value,
      complemento: complemento,
      ref: radioSelectedValue[2],
    };
    /* props.setDataDireccion(dataDireccion);
    props.setValorDireccion(radioSelectedValue[0]);
    props.closeDireccion(false); */

    let direccion = formatDireccion();

    /*   console.log(
      "Requeridos",
      "numeroViaPrimaria",
      numeroViaPrimaria,
      "numeroViaSecundaria",
      numeroViaSecundaria,
    ); */

    console.log("DIRECCION", direccion, observaciones, resolucion);

    if (!resolucion) {
      setError("Falta el campo Resolucion.");
      setOpenConfirm(false);
      return;
    }
    if (!tipoCaso) {
      setError("Falta el campo tipo de caso.");
      setOpenConfirm(false);
      return;
    }

    saveEditNomenclatura(direccion);

    //    setOpen(false);
  };

  const validacionNumeroVias = () => {
    return [viaPrimaria, numeroViaPrimaria, numeroViaSecundaria].every(
      (n) => n.length > 0 || n.trim().length > 0,
    );
  };

  /*  function listarDirecciones(direccion) {
    const validate = (array) => {
      const filled = (element, _, __) =>
        element !== "" && element !== undefined;

      const dir = [...array];
      const remain = dir.splice(2);

      return array.every(filled) && remain.some(filled);
    };

    const dir = direccion
      .replace("undefined", "")
      .replace("undefined", "")
      .trim();

    if (validate(direccionConsultaState) || dir.length >= 11) {
      setExisteConsulta(true);

      seleccionarDirecciones(dir, direccionSinEspacio, function (result) {
        setListaDirecciones(result.data);
        setExisteConsulta(false);
      });
    }
  } */

  const handleChangeViaPrimaria = (event) => {
    limpiar();
    setListaDirecciones([]);
    setViaPrimaria(event.target.value);
    actualizarDireccionConsulta(0, event.target.value);
  };

  const handleChangeTextNumeroViaPrimaria = (event) => {
    if (event.target.value.length < 4) {
      setNumeroViaPrimaria(event.target.value);

      updateConsulta();

      actualizarDireccionConsulta(1, event.target.value);

      let direccion = formatDireccion();
    }
  };

  const handleChangeLetraViaPrimaria = (event) => {
    setLetraViaPrimaria(event.target.value);

    updateConsulta();

    if (event.target.value == "-") {
      setLetraViaPrimaria("");
      setNumero2ViaSecundaria("");

      actualizarDireccionConsulta(2, "");
      actualizarDireccionConsulta(3, "");
    } else {
      actualizarDireccionConsulta(2, event.target.value);
    }

    let direccion = formatDireccion();
  };

  const handleChangeTextNumero2ViaSecundaria = (event) => {
    setNumero2ViaSecundaria(event.target.value);

    updateConsulta();
    if (event.target.value == "-") {
      setNumero2ViaSecundaria("");

      actualizarDireccionConsulta(3, "");
    } else {
      actualizarDireccionConsulta(3, event.target.value);
    }
    let direccion = formatDireccion();
  };

  const handleChangeTextNumeroViaSecundaria = (event) => {
    if (event.target.value.length < 4) {
      setNumeroViaSecundaria(event.target.value);

      updateConsulta();

      actualizarDireccionConsulta(5, event.target.value);

      let direccion = formatDireccion();
    }
  };

  const handleChangeLetraViaSecundaria = (event) => {
    setLetraViaSecundaria(event.target.value);

    updateConsulta();

    if (event.target.value == "-") {
      setLetraViaSecundaria("");

      actualizarDireccionConsulta(6, "");
      setNumeroViaGeneradora("");

      actualizarDireccionConsulta(7, "");
    } else {
      actualizarDireccionConsulta(6, event.target.value);
    }

    let direccion = formatDireccion();
  };

  const handleChangeNumeroViaGeneradora = (event) => {
    setNumeroViaGeneradora(event.target.value);

    updateConsulta();
    if (event.target.value == "-") {
      setNumeroViaGeneradora("");
      //direccionConsulta[7] = "";
      actualizarDireccionConsulta(7, "");
    } else {
      actualizarDireccionConsulta(7, event.target.value);
    }
    let direccion = formatDireccion();
  };

  const handleChangeTextComplemento = (event) => {
    const upperValue = event.target.value.toUpperCase();
    setComplemento(upperValue);

    updateConsulta();
    actualizarDireccionConsulta(9, upperValue);

    let direccion = formatDireccion();
  };

  const handleSufijoChange = (event) => {
    setSufijoValue(event.target.value);
    updateConsulta();
    actualizarDireccionConsulta(4, event.target.value);

    let direccion = formatDireccion();
  };

  const handleSufijo2Change = (event) => {
    setSufijo2Value(event.target.value);
    updateConsulta();
    actualizarDireccionConsulta(8, event.target.value);

    let direccion = formatDireccion();
  };

  const getLatLonFromCentroid = async (geometry) => {
    const [projection, SpatialReference] = await loadModules([
      "esri/geometry/projection",
      "esri/geometry/SpatialReference",
    ]);

    // Cargar projection engine (OBLIGATORIO)
    await projection.load();

    const wgs84 = new SpatialReference({ wkid: 4326 });

    const projected = projection.project(geometry, wgs84);

    return {
      latitud: projected.latitude,
      longitud: projected.longitude,
    };
  };

  const [openConfirm, setOpenConfirm] = useState(false);
  const [editSuccess, setEditSuccess] = useState(false);

  const saveEditNomenclatura = async (direccion) => {
    setLoading(true);
    try {
      const { latitud, longitud } = await getLatLonFromCentroid(geometria);

      await applyEditsLayer(direccion);

      await fetchWithAuth(
        `${import.meta.env.VITE_REACT_APP_API_URL_ALT}/estadisticas/guardarCambioNomenclatura`,
        {
          method: "POST",
          data: {
            direccionAntigua: direccionVieja,
            direccionNueva: direccion,
            latitud,
            longitud,
            referencia: referencia,
            observacion: observaciones || "-",
            resolucion: resolucion,
            tipoCaso,
          },
        },
      );

      setEditSuccess(true);

      setEditSuccess(false);
      setOpen(false);
      limpiar();
      onUpdate();
    } catch (error) {
      console.error("Error al guardar:", error);
    } finally {
      setLoading(false);
    }
  };

  console.log("objectId", attributes);
  console.log("format", formatDireccion());

  /** Edicion de la capa */
  const applyEditsLayer = async (direccion) => {
    const layer = GlobalVars.viewMap.map.allLayers.items.find((l) =>
      l.title.toUpperCase().includes("direccion".toUpperCase()),
    );

    console.log(
      direccion,
      attributes,
      attributes.OBJECTID,
      attributes.OBJECTID_1,
    );
    const obsCapa = attributes["OBSERVACIO"].trim();

    const newObsCapa = obsCapa
      ? `${obsCapa.split("antigua: ")[0]} antigua: ${direccionVieja}`
      : `Dirección Inicial: ${direccionVieja} / Dirección antigua: ${direccionVieja} `;

    const results = await layer.applyEdits({
      updateFeatures: [
        {
          attributes: {
            //OBJECTID_1: 219385,
            //OBJECTID_1: objectId,
            OBJECTID: attributes.OBJECTID,
            OBJECTID_1: attributes.OBJECTID_1,

            Direccion: direccion,

            Clase_Via_: viaPrimaria || "",
            Valor_ViaP: numeroViaPrimaria || "",
            Letra_ViaP: letraViaPrimaria || "",

            Acto_Admin: resolucion,
            Fecha: `Fecha Modificación: ${new Date().toLocaleString()}`,
            OBSERVAC_1: `Usuario: ${user.usuario}, ${observaciones}`,
            OBSERVACIO: newObsCapa,
          },
        },
      ],
    });

    console.log(results);
  };

  const obtenerDireccionFormateada = () => {
    // 1. Resolver sufijos (Misma lógica limpia)
    let sufijoPrefijo = "";
    let sufijoSimbolo = "";

    if (sufijoValue.includes('SUR DG')) {
      sufijoPrefijo = 'Sur';
      sufijoSimbolo = 'DG';
    } else if (sufijoValue.includes('DG') || sufijoValue.includes('TV')) {
      sufijoPrefijo = '';
      sufijoSimbolo = sufijoValue;
    } else {
      sufijoPrefijo = sufijoValue;
      sufijoSimbolo = '';
    }

    // 2. FORMATEO PARTE 1 (Antes del #)
    // Une: via + numero + letra + numeroLetra (Ej: Carrera 13C1)
    const viaPrincipalClean = `${viaPrimaria} ${numeroViaPrimaria}${letraViaPrimaria.toUpperCase()}${numeroLetraViaPrincipal}`
      .replace(/\s+/g, ' ')
      .trim();

    // 3. FORMATEO PARTE 2 (Después del #)
    // Une: numeroSecundario + letraSecundaria + numeroViaGeneradora (Ej: 84B1)
    // Validamos que existan antes de concatenar para evitar "undefined" o "null" en el string
    const letraSec = letraViaSecundaria ? letraViaSecundaria.trim().toUpperCase() : '';
    const numGen = (numeroViaGeneradora && numeroViaGeneradora !== "-") ? `${numeroViaGeneradora}`.trim() : '';

    const viaSecundariaClean = `${numeroViaSecundaria}${letraSec}${numGen}`.trim();

    // 4. Construcción del Numeral con su símbolo si aplica
    const bloqueNumeral = sufijoSimbolo ? `# ${sufijoSimbolo}` : '#';

    // 5. Ensamble de piezas con Array Seguro (Evita espacios dobles o huérfanos)
    const partes = [
      viaPrincipalClean,
      sufijoPrefijo,
      bloqueNumeral,
      viaSecundariaClean,
      sufijo2Value,
      complemento ? '-' : '', // El guion solo aparece si realmente hay un complemento
      complemento
    ];

    return partes
      .map(p => p?.toString().trim())
      .filter(p => !!p) // Elimina campos vacíos de raíz
      .join(' ')
      .replace(/\s+/g, ' ') // Sanitizado final por si acaso
      .trim();
  };

  return (
    <>
      <ConfirmDialog
        open={openConfirm}
        title="¿Editar nomenclatura?"
        content="Esta acción editará la nomenclatura."
        confirmText="Sí, editar"
        cancelText="No"
        onConfirm={setValueDireccion}
        onCancel={() => setOpenConfirm(false)}
        disabled={loading}
      />
      {/* <Modal */}
      <Dialog
        open={open}
        onClose={() => {
          setOpen(false);
        }}
        maxWidth="lg"
        fullWidth
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <DialogContent sx={style}>
          {/* <Box sx={style}> */}
          {/*   <button onClick={() => applyEditsLayer("")}>test</button> */}

          <Box sx={{ position: 'relative', p: 2, textAlign: 'center' }}>
            {/* Botón de cerrar posicionado absolutamente */}
            <IconButton
              onClick={() => setOpen(false)}
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                color: 'text.secondary',
              }}
              size="small"
            >
              <CloseIcon fontSize="small" />
            </IconButton>

            {/* Título Principal */}
            <Typography
              variant="h6"
              component="h3"
              sx={{ fontWeight: 'bold', mb: 1, color: 'primary.main' }}
            >
              Editor de Nomenclatura
            </Typography>

            {/* Dirección Antigua con un estilo resaltado */}
            <Box sx={{
              bgcolor: 'action.hover',
              borderRadius: '8px',
              py: 1,
              px: 2,
              mb: 2,
              borderLeft: '4px solid #239B48' // Un detalle visual de color
            }}>
              <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: 700 }}>
                Dirección Actual / Antigua
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 500, letterSpacing: '-0.5px' }}>
                {direccionVieja}
              </Typography>

              {!isDireccionVacia() && (
                <>
                  <Grid item xs={18} p={3} textAlign="center">
                    <Box sx={{ mt: 0, p: 2, bgcolor: 'action.selected', borderRadius: '8px', textAlign: 'center', border: '1px dashed #ccc' }}>
                      <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                        DIRECCIÓN NUEVA RESULTANTE:
                      </Typography>
                      <Typography
                        variant={isMobile ? "h5" : "h4"}
                        fontWeight="900"
                        color="primary.main"
                        sx={{ letterSpacing: 1 }}
                      >
                        {obtenerDireccionFormateada()}
                        {/* 
                    {`${viaPrimaria} ${numeroViaPrimaria}${letraViaPrimaria} ${numeroLetraViaPrincipal} ${sufijoValue.includes('SUR DG') ? 'Sur' : (!sufijoValue.includes('DG') && !sufijoValue.includes('TV')) ? sufijoValue : ''} # ${sufijoValue.includes('SUR DG') ? 'DG' : (sufijoValue.includes('DG') || sufijoValue.includes('TV')) ? sufijoValue : ''}  ${numeroViaSecundaria} ${letraViaSecundaria ? letraViaSecundaria : " "} ${numeroViaGeneradora !== "-" ? numeroViaGeneradora : ""} ${sufijo2Value} - ${complemento}`.trim()}
                    */}
                      </Typography>
                    </Box>
                  </Grid>
                </>
              )}
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Instrucción */}
            <Typography
              variant="body1"
              sx={{ color: 'text.secondary', fontStyle: 'italic' }}
            >
              Construye la nueva nomenclatura
            </Typography>
          </Box>

          {/* <Grid container spacing={2} p={1}>
            <Grid item xs={16} md={listaDirecciones.length !== 0 ? 10 : 16}>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: '12px', bgcolor: 'background.paper' }}>

                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={16} sm={3}>
                    <Typography variant="caption" fontWeight="bold">Vía Principal*</Typography>
                    <TextField select size="small" fullWidth value={viaPrimaria} onChange={handleChangeViaPrimaria}>
                      {constans["VIA_PRINCIPAL"].map((option) => (
                        <MenuItem key={option} value={option}>{option}</MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid item xs={8} sm={3}>
                    <Typography variant="caption" fontWeight="bold">Número Vía Principal*</Typography>
                    <TextField
                      size="small" fullWidth value={numeroViaPrimaria}
                      onChange={handleChangeTextNumeroViaPrimaria}
                      inputProps={{ maxLength: 3 }}
                    />
                  </Grid>

                  <Grid item xs={8} sm={3}>
                    <Typography variant="caption" fontWeight="bold">Letra Vía Principal</Typography>
                    <TextField select size="small" fullWidth value={letraViaPrimaria} onChange={handleChangeLetraViaPrimaria}>
                      {["-", ...letras].map((option) => (
                        <MenuItem key={option} value={option}>{option}</MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid item xs={16} sm={3}>
                    <Typography variant="caption" fontWeight="bold">Sufijo</Typography>
                    <TextField select size="small" fullWidth value={sufijoValue} onChange={handleSufijoChange}>
                      <MenuItem value="">-</MenuItem>
                      {constans["SUFIJOS"].map((option) => (
                        <MenuItem key={option} value={option}>{option}</MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                </Grid>

                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={8} sm={4}>
                    <Typography variant="caption" fontWeight="bold">Número Vía Generadora*</Typography>
                    <TextField size="small" fullWidth value={numeroViaSecundaria} onChange={handleChangeTextNumeroViaSecundaria} />
                  </Grid>

                  <Grid item xs={8} sm={4}>
                    <Typography variant="caption" fontWeight="bold">Letra Vía Generadora</Typography>
                    <TextField select size="small" fullWidth value={letraViaSecundaria} onChange={handleChangeLetraViaSecundaria}>
                      {["-", ...letras].map((option) => (
                        <MenuItem key={option} value={option}>{option}</MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid item xs={16} sm={4}>
                    <Typography variant="caption" fontWeight="bold">Placa / Complemento</Typography>
                    <TextField
                      size="small" fullWidth value={complemento}
                      onChange={handleChangeTextComplemento}
                      placeholder="Piso 2, Apto 101"
                    />
                  </Grid>
                </Grid>

                <Divider sx={{ my: 2 }} />

                <Grid container spacing={2}>
                  <Grid item xs={16}>
                    <Typography variant="caption" fontWeight="bold">Tipo de Caso*</Typography>
                    <TextField select size="small" fullWidth value={tipoCaso} onChange={(e) => setTipoCaso(e.target.value)}>
                      {constans["Lista_tipo_casos"].map((tc) => (
                        <MenuItem key={tc} value={tc.normalize("NFD").replace(/[\u0300-\u036f]/g, "")}>{tc}</MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={16}>
                    <Typography variant="caption" fontWeight="bold">Observaciones / Motivo</Typography>
                    <TextField
                      multiline rows={2} fullWidth size="small"
                      value={observaciones} onChange={(e) => setObservaciones(e.target.value)}
                    />
                  </Grid>
                </Grid>

                {!isDireccionVacia() && (
                  <Box sx={{ mt: 4, p: 3, bgcolor: 'action.selected', borderRadius: '8px', textAlign: 'center', border: '1px dashed #ccc' }}>
                    <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                      DIRECCIÓN RESULTANTE:
                    </Typography>
                    <Typography
                      variant={isMobile ? "h5" : "h4"}
                      fontWeight="900"
                      color="primary.main"
                      sx={{ letterSpacing: 1 }}
                    >
                      {`${viaPrimaria} ${numeroViaPrimaria}${letraViaPrimaria} ${numeroLetraViaPrincipal} ${sufijoValue} # ${numeroViaSecundaria}${letraViaSecundaria} ${numeroViaGeneradora !== "-" ? numeroViaGeneradora : ""} ${sufijo2Value} - ${complemento}`.trim()}
                    </Typography>
                  </Box>
                )}

                {!isDireccionVacia() && (
                  <Stack direction={isMobile ? "column" : "row"} spacing={2} justifyContent="center" sx={{ mt: 3 }}>
                    <Button
                      variant="outlined"
                      color="inherit"
                      startIcon={<ClearAllIcon />}
                      onClick={limpiar}
                    >
                      Limpiar
                    </Button>
                    <Box sx={{ textAlign: 'center' }}>
                      <Button
                        variant="contained"
                        color="success"
                        startIcon={<CheckIcon />}
                        onClick={() => {
                          if (!validacionNumeroVias()) {
                            setError("Estructura de nomenclatura inválida.");
                            return;
                          }
                          setError(null);
                          setOpenConfirm(true);
                        }}
                        sx={{ px: 4 }}
                      >
                        Confirmar Dirección
                      </Button>
                      {error && (
                        <Typography variant="caption" display="block" sx={{ color: 'error.main', mt: 1, fontWeight: 'bold' }}>
                          {error}
                        </Typography>
                      )}
                    </Box>
                  </Stack>
                )}
              </Paper>
            </Grid>
          </Grid> */}

          <Grid container columns={16} p={0} justifyContent="center">
            <Grid item xs={15}>
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  borderRadius: '12px',
                  bgcolor: 'background.paper',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  width: '100%'
                }}
              >

                <Grid
                  container
                  spacing={2}
                  sx={{
                    mb: 3,
                    justifyContent: 'center'
                  }}
                >
                  <Grid item xs={16} sm={listaDirecciones.length != 0 ? 10 : 18}>
                    <Grid
                      container
                      spacing={1}
                      columns={16}
                      p={2}
                      direction={isMobile ? "column" : "row"}
                      style={{ width: "100%" }}
                    >
                      <Grid
                        container
                        xs={16}
                        lg={16}
                        columns={isMobile ? 14 : 12}
                        spacing={1}
                        direction={isMobile ? "column" : "row"}
                        sx={{
                          alignItems: "flex-end",
                        }}
                      >
                        <Grid item xs={1} sm={3} sx={{ width: "100%" }}>
                          <Typography fontSize={11} fontWeight="bold">
                            Vía Principal*
                          </Typography>
                          <TextField
                            id="outlined-select-currency"
                            select
                            label=""
                            value={viaPrimaria}
                            onChange={handleChangeViaPrimaria}
                            fullWidth
                          >
                            {constans["VIA_PRINCIPAL"].map((option) => (
                              <MenuItem
                                translate="no"
                                className="notranslate"
                                key={option}
                                value={option}
                              >
                                {option}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Grid>

                        <Grid item xs={2} sm={2} sx={{ width: "100%" }}>
                          <Typography fontSize={11} fontWeight="bold">
                            Número Vía Principal*
                          </Typography>
                          <TextField
                            id="outlined-controlled"
                            label=""
                            value={numeroViaPrimaria}
                            onChange={handleChangeTextNumeroViaPrimaria}
                            max={3}
                            inputProps={{
                              maxLength: 3,
                            }}
                            required
                            fullWidth
                          />
                        </Grid>

                        <Grid item xs={2} sm={2} sx={{ width: "100%" }}>
                          <Typography fontSize={11} fontWeight="bold">
                            Letra Vía Principal*
                          </Typography>
                          <TextField
                            id="outlined-select-currency"
                            select
                            label="-"
                            value={letraViaPrimaria}
                            onChange={handleChangeLetraViaPrimaria}
                            fullWidth
                          >
                            {["-", ...letras].map((option) => (
                              <MenuItem
                                translate="no"
                                className="notranslate"
                                key={option}
                                value={option}
                              >
                                {option}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Grid>

                        <Grid item xs={2.5} sm={2.5} sx={{ width: "100%" }}>
                          <Typography fontSize={11} fontWeight="bold">
                            Número Letra Vía Principal
                          </Typography>

                          <TextField
                            id="outlined-controlled"
                            label=""
                            select
                            disabled={letraViaPrimaria == ""}
                            value={numeroLetraViaPrincipal}
                            onChange={handleChangeTextNumero2ViaSecundaria}
                            required
                            fullWidth
                          >
                            <MenuItem
                              translate="no"
                              className="notranslate"
                              key={"-"}
                              value={""}
                            >
                              {"-"}
                            </MenuItem>
                            {[...numeros].map((option) => (
                              <MenuItem
                                translate="no"
                                className="notranslate"
                                key={option}
                                value={option}
                              >
                                {option}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Grid>
                        <Grid item xs={2} sm={2} sx={{ width: "100%" }}>
                          <Typography fontSize={11} fontWeight="bold">
                            Sufijo
                          </Typography>
                          <TextField
                            id="outlined-select-currency"
                            select
                            label="-"
                            value={sufijoValue}
                            onChange={handleSufijoChange}
                            fullWidth
                          >
                            <MenuItem
                              translate="no"
                              className="notranslate"
                              key={"-"}
                              value={""}
                            >
                              -
                            </MenuItem>
                            {[...constans["SUFIJOS"]].map((option) => (
                              <MenuItem
                                translate="no"
                                className="notranslate"
                                key={option}
                                value={option}
                              >
                                {option}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Grid>
                      </Grid>
                      <Grid
                        container
                        xs={16}
                        lg={16}
                        spacing={1}
                        columns={isMobile ? 14 : 12}
                        direction={isMobile ? "column" : "row"}
                        sx={{
                          alignItems: "flex-end",
                        }}
                      >
                        <Grid item xs={1} sm={3} sx={{ width: "100%" }}>
                          <Typography fontSize={11} fontWeight="bold">
                            Número Vía Generadora*
                          </Typography>

                          <TextField
                            id="outlined-controlled"
                            label=""
                            value={numeroViaSecundaria}
                            onChange={handleChangeTextNumeroViaSecundaria}
                            required
                            fullWidth
                          />
                        </Grid>

                        <Grid item xs={2} sm={2} sx={{ width: "100%" }}>
                          <Typography fontSize={11} fontWeight="bold">
                            Letra Vía Generadora*
                          </Typography>
                          <TextField
                            id="outlined-select-currency"
                            select
                            label="-"
                            value={letraViaSecundaria}
                            onChange={handleChangeLetraViaSecundaria}
                            fullWidth
                          >
                            {["-", ...letras].map((option) => (
                              <MenuItem
                                translate="no"
                                className="notranslate"
                                key={option}
                                value={option}
                              >
                                {option}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Grid>

                        <Grid item xs={2.5} sm={2.5} sx={{ width: "100%" }}>
                          <Typography fontSize={11} fontWeight="bold">
                            Número Letra Vía Generadora
                          </Typography>
                          <TextField
                            id="outlined-select-currency"
                            select
                            label="-"
                            disabled={letraViaSecundaria == ""}
                            value={numeroViaGeneradora}
                            onChange={handleChangeNumeroViaGeneradora}
                            fullWidth
                          >
                            {["-", ...numeros].map((option) => (
                              <MenuItem
                                translate="no"
                                className="notranslate"
                                key={option}
                                value={option}
                              >
                                {option}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Grid>

                        <Grid item xs={1.5} sm={1.5} sx={{ width: "100%" }}>
                          <Typography fontSize={11} fontWeight="bold">
                            Sufijo
                          </Typography>
                          <TextField
                            id="outlined-select-currency"
                            select
                            label="-"
                            value={sufijo2Value}
                            onChange={handleSufijo2Change}
                            fullWidth
                          >
                            {["-", "Bis", "Sur"].map((option) => (
                              <MenuItem
                                translate="no"
                                className="notranslate"
                                key={option}
                                value={option}
                              >
                                {option}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Grid>

                        <Grid item xs={2.5} sm={2.5} sx={{ width: "100%" }}>
                          <Typography fontSize={11} fontWeight="bold">
                            Placa / Complemento
                          </Typography>
                          <TextField
                            id="outlined-controlled"
                            label=""
                            value={complemento}
                            onChange={handleChangeTextComplemento}
                            required
                            fullWidth
                          />
                        </Grid>
                      </Grid>

                      <Divider sx={{ my: 2 }} />

                      <Grid
                        container
                        xs={16}
                        lg={16}
                        spacing={1}
                        columns={isMobile ? 14 : 12}
                        direction={isMobile ? "column" : "row"}
                        sx={{
                          alignItems: "flex-end",
                        }}
                      >
                        <Grid item xs={1} sm={11.5} sx={{ width: "100%" }}>
                          <Typography fontSize={11} fontWeight="bold">
                            Tipo de Caso*
                          </Typography>

                          <TextField
                            id="outlined-controlled"
                            select
                            label=""
                            value={tipoCaso}
                            onChange={(e) => {
                              console.log(e.target.value);
                              setTipoCaso(e.target.value);
                            }}
                            required
                            error={error && error.toLowerCase().includes("caso")}
                            fullWidth
                          >
                            {constans["Lista_tipo_casos"].map((tc) => (
                              <MenuItem
                                key={tc}
                                value={tc
                                  .normalize("NFD")
                                  .replace(/[\u0300-\u036f]/g, "")}
                              >
                                {tc}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Grid>
                      </Grid>

                      <Grid
                        container
                        xs={16}
                        lg={16}
                        spacing={1}
                        columns={isMobile ? 14 : 12}
                        direction={isMobile ? "column" : "row"}
                        sx={{
                          alignItems: "flex-end",
                        }}
                      >
                        <Grid item xs={1} sm={11.5} sx={{ width: "100%" }}>
                          <Typography fontSize={11} fontWeight="bold">
                            Resolución o Motivo de cambio*
                          </Typography>

                          <TextField
                            id="outlined-controlled"
                            label=""
                            value={resolucion}
                            onChange={(e) => setResolucion(e.target.value)}
                            required
                            error={
                              error && error.toLowerCase().includes("resolucion")
                            }
                            fullWidth
                          />
                        </Grid>
                      </Grid>

                      <Grid
                        container
                        xs={16}
                        lg={16}
                        spacing={1}
                        columns={isMobile ? 14 : 12}
                        direction={isMobile ? "column" : "row"}
                        sx={{
                          alignItems: "flex-end",
                        }}
                      >
                        <Grid item xs={1} sm={11.5} sx={{ width: "100%" }}>
                          <Typography fontSize={11} fontWeight="bold">
                            Observaciones
                          </Typography>

                          <TextField
                            id="outlined-controlled"
                            label=""
                            value={observaciones}
                            onChange={(e) => setObservaciones(e.target.value)}
                            required
                            error={
                              error && error.toLowerCase().includes("observaciones")
                            }
                            fullWidth
                          />
                        </Grid>
                      </Grid>

                      {existeConsulta && (
                        <Grid item xs={12}>
                          <Box pl={20} sx={{ textAlign: "center" }}>
                            <ReactLoading type="bubbles" color="#142334" />
                          </Box>

                          <Box sx={{ textAlign: "center" }}>
                            <Typography fontWeight="500">
                              Consultando direcciones coincidentes..
                            </Typography>
                          </Box>
                        </Grid>
                      )}
                    </Grid>

                    {!isDireccionVacia() && (
                      <Stack direction={isMobile ? "column" : "row"} spacing={2} justifyContent="center" sx={{ mt: 3 }}>
                        <Button
                          variant="outlined"
                          color="inherit"
                          startIcon={<ClearAllIcon />}
                          onClick={limpiar}
                        >
                          Limpiar
                        </Button>
                        <Box sx={{ textAlign: 'center' }}>
                          <Button
                            variant="contained"
                            startIcon={<CheckIcon />}
                            onClick={() => {
                              if (!validacionNumeroVias()) {
                                setError("Estructura de nomenclatura inválida.");
                                return;
                              }
                              setError(null);
                              setOpenConfirm(true);
                            }}
                            sx={{ px: 4, bgcolor: `${"certificate.secondary"}` }}
                          >
                            Confirmar Dirección
                          </Button>
                          {error && (
                            <Typography variant="caption" display="block" sx={{ color: 'error.main', mt: 1, fontWeight: 'bold' }}>
                              {error}
                            </Typography>
                          )}
                        </Box>
                      </Stack>
                    )}

                    {/* {!isDireccionVacia() && (
                      <Grid xs={18} sm={15.81} justifyContent="center">
                        <div
                          style={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "space-around",
                            gap: "1em",
                          }}
                        >
                          <Button
                            onClick={limpiar}
                            startIcon={<ClearAllIcon />}
                            variant="contained"
                            sx={{
                              backgroundColor: "#142334",
                              color: "white",
                            }}
                          >
                            Limpiar
                          </Button>
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "center",
                            }}
                          >
                            <Button
                              onClick={() => {
                                if (!validacionNumeroVias()) {
                                  setError("Estructura de nomenclatura inválida.");
                                  return;
                                }
                                setError(null);
                                setOpenConfirm(true);
                              }}
                              variant="contained"
                              startIcon={<CheckIcon />}
                              sx={{ bgcolor: `${"certificate.secondary"}` }}
                            >
                              Seleccionar Dirección
                            </Button>
                            {error && <b style={{ color: "red" }}>Error: {error}</b>}
                          </div>
                        </div>
                      </Grid>
                    )} */}
                  </Grid>
                </Grid>
              </Paper>
            </Grid>
          </Grid >

          {/* Content */}
          {/* </Box> */}
        </DialogContent >
        {/*  </Modal> */}
      </Dialog >
    </>
  );
};
