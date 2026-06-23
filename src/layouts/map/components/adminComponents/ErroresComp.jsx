import { Box, Modal, Typography } from "@mui/material";
import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";

import { formatHour } from "../../../../global/utils/formatHour";
import { closeAllExpands } from "../../../../global/utils/expandStore";
import {
  consultarGeometriaReferencia,
  GlobalVars,
} from "../../sharedMapFunctions/SharedMapFunctions";

const style = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  maxWidth: "lg",
  maxHeight: "lg",
  height: { lg: "80%", xs: "90%" },
  width: { lg: "80%", xs: "90%" },
  /* width: "130vh",
  height: "80vh", */
  bgcolor: "background.paper",

  boxShadow: 24,
  p: 4,
};

export const ErroresComponent = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const [errores, setErrores] = useState([]);
  const [selectedCert, setSelectedCert] = useState(null);
  const selectRef = useRef();

  const [pageSize, setPageSize] = useState(30);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      console.log("cambió", width > 1200);
      setPageSize(width > 1200 ? 30 : 15);
    };

    handleResize(); // Ejecuta al montar

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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

  const estados = {
    1: "Sin atender",
  };

  const onChangeSelectedCert = useCallback((e) => {
    setSelectedCert(e);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const select = selectRef.current;
      if (select) {
        select.addEventListener("calciteComboboxChange", (e) => {
          onChangeSelectedCert(e.target.value);
        });
      }

      return () => {
        if (select) {
          select.removeEventListener(
            "calciteComboboxChange",
            onChangeSelectedCert
          );
        }
      };
    }, 100);
    return () => {
      clearTimeout(timeout); // Limpia el timeout si el componente se desmonta o se vuelve a renderizar
    };
  }, []);

  const getErrores = async () => {
    try {
      setLoading(true);

      const url = new URL(
        `${
          import.meta.env.VITE_REACT_APP_API_URL_ALT
        }/consulta/reportar/reportes`
      );

      if (selectedCert) {
        url.searchParams.append("idCert", selectedCert);
      }

      const result = await axios.get(url.toString());

      if (result.status == 200) {
        const data = result.data.sort(
          (a, b) =>
            new Date(b.logFecha).getTime() - new Date(a.logFecha).getTime()
        );

        setLoading(false);
        return data;
      } else {
        return null;
      }
    } catch (error) {
      console.log("Ha ocurrido un error");
      setLoading(false);
      return [];
    }
  };

  useEffect(() => {
    getErrores().then((res) => {
      setErrores(res);
      setLoading(false);
    });
  }, [selectedCert]);

  const onErrorClick = (item) => {
    setLoading(true);
    consultarGeometriaReferencia(item.logReferencia.substring(5), (result) => {
      setLoading(false);
      if (result.error) {
        console.error("Error al consultar la geometría:", result.error);
        GlobalVars.viewMap.openPopup({
          title: "Error",
          content: "No se encontró la geometría.",
        });
        return;
      }

      setOpen(false);
      closeAllExpands();

      const { geometria } = result;
      let target = geometria;

      // Si la geometría tiene un extent (como un polígono o un grupo de features), usamos su extent
      if (geometria.extent) {
        target = geometria.extent;
      }

      GlobalVars.viewMap
        .goTo({
          target: target,
        })
        .then(() => {
          GlobalVars.viewMap.graphics.addMany([geometria]);
        });
    });
  };

  return (
    <>
      <Modal
        open={open}
        onClose={() => {
          setOpen(false);
        }}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div
            style={{
              width: "100%",
              height: "90%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.5em",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                padding: ".5em",
                display: "flex",
                gap: "0.2em",
              }}
            >
              <calcite-button
                icon-start="x"
                kind="brand"
                appearance="outline"
                scale="s"
                onClick={() => {
                  setOpen(false);
                }}
              ></calcite-button>
            </div>

            {errores != null && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  width: "100%",
                  justifyContent: "center",
                }}
              >
                <calcite-label>
                  <Typography variant="subtitle1" component="h2">
                    Filtrar por tipo de certificado
                  </Typography>
                  <calcite-combobox
                    label="Seleccionar"
                    value={selectedCert}
                    selection-mode="single"
                    style={{ maxWidth: "15em" }}
                    ref={selectRef}
                  >
                    {/* <calcite-combobox-item key="0" value="" heading="Todos" /> */}
                    {Object.keys(tipoCertMap).map((item) => (
                      <calcite-combobox-item
                        key={tipoCertMap[item]}
                        value={tipoCertMap[item]}
                        heading={item.capitalize()}
                      ></calcite-combobox-item>
                    ))}
                  </calcite-combobox>
                </calcite-label>
              </div>
            )}

            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {loading ? (
                <>
                  <calcite-loader
                    active
                    label="Cargando gráfico..."
                  ></calcite-loader>
                </>
              ) : errores.length === 0 ? (
                <>
                  <p style={{ color: "gray", textAlign: "center" }}>
                    No hay datos para mostrar
                  </p>
                </>
              ) : (
                //? TABLA

                <calcite-table
                  caption="Tabla de errores"
                  layout="auto"
                  page-size={pageSize}
                  scale="s"
                  selection-display="top"
                  selection-mode="none"
                  style={{ height: "90%", width: "100%" }}
                  striped
                >
                  <calcite-table-row slot="table-header">
                    <calcite-table-header
                      heading="ID del reporte"
                      //description="ID del reporte"
                    ></calcite-table-header>
                    <calcite-table-header
                      heading="Nombre de error"
                      description="Error reportado"
                    ></calcite-table-header>
                    <calcite-table-header
                      heading="Referencia"
                      description="Referencia del predio"
                    ></calcite-table-header>
                    <calcite-table-header
                      heading="Dirección"
                      description="Dirección del predio"
                    ></calcite-table-header>

                    <calcite-table-header
                      heading="Cetificado"
                      description="Certificado reportado"
                    ></calcite-table-header>
                    <calcite-table-header
                      heading="Estado"
                      description="Estado del reporte"
                    ></calcite-table-header>
                    <calcite-table-header
                      heading="Fecha"
                      description="Fecha de reporte"
                    ></calcite-table-header>
                    <calcite-table-header
                      heading="Acciones"
                      description="Acciones"
                    ></calcite-table-header>
                  </calcite-table-row>
                  {errores.map((item) => {
                    return (
                      <calcite-table-row key={item.logId + item.logReferencia}>
                        <calcite-table-cell>{item.logId}</calcite-table-cell>
                        <calcite-table-cell>
                          {item.logObservacion}
                        </calcite-table-cell>
                        <calcite-table-cell>
                          {item.logReferencia}
                        </calcite-table-cell>
                        <calcite-table-cell>
                          {item.logDireccion}
                        </calcite-table-cell>
                        <calcite-table-cell>
                          {item.logFkTipoCert.tpcNomTipoCert.capitalize()}
                        </calcite-table-cell>
                        <calcite-table-cell>
                          {estados[item.logEstado]}
                        </calcite-table-cell>
                        <calcite-table-cell>
                          {formatHour(item.logFecha)}
                        </calcite-table-cell>
                        <calcite-table-cell>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "center",
                            }}
                          >
                            <calcite-button
                              icon-start="pin"
                              kind="brand"
                              scale="s"
                              onClick={() => onErrorClick(item)}
                            ></calcite-button>
                          </div>
                        </calcite-table-cell>
                      </calcite-table-row>
                    );
                  })}
                </calcite-table>
              )}
            </div>
          </div>
        </Box>
      </Modal>
    </>
  );
};
