import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  Step,
  StepLabel,
  Stepper,
} from "@mui/material";

import dayjs from "dayjs";

import axios from "axios";
import useAuthStore from "../../../../global/store/authStore";
import { FirstForm } from "./IndicadoresComponentes/PrimerPasoFormComponente";
import { SecondForm } from "./IndicadoresComponentes/SegundoPasoFormComponente";
import { ThirdForm } from "./IndicadoresComponentes/TercerPasoFormComponente";
import RevisionComponente from "./IndicadoresComponentes/RevisionComponente";
import ConfirmDialog from "../../../../global/utils/ConfirmDialog";
import fetchWithAuth from "../../../../global/utils/refreshToken";

export const CreateFichaComponent = ({ open, setOpen, indicador }) => {
  const user = useAuthStore((state) => state.user);

  const [openConfirm, setOpenConfirm] = useState(false);
  const [contentConfirmDialog, setContentConfirmDialog] = useState("");
  const [activeStep, setActiveStep] = useState(0);
  const [estado, setEstado] = useState({});
  const [comboData, setComboData] = useState({
    sectores: [],
    modulos: [],
    entidades: [],
    unidades: [],
    periodicidades: [],
    fuenteLineaBase: [],
  });

  const [error, setError] = useState("");

  const [isEditable, setIsEditable] = useState(true);

  const [formulario, setFormulario] = useState({
    nombre: "",
    sector: "",
    modulo: "",
    entidad: "",
    metodologia: "",
    formula: "",
    rezago: "",
    serie: "",
    fuentes: "",
    unidad: "",
    periodicidad: "",
    lineaBase: "",
    fechaLineaBase: "",
    fuenteLineaBase: "",
    fuentesInformacion: "",
    fuentesInformacionUrl: "",
    observaciones: "",
  });

  const [metas, setMetas] = useState([
    { id: crypto.randomUUID(), anio: "", valor: "" },
  ]);
  const [metasEliminar, setMetasEliminar] = useState([]);

  const [openRevisionDialog, setOpenRevisionDialog] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    setFormulario({
      nombre: "",
      sector: "",
      modulo: "",
      entidad: "",
      metodologia: "",
      formula: "",
      rezago: "",
      serie: "",
      fuentes: "",
      unidad: "",
      periodicidad: "",
      lineaBase: "",
      fechaLineaBase: "",
      fuenteLineaBase: "",
      fuentesInformacion: "",
      fuentesInformacionUrl: "",
      observaciones: "",
    });

    const fetchComboData = async () => {
      const data = await getComboData();
      setComboData(data);

      console.log(indicador);
      if (indicador?.fichaIndicador) {
        indicador = indicador?.fichaIndicador;
      }
      if (indicador) {
        setIsEditable(false);

        const metasGob = await getMetasGobierno(indicador.indId);
        const metasFormatted = metasGob.map((m) => ({
          id: m.megId,
          anio: m.megAno,
          valor: m.megValor,
        }));
        setMetas(metasFormatted);
        setMetasEliminar([]);

        const estadoIndicador = await getEstadoIndicador(indicador.indId);
        setEstado(estadoIndicador);

        console.log("estadoIndicador", estadoIndicador);

        if (estadoIndicador.estado == "DEVUELTO") {
          setContentConfirmDialog(
            "El indicador se encuentra en estado DEVUELTO, al editar el indicador se cambiará a estado CORREGIDO y pasará a revisión para su posible publicación."
          );
        } else if (
          estadoIndicador.estado == "CORREGIDO" ||
          estadoIndicador.estado == "GENERADO"
        ) {
          setContentConfirmDialog("¿Desea editar el indicador?");
        }

        function parseFecha(fechaStr) {
          if (!fechaStr) return null;
          const [anio, mes, dia] = fechaStr.split("-");
          return dayjs(`${anio}-${mes}-${dia}`);
        }

        setFormulario({
          nombre: indicador.indNombreIndicador || "",
          sector: indicador.fkSector?.secId || "",
          modulo: indicador.fkModuloComponente?.modId || "",
          entidad: indicador.fkEntidad || "",
          metodologia: indicador.indMetodologiaMedicion || "",
          formula: indicador.indFormulaCalculo || "",
          rezago: indicador.indDiasDeRezago || "",
          serie: indicador.indSerieDisponiple || "",
          fuentes: indicador.indFuenteDeInformacion || "",
          unidad: indicador.fkUnidadDeMedida?.unmId || "",
          periodicidad: indicador.fkPrioridadDeMedicion?.prdId || "",
          lineaBase: indicador.indLineaBase || "",
          fuenteLineaBase: indicador.fkFuenteLineabase?.flbId || "",
          fuentesInformacion: indicador.indFuenteDeInformacion || "",
          fuentesInformacionUrl: indicador?.indUrlFuenteInfo, // <-- si tienes campo para esto
          fechaLineaBase: parseFecha(indicador.indFechaLineabase),
          observaciones: indicador.indObservaciones || "",
        });
      } else {
        setFormulario({
          nombre: "",
          sector: "",
          modulo: "",
          entidad: "",
          metodologia: "",
          formula: "",
          rezago: "",
          serie: "",
          fuentes: "",
          unidad: "",
          periodicidad: "",
          lineaBase: "",
          fechaLineaBase: null,
          fuenteLineaBase: "",
          fuentesInformacion: "",
          fuentesInformacionUrl: "",
          observaciones: "",
        });
        setMetas([{ anio: "", valor: "" }]);
        setIsEditable(true);
      }
    };
    fetchComboData();
  }, [indicador]);

  useEffect(() => {
    setActiveStep(0);
  }, [open]);

  const getComboData = async () => {
    const urlBase = import.meta.env.VITE_REACT_APP_API_URL_ALT;
    try {
      const [
        sectoresRes,
        modulosRes,
        entidadesRes,
        unidadesRes,
        periodicidadesRes,
        fuenteLineaBaseRes,
      ] = await Promise.all([
        /* axios.get(`${urlBase}/indicadores/sector`),
        axios.get(`${urlBase}/indicadores/modulo`),
        axios.get(`${urlBase}/indicadores/entidad`),
        axios.get(`${urlBase}/indicadores/unidadDeMedida`),
        axios.get(`${urlBase}/indicadores/periodicidad`),
        axios.get(`${urlBase}/indicadores/fuenteLineaBase`), */
        fetchWithAuth(`${urlBase}/indicadores/sector`),
        fetchWithAuth(`${urlBase}/indicadores/modulo`),
        fetchWithAuth(`${urlBase}/indicadores/entidad`),
        fetchWithAuth(`${urlBase}/indicadores/unidadDeMedida`),
        fetchWithAuth(`${urlBase}/indicadores/periodicidad`),
        fetchWithAuth(`${urlBase}/indicadores/fuenteLineaBase`),
      ]);
      return {
        sectores: sectoresRes.data,
        modulos: modulosRes.data,
        entidades: entidadesRes.data,
        unidades: unidadesRes.data,
        periodicidades: periodicidadesRes.data,
        fuenteLineaBase: fuenteLineaBaseRes.data,
      };
    } catch (error) {
      console.error("Error obteniendo combos:", error);
      return {};
    }
  };

  const getMetasGobierno = async (idFicha) => {
    try {
      const urlBase = import.meta.env.VITE_REACT_APP_API_URL_ALT;
      const response = await fetchWithAuth(
        `${urlBase}/indicadores/meta/${idFicha}`
      );
      return response.data;
    } catch (error) {
      console.error("Error obteniendo metas de gobierno:", error);
      return [];
    }
  };

  const getEstadoIndicador = async (idFicha) => {
    try {
      const urlBase = import.meta.env.VITE_REACT_APP_API_URL_ALT;
      const response = await fetchWithAuth(
        `${urlBase}/indicadores/estado-actual/${idFicha}`
      );
      return response.data;
    } catch (error) {
      console.error("Error obteniendo estado del indicador:", error);
      return [];
    }
  };

  const addMeta = () => {
    setMetas((prevMetas) => [
      ...prevMetas,
      { id: crypto.randomUUID(), anio: "", valor: "" },
    ]);
  };

  const removeMeta = (index) => {
    setMetasEliminar((prev) => [...prev, metas[index]]);
    setMetas((prevMetas) => {
      if (prevMetas.length === 1) return prevMetas; // Evita dejarlo vacío
      const updated = [...prevMetas];
      updated.splice(index, 1);
      return updated;
    });
  };

  const handleMetaChange = (index, field, value) => {
    setMetas((prevMetas) => {
      const updatedMetas = [...prevMetas];
      updatedMetas[index] = {
        ...updatedMetas[index],
        [field]: value,
      };
      return updatedMetas;
    });
  };

  const steps = ["Datos Base", "Medidas", "Fuentes"];

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const crearMetas = async (idFicha) => {
    const urlBase = import.meta.env.VITE_REACT_APP_API_URL_ALT;

    try {
      const metasData = metas.map((meta) => ({
        valor: meta.valor,
        year: `${meta.anio}`,
        idFicha: idFicha,
      }));

      const response = await fetchWithAuth(`${urlBase}/indicadores/meta`, {
        method: "POST",
        data: {
          metas: metasData,
        },
      });

      /* const response = axios.post(`${urlBase}/indicadores/meta`, {
        metas: metasData,
      }); */
    } catch (error) {
      console.error("Error:", error);
      return {};
    }
  };

  const editarMetas = (idFicha) => {
    const urlBase = import.meta.env.VITE_REACT_APP_API_URL_ALT;

    try {
      const metasData = metas.map((meta) => {
        if (meta?.id?.includes("-")) {
          delete meta.id;
        }
        return {
          ...meta,
          year: `${meta.anio}`,
          idFicha,
        };
      });

      const metaAEliminar = metasEliminar.map((metas) => metas.id);

      const payload = {
        metasAEliminar: metaAEliminar,
        metasAEditar: metasData,
      };
      console.log("EDITAR METAAAAAAAS", payload);

      const response = fetchWithAuth(
        `${urlBase}/indicadores/meta/actualizar`,

        { data: { ...payload }, method: "POST" }
      );
    } catch (error) {
      console.error("Error:", error);
      return {};
    }
  };

  function metasSonValidas(metas) {
    return metas.length > 0 && metas.every((meta) => meta.anio && meta.valor);
  }

  function hayAniosDuplicados(metas) {
    const anios = metas.map((m) => `${m.anio}`);
    const setAnios = new Set(anios);
    console.log(setAnios);

    return setAnios.size !== anios.length;
  }

  const crearEstadoFicha = async (
    idFicha,
    { nuevoEstado = null, observacion = "" }
  ) => {
    const urlBase = import.meta.env.VITE_REACT_APP_API_URL_ALT;

    console.log(
      "CREANDO ESTADOS",
      nuevoEstado,
      observacion,
      nuevoEstado ?? (estado?.estado == "DEVUELTO" ? "CORREGIDO" : "GENERADO")
    );

    try {
      const estadoFicha = {
        fkFichaIndicador: idFicha,
        estado:
          nuevoEstado ??
          (estado?.estado == "DEVUELTO" ? "CORREGIDO" : "GENERADO"),
        observacion: observacion,
        usuarioCreador: nuevoEstado ? indicador?.usuarioCreador?.id : user.id, //TODO: Cambiar a usuario que habia si es publicado
        usuarioValidador: 1,
      };
      return await fetchWithAuth(`${urlBase}/indicadores/estado`, {
        data: { ...estadoFicha },
        method: "POST",
      });
    } catch (error) {
      console.error("Error :", error);
      return {};
    }
  };

  const finishForm = async () => {
    const {
      nombre,
      metodologia,
      formula,
      rezago,
      lineaBase,
      fechaLineaBase,
      fuenteLineaBase,
      fuentesInformacion,
      serie,
      unidad,
      sector,
      entidad,
      modulo,
      periodicidad,
      observaciones,
    } = formulario;

    if (
      !nombre ||
      !metodologia ||
      !formula ||
      rezago === undefined ||
      lineaBase === undefined ||
      !fechaLineaBase ||
      !fuenteLineaBase ||
      !fuentesInformacion ||
      !unidad ||
      !sector ||
      entidad === undefined ||
      !modulo ||
      !periodicidad
    ) {
      setError("Por favor, completa todos los campos.");
      return;
    }

    if (hayAniosDuplicados(metas)) {
      setError("Hay años duplicados en las metas. Por favor, revise.");
      return;
    }

    const payload = {
      indNombreIndicador: formulario.nombre,
      indMetodologiaMedicion: formulario.metodologia,
      indFormulaCalculo: formulario.formula,
      indDiasDeRezago: formulario.rezago,
      indLineaBase: Number(formulario.lineaBase),
      indFechaLineabase: new Date(formulario.fechaLineaBase).toISOString(), // asegúrate que sea formato ISO
      fkFuenteLineabase: formulario.fuenteLineaBase,
      indFuenteDeInformacion: formulario.fuentesInformacion,
      //indSerieDisponiple: formulario.serie,
      indSerieDisponiple: "",
      fkUnidadDeMedida: formulario.unidad,
      fkSector: formulario.sector,
      fkEntidad: Number(formulario.entidad),
      fkModuloComponente: formulario.modulo,
      fkPrioridadDeMedicion: formulario.periodicidad,
      indObservaciones: formulario.observaciones,
      indUrlFuenteInfo: formulario.fuentesInformacionUrl,

      // Campos no presentes aún en tu form
      indDescripcionIndicador: "", // podrías usar "observaciones" o agregar uno nuevo
      indFuncionarioResponsable: "",
      indCargoResponsable: "",
      indCorreoE: "",
      indTelefono: "",
      indFuncionarioAprobacion: "",
      indCargoAprobacion: "",
      indFechaDeAprobacion: null,
      indOtraUnidad: "",
      indEstadoIndicador: 0, // por defecto
      fkDependencia: 1,
      fkDependenciaAprobacion: null,
      fkEntidadResponsable: null,
      fkIdResponsable: user.id,
    };

    console.log("finish", payload);
    console.log("user", user);
    console.log("metas", metas);
    console.log(
      new Date(formulario.fechaLineaBase).toISOString(),
      typeof formulario.fechaLineaBase
    );

    const urlBase = import.meta.env.VITE_REACT_APP_API_URL_ALT;

    //? EDICION DE LA FICHA
    if (indicador && isEditable) {
      try {
        console.log(indicador);

        const response = await fetchWithAuth(
          `${urlBase}/indicadores/ficha/${indicador?.fichaIndicador?.indId}`,
          { method: "PUT", data: { ...payload } }
        );
        const idFicha = response.data.ficha.indId;

        /* const nuevoEstado =
          indicador.estado == "GENERADO"
            ? "GENERADO"
            : indicador.estado == "DEVUELTO"
            ? "CORREGIDO"
            : indicador.estado == "CORREGIDO"
            ? "CORREGIDO"
            : ""; */

        let nuevoEstado = "";
        let obsEstado = "";
        if (indicador.estado === "GENERADO") {
          nuevoEstado = "GENERADO";

          obsEstado = "Se editó el indicador.";
        } else if (indicador.estado === "DEVUELTO") {
          nuevoEstado = "CORREGIDO";
          obsEstado = "Se corrigió el indicador.";
        } else if (indicador.estado === "CORREGIDO") {
          nuevoEstado = "CORREGIDO";
          obsEstado = "Se corrigió el indicador.";
        }

        const responseEstado = await crearEstadoFicha(idFicha, {
          nuevoEstado: nuevoEstado,
          observacion: obsEstado,
        });

        if (metasSonValidas(metas)) {
          const responseMetas = await editarMetas(idFicha);
        }

        setOpen(false);
        setError("");
      } catch (error) {
        setError("Ocurrió un error. Intentalo después");
        console.error(error);
      }
    } else {
      //? CREACION DE LA FICHA
      try {
        const response = await fetchWithAuth(`${urlBase}/indicadores/ficha`, {
          data: { ...payload },
          method: "POST",
        });
        const idFicha = response.data.indId;

        if (metasSonValidas(metas)) {
          const responseMetas = await crearMetas(idFicha);
        }

        const responseEstado = await crearEstadoFicha(idFicha, {
          observacion: "Se creó nuevo indicador",
        });

        setOpen(false);
        setError("");
        setFormulario({});
        setActiveStep(0);
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="lg"
        keepMounted
      >
        <DialogTitle>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <span>
              Crear nuevo indicador
              {indicador && <>(Estado: {estado?.estado} )</>}
              {error != "" && (
                <span style={{ color: "red" }}> Error: {error}</span>
              )}
            </span>

            <div style={{ display: "flex", gap: "0.2em" }}>
              {indicador &&
                user.rol == "admin" &&
                estado?.estado != "PUBLICADO" && (
                  <calcite-button
                    kind="brand"
                    scale="s"
                    onClick={() => {
                      setOpenRevisionDialog(true);
                    }}
                    title="Hacer revisión"
                    icon-start="survey"
                  ></calcite-button>
                )}

              {indicador && estado?.estado != "PUBLICADO" && (
                <calcite-button
                  kind="brand"
                  scale="s"
                  onClick={() => {
                    setIsEditable((prev) => !prev);
                  }}
                  title="Editar indicador"
                  icon-start="pencil"
                ></calcite-button>
              )}

              <calcite-button
                kind="neutral"
                scale="s"
                onClick={() => {
                  setOpen(false);
                }}
                title="Cerrar"
                icon-start="x"
              ></calcite-button>
            </div>
          </div>
        </DialogTitle>
        <Box sx={{ padding: "1em", width: "100%", height: "70vh" }}>
          <Stepper activeStep={activeStep} sx={{ width: "100%" }}>
            {steps.map((s) => {
              return (
                <Step key={s}>
                  <StepLabel>{s}</StepLabel>
                </Step>
              );
            })}
          </Stepper>

          {activeStep === 0 && (
            <FirstForm
              formulario={formulario}
              handleChange={handleChange}
              comboData={comboData}
              isEditable={isEditable}
            />
          )}
          {activeStep === 1 && (
            <SecondForm
              formulario={formulario}
              handleChange={handleChange}
              comboData={comboData}
              metas={metas}
              handleMetaChange={handleMetaChange}
              addMeta={addMeta}
              removeMeta={removeMeta}
              setFormulario={setFormulario}
              isEditable={isEditable}
            />
          )}
          {activeStep === 2 && (
            <ThirdForm
              formulario={formulario}
              handleChange={handleChange}
              isEditable={isEditable}
            />
          )}

          <Button
            color="inherit"
            disabled={activeStep === 0}
            onClick={handleBack}
            sx={{
              mr: 1,
              position: "absolute",
              bottom: 0,
              left: 0,
            }}
          >
            Atras
          </Button>

          <div
            style={{
              position: "absolute",
              bottom: 2,
              right: 2,
            }}
          >
            {/*   {user.rol == "admin" &&
              activeStep === steps.length - 1 &&
              indicador && (
                <Button
                  onClick={async () => {
                    const response = await crearEstadoFicha(
                      indicador?.fichaIndicador?.indId,
                      {
                        nuevoEstado: "PUBLICADO",
                      }
                    );
                    console.log(response);

                    setOpen(false);
                  }}
                >
                  Publicar Indicador
                </Button>
              )} */}
            <Button
              onClick={
                activeStep === steps.length - 1
                  ? isEditable
                    ? indicador
                      ? () => setOpenConfirm(true)
                      : finishForm
                    : null
                  : handleNext
              }
              disabled={activeStep === steps.length - 1 && !isEditable}
            >
              {activeStep === steps.length - 1
                ? isEditable
                  ? indicador
                    ? "Editar Indicador"
                    : "Generar indicador"
                  : ""
                : "Siguiente"}
            </Button>
          </div>
        </Box>
      </Dialog>
      <ConfirmDialog
        open={openConfirm}
        title="¿Editar indicador?"
        content={contentConfirmDialog}
        confirmText="Sí, editar"
        cancelText="No"
        onConfirm={async () => {
          await finishForm();
          setOpenConfirm(false);
        }}
        onCancel={() => setOpenConfirm(false)}
        disabled={false}
      />
      {indicador && user.rol == "admin" && (
        <RevisionComponente
          open={openRevisionDialog}
          setOpen={setOpenRevisionDialog}
          indicador={indicador?.fichaIndicador}
          estadoFicha={indicador}
          usuario={indicador?.usuarioCreador}
          onClose={() => {
            setOpen(false);
          }}
        />
      )}
    </>
  );
};
