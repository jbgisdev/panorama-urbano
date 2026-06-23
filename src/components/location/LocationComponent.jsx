import { useCallback, useEffect, useState } from "react";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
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
import { seleccionarDirecciones } from "../../layouts/map/index";
import { Checkbox, FormControlLabel, Typography } from "@mui/material";
import PlaceIcon from "@mui/icons-material/Place";
import ReactLoading from "react-loading";
import { Transition } from "../../global/utils/Transition";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { constans } from "../../global";

import { useMediaQuery } from "@mui/material";

const via_principal = [
  {
    value: "Avenida",
    label: "Avenida",
  },
  {
    value: "Calle",
    label: "Calle",
  },
  {
    value: "Carrera",
    label: "Carrera",
  },
  {
    value: "Transversal",
    label: "Transversal",
  },
  {
    value: "Via",
    label: "Vía",
  },
  {
    value: "Diagonal",
    label: "Diagonal",
  },
];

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

export const DireccionComponente = (props) => {
  const [viaPrimaria, setViaPrimaria] = useState("");
  const [numeroViaPrimaria, setNumeroViaPrimaria] = useState("");
  const [letraViaPrimaria, setLetraViaPrimaria] = useState("");
  const [numeroViaSecundaria, setNumeroViaSecundaria] = useState("");
  const [numeroLetraViaPrincipal, setNumero2ViaSecundaria] = useState(" ");
  const [letraViaSecundaria, setLetraViaSecundaria] = useState("");
  const [numeroViaGeneradora, setNumeroViaGeneradora] = useState(" ");
  const [complemento, setComplemento] = useState("");
  const [direccionCompleta, setDireccionCompleta] = useState(
    props.dataDireccion
  );
  const [listaDirecciones, setListaDirecciones] = useState([]);
  const [radioSelectedValue, setRadioSelectedValue] = useState("");

  const [sufijoValue, setSufijoValue] = useState("");
  const [sufijo2Value, setSufijo2Value] = useState("");

  var direccionConsulta = [];
  const [direccionConsultaState, setDireccionConsultaState] = useState([]);

  const [existeConsulta, setExisteConsulta] = useState(false);
  const [debouncedValues, setDebouncedValues] = useState({});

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
    /* surChecked, */
  };

  const formatDireccion = () => {
    let direccion = "";
    let direccion2 = ["", "", ""];

    const casos = [3, 7];
    const reglas = [
      [2, 3, 6, 7], // casos2
      [2, 3, 7], // casos3
      [3, 6, 7], // casos4
    ];

    direccionConsultaState.forEach((val, i) => {
      val = val || ""; // Evita null o undefined

      // Construcción de 'direccion'
      if (i === 0 || casos.includes(i) || val === "") {
        direccion += val;
      } else {
        direccion += " " + val;
      }

      // Construcción de 'direccion2'
      reglas.forEach((casosX, idx) => {
        if (casosX.includes(i) || val === "") {
          direccion2[idx] += val;
        } else {
          direccion2[idx] += " " + val;
        }
      });
    });

    direccionSinEspacio = direccion2;
    return direccion;
  };

  useEffect(() => {
    if (Object.keys(debouncedValues).length > 0) {
      // Coloca tu lógica de búsqueda aquí
      let direccion = formatDireccion();
      listarDirecciones(direccion);
    }
  }, [debouncedValues]);

  const handleChangeRadioSelectedValue = (event, item) => {
  
    setRadioSelectedValue([
      event.target.value,
      item.attributes.OBJECTID,
      item.attributes.Codigo_1,
    ]);
  };

  const handleClickOpen = () => {
    //setOpen(true);

    setViaPrimaria(props.dataDireccion?.viaPrimaria || "");
    setNumeroViaPrimaria(props.dataDireccion?.numeroViaPrimaria || "");
    setLetraViaPrimaria(props.dataDireccion?.letraViaPrimaria || "");
    setNumeroViaSecundaria(props.dataDireccion?.numeroViaSecundaria || "");
    setLetraViaSecundaria(props.dataDireccion?.letraViaSecundaria || "");
    setComplemento(props.dataDireccion?.complemento || "");

    return true;
  };

  const [open, setOpen] = useState(handleClickOpen);

  const handleClose = () => {
    props.closeDireccion(false);
    setOpen(false);
  };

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
    props.setDataDireccion(dataDireccion);
    props.setValorDireccion(radioSelectedValue[0]);
    props.closeDireccion(false);

    setOpen(false);
  };

  function listarDirecciones(direccion) {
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
  }

  const handleChangeViaPrimaria = (event) => {
    limpiar();
    setListaDirecciones([]);
    setViaPrimaria(event.target.value);
    actualizarDireccionConsulta(0, event.target.value);
  };

  const handleChangeTextNumeroViaPrimaria = (event) => {
    setNumeroViaPrimaria(event.target.value);
    /* 
    let direccion = `${viaPrimaria} ${event.target.value} ${letraViaPrimaria} ${numeroViaSecundaria} ${letraViaSecundaria} ${complemento}`;
    if (
      letraViaPrimaria == null ||
      letraViaPrimaria == "undefined" ||
      letraViaPrimaria == ""
    ) {
      direccion = `${viaPrimaria} ${event.target.value} ${numeroViaSecundaria} ${letraViaSecundaria} ${complemento}`;

      if (
        letraViaSecundaria == null ||
        letraViaSecundaria == "undefined" ||
        letraViaSecundaria == ""
      ) {
        direccion = `${viaPrimaria} ${event.target.value} ${numeroViaSecundaria} ${complemento}`;
      }
    } */
    updateConsulta();
    // direccionConsulta[1] = event.target.value;
    actualizarDireccionConsulta(1, event.target.value);

    let direccion = formatDireccion();

    //  listarDirecciones(direccion);
  };

  const handleChangeLetraViaPrimaria = (event) => {
    setLetraViaPrimaria(event.target.value);
    /* 
    let direccion = `${viaPrimaria} ${numeroViaPrimaria} ${
      event.target.value
    } ${numeroViaSecundaria} ${
      letraViaSecundaria != null ? letraViaSecundaria : ""
    } ${complemento}`; */
    updateConsulta();

    if (event.target.value == "-") {
      setLetraViaPrimaria("");
      setNumero2ViaSecundaria("");
      //direccionConsulta[2] = "";
      //direccionConsulta[3] = "";

      actualizarDireccionConsulta(2, "");
      actualizarDireccionConsulta(3, "");
    } else {
      //direccionConsulta[2] = event.target.value;
      actualizarDireccionConsulta(2, event.target.value);
    }

    let direccion = formatDireccion();

    //  listarDirecciones(direccion);
  };

  const handleChangeTextNumero2ViaSecundaria = (event) => {
    setNumero2ViaSecundaria(event.target.value);
    /* 
    let direccion = `${viaPrimaria} ${numeroViaPrimaria} ${letraViaPrimaria}${
      event.target.value
    } ${numeroViaSecundaria.trim()} ${letraViaSecundaria} ${complemento}`;
    if (
      letraViaPrimaria == null ||
      letraViaPrimaria == "undefined" ||
      letraViaPrimaria == ""
    ) {
      direccion = `${viaPrimaria} ${numeroViaPrimaria} ${
        event.target.value
      } ${numeroViaSecundaria.trim()} ${letraViaSecundaria} ${complemento}`;

      if (
        letraViaSecundaria == null ||
        letraViaSecundaria == "undefined" ||
        letraViaSecundaria == ""
      ) {
        direccion = `${viaPrimaria} ${numeroViaPrimaria} ${
          event.target.value
        } ${numeroViaSecundaria.trim()} ${complemento}`;
      }
    } */
    updateConsulta();
    if (event.target.value == "-") {
      setNumero2ViaSecundaria("");
      //direccionConsulta[3] = "";
      actualizarDireccionConsulta(3, "");
    } else {
      //direccionConsulta[3] = event.target.value;
      actualizarDireccionConsulta(3, event.target.value);
    }
    let direccion = formatDireccion();
    //  listarDirecciones(direccion);
  };

  const handleChangeTextNumeroViaSecundaria = (event) => {
    setNumeroViaSecundaria(event.target.value);

    /*  let direccion = `${viaPrimaria} ${numeroViaPrimaria} ${letraViaPrimaria} ${event.target.value} ${letraViaSecundaria} ${complemento}`;
    if (
      letraViaPrimaria == null ||
      letraViaPrimaria == "undefined" ||
      letraViaPrimaria == ""
    ) {
      direccion = `${viaPrimaria} ${numeroViaPrimaria} ${event.target.value} ${letraViaSecundaria} ${complemento}`;

      if (
        letraViaSecundaria == null ||
        letraViaSecundaria == "undefined" ||
        letraViaSecundaria == ""
      ) {
        direccion = `${viaPrimaria} ${numeroViaPrimaria} ${event.target.value} ${complemento}`;
      }
    } */
    updateConsulta();
    //direccionConsulta[5] = event.target.value;
    actualizarDireccionConsulta(5, event.target.value);

    let direccion = formatDireccion();

    //  listarDirecciones(direccion);
  };

  const handleChangeLetraViaSecundaria = (event) => {
    setLetraViaSecundaria(event.target.value);

    /*  let direccion = `${viaPrimaria} ${numeroViaPrimaria} ${
      letraViaPrimaria != null ? letraViaPrimaria : ""
    } ${numeroViaSecundaria} ${event.target.value} ${complemento}`;
 */

    updateConsulta();

    if (event.target.value == "-") {
      setLetraViaSecundaria("");
      //direccionConsulta[6] = "";
      actualizarDireccionConsulta(6, "");
      setNumeroViaGeneradora("");
      //direccionConsulta[7] = "";
      actualizarDireccionConsulta(7, "");
    } else {
      //direccionConsulta[6] = event.target.value;
      actualizarDireccionConsulta(6, event.target.value);
    }

    let direccion = formatDireccion();

    //  listarDirecciones(direccion);
  };

  const handleChangeNumeroViaGeneradora = (event) => {
    setNumeroViaGeneradora(event.target.value);

    updateConsulta();
    if (event.target.value == "-") {
      setNumeroViaGeneradora("");
      //direccionConsulta[7] = "";
      actualizarDireccionConsulta(7, "");
    } else {
      /*  let direccion = `${viaPrimaria} ${numeroViaPrimaria} ${
        letraViaPrimaria != null ? letraViaPrimaria : ""
      } ${numeroViaSecundaria} ${letraViaSecundaria} ${
        event.target.value
      } ${complemento}`; */

      //direccionConsulta[7] = event.target.value;
      actualizarDireccionConsulta(7, event.target.value);
    }
    let direccion = formatDireccion();

    //   listarDirecciones(direccion);
  };

  const handleChangeTextComplemento = (event) => {
    setComplemento(event.target.value);

    /*  let direccion = `${viaPrimaria} ${numeroViaPrimaria} ${letraViaPrimaria} ${numeroViaSecundaria} ${letraViaSecundaria} ${event.target.value}`;
    if (
      letraViaPrimaria == null ||
      letraViaPrimaria == "undefined" ||
      letraViaPrimaria == ""
    ) {
      direccion = `${viaPrimaria} ${numeroViaPrimaria} ${numeroViaSecundaria} ${letraViaSecundaria} ${event.target.value}`;

      if (
        letraViaSecundaria == null ||
        letraViaSecundaria == "undefined" ||
        letraViaSecundaria == ""
      ) {
        direccion = `${viaPrimaria} ${numeroViaPrimaria} ${numeroViaSecundaria} ${event.target.value}`;
      }
    } */

    updateConsulta();
    actualizarDireccionConsulta(9, event.target.value);

    let direccion = formatDireccion();
    // listarDirecciones(direccion);
  };

  const handleSufijoChange = (event) => {
    setSufijoValue(event.target.value);
    updateConsulta();
    actualizarDireccionConsulta(4, event.target.value);

    let direccion = formatDireccion();
    // listarDirecciones(direccion);
  };

  const handleSufijo2Change = (event) => {
    setSufijo2Value(event.target.value);
    updateConsulta();
    actualizarDireccionConsulta(8, event.target.value);

    let direccion = formatDireccion();
    // listarDirecciones(direccion);
  };

  return (
    <div>
      {/* <Button variant="outlined" color="primary" onClick={handleClickOpen}>
        Slide in alert dialog
      </Button> */}
      <Dialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        maxWidth={listaDirecciones.length != 0 ? "lg" : "md"}
        onClose={handleClose}
        aria-labelledby="alert-dialog-slide-title"
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle id="alert-dialog-slide-title">
          {"Ingrese la dirección del predio que desee ubicar"}
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ height: "70vh" }}>
          {/*  <DialogContentText id="alert-dialog-slide-description">
            Ingrese la dirección del predio que desee ubicar
          </DialogContentText> */}

          <Grid container columns={16} p={0}>
            <Grid item xs={16} sm={listaDirecciones.length != 0 ? 10 : 18}>
              <Grid
                container
                /* direction="column"
                justifyContent="center"
                alignItems="flex-start" */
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
                        <MenuItem translate="no" className="notranslate" key={option} value={option}>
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
                        <MenuItem translate="no" className="notranslate" key={option} value={option}>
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
                      {["-", ...numeros].map((option) => (
                        <MenuItem translate="no" className="notranslate" key={option} value={option}>
                          {option}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={2} sm={2} sx={{ width: "100%" }}>
                    {/*  <FormControlLabel
                      control={
                        <Checkbox
                          checked={surChecked}
                          onChange={handleSurChange}
                          inputProps={{ "aria-label": "controlled" }}
                        />
                      }
                      labelPlacement="top"
                      label="Sur"
                    /> */}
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
                      {["-", ...constans["SUFIJOS"]].map((option) => (
                        <MenuItem translate="no" className="notranslate" key={option} value={option}>
                          {option}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                </Grid>
                {/* 
  ["Avenida", "Boulevard", "Calle", "Carrera", "Circunvalar", "Diagonal", "Transversal", "Via"]


*/}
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
                        <MenuItem translate="no" className="notranslate" key={option} value={option}>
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
                        <MenuItem translate="no" className="notranslate" key={option} value={option}>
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
                        <MenuItem translate="no" className="notranslate" key={option} value={option}>
                          {option}
                        </MenuItem>
                      ))}
                    </TextField>

                    {/* <FormControlLabel
                      control={
                        <Checkbox
                          checked={sur2Checked}
                          onChange={handleSur2Change}
                          inputProps={{ "aria-label": "controlled" }}
                        />
                      }
                      labelPlacement="top"
                      label="Sur"
                    /> */}
                  </Grid>

                  <Grid item xs={2.5} sm={2.5} sx={{ width: "100%" }}>
                    <Typography fontSize={11} fontWeight="bold">
                      Complemento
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

                {/* <Grid item xs={12}></Grid> */}

                {!isDireccionVacia() && (
                  <>
                    <Grid item xs={12}>
                      La dirección seleccionada es:
                    </Grid>
                    <Grid item xs={18} p={3} textAlign="center">
                      <Typography
                        fontSize={isMobile ? 24 : 36}
                        fontWeight="bold"
                      >
                        {viaPrimaria} {numeroViaPrimaria} {letraViaPrimaria}
                        {numeroLetraViaPrincipal} {sufijoValue} #{" "}
                        {numeroViaSecundaria} {letraViaSecundaria ? "" : " "}
                        {letraViaSecundaria}
                        {numeroViaGeneradora == "-"
                          ? ""
                          : numeroViaGeneradora}{" "}
                        {sufijo2Value} - {complemento}
                      </Typography>
                    </Grid>
                  </>
                )}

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

                {!isDireccionVacia() && listaDirecciones.length == 0 && (
                  <div style={{ marginTop: "2em" }}>
                    <Typography fontSize={18} fontWeight="bold">
                      No se han encontrado direcciones
                    </Typography>
                  </div>
                )}
              </Grid>
              {!isDireccionVacia() && (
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
                        /* bgcolor: `${"warning.light"}` */
                      }}
                    >
                      Limpiar
                    </Button>
                    <Button
                      onClick={setValueDireccion}
                      variant="contained"
                      disabled={radioSelectedValue.length === 0}
                      startIcon={<CheckIcon />}
                      sx={{ bgcolor: `${"certificate.secondary"}` }}
                    >
                      Seleccionar Dirección
                    </Button>
                  </div>
                </Grid>
              )}
            </Grid>

            {listaDirecciones.length != 0 && (
              <Grid item xs={16} sm={6}>
                <Grid item xs={16} sm={16} p={0} textAlign="left">
                  {listaDirecciones.length == 0 ? (
                    <Typography fontSize={14} fontWeight="bold">
                      No se han encontrado direcciones
                    </Typography>
                  ) : (
                    <Typography fontSize={14} fontWeight="bold">
                      Se han encontrado {listaDirecciones.length} direcciones
                      similares, seleccione la deseada
                    </Typography>
                  )}
                </Grid>

                <List sx={{ width: "100%", overflow: "auto", maxHeight: 500 }}>
                  {/* {listaDirecciones.map((item, index) => (
                <><ListItem>
                  {/* <ListItemAvatar>
                  <Avatar>
                    <PlaceIcon />
                  </Avatar>
                </ListItemAvatar> */}
                  {/* <Radio
                  color="primary"
                  name="rb-Actividades"
                  value={item.attributes.direccion_nueva}
                  inputProps={{ 'aria-labelledby': labelId }}
                /> */}
                  {/* <ListItemText
                    primary={<>
                      <strong style={{ fontSize: '13px', color: 'green' }}>
                        {item.attributes.direccion_nueva}
                      </strong>
                    </>}
                    secondary={<>
                      <strong style={{ fontSize: '11px' }}>{item.attributes.numero_predial}</strong>
                    </>} /> */}
                  {/* </ListItem><Divider variant="inset" component="li" /></> */}
                  {/* ))}
                   */}
                  {listaDirecciones.map((value, i) => {
                    const labelId = `checkbox-list-label-${value}`;
               
                    return (
                      <>
                        <ListItem translate="no" className="notranslate"
                          key={`${value} - ${i}`}
                          secondaryAction={
                            <Radio
                              color="primary"
                              name="rb-Direcciones"
                              value={value.attributes.Direccion}
                              checked={
                                radioSelectedValue[1] ===
                                //value.attributes.Nombre_Predio
                                value.attributes.OBJECTID
                              }
                              onClick={(event) =>
                                handleChangeRadioSelectedValue(event, value)
                              }
                              inputProps={{ "aria-labelledby": labelId }}
                            />
                          }
                          disablePadding
                        >
                          <ListItemAvatar>
                            <Avatar>
                              <PlaceIcon />
                            </Avatar>
                          </ListItemAvatar>
                          <ListItemButton role={undefined} dense>
                            <ListItemText
                              id={labelId}
                              primary={
                                <>
                                  <strong
                                    style={{ fontSize: "13px", color: "green" }}
                                  >
                                    {value.attributes.Direccion}
                                  </strong>
                                </>
                              }
                              secondary={
                                <>
                                  <strong style={{ fontSize: "11px" }}>
                                    {value.attributes.Codigo_1}
                                  </strong>
                                </>
                              }
                            />
                          </ListItemButton>
                        </ListItem>
                        <Divider variant="inset" component="li" />
                      </>
                    );
                  })}
                </List>
              </Grid>
            )}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleClose}
            color="primary"
            sx={
              {
                /* bgcolor: `${"grey.300"}`  */
              }
            }
          >
            Cerrar
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default DireccionComponente;
