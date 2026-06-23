import { Box, Modal, Typography } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { formatHour } from "../../../../global/utils/formatHour";
import { exportToExcel } from "../../../../global/utils/toXlsx";
import fetchWithAuth from "../../../../global/utils/refreshToken";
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

export const UltimoLoginPorUsuarioComp = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      setLoading(true);

      const url = `${
        import.meta.env.VITE_REACT_APP_API_URL_ALT
      }/estadisticas/ultimoLoginPorUsuario`;

      //const result = await axios.get(url);
      const result = await fetchWithAuth(url);
      const data = result.data;
      setLoading(false);
      return data;
    } catch (error) {
      console.log("Ha ocurrido un error", error);
      setLoading(false);
      return [];
    }
  };

  useEffect(() => {
    getData().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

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
          <main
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
            <header
              style={{
                position: "absolute",
                top: 1,

                padding: ".5em",
                display: "flex",
                gap: "0.2em",
              }}
            >
              {/* Title */}
              <Typography variant="h5" gutterBottom>
                Ultimo ingreso por Usuario
              </Typography>
            </header>

            {/* Boton cerrar */}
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
                icon-start="download-to"
                kind="brand"
                scale="s"
                onClick={() => {
                  const formattedData = data.map(d => ({...d, ultimoLogin: formatHour(d.ultimoLogin, true)}))
                     
                  exportToExcel(
                    formattedData,
                    `Estadistica de ultimo ingreso por Usuario (${new Date().toLocaleString()})`
                  );
                }}
              ></calcite-button>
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

            <article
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
              ) : data.length === 0 ? (
                <>
                  <p style={{ color: "gray", textAlign: "center" }}>
                    No hay datos para mostrar
                  </p>
                </>
              ) : (
                <calcite-table
                  caption="Tabla de Login por usuarios"
                  layout="auto"
                  page-size="15"
                  scale="s"
                  selection-display="top"
                  selection-mode="none"
                  style={{ height: "90%", width: "100%" }}
                  striped
                >
                  <calcite-table-row slot="table-header">
                    <calcite-table-header
                      heading="Nombre del usuario"
                      //description="ID del reporte"
                    ></calcite-table-header>
                    <calcite-table-header
                      heading="Ultimo Login"
                      description="Fecha del ultimo login"
                    ></calcite-table-header>
                  </calcite-table-row>
                  {data.map((dato, i) => {
                    return (
                      <calcite-table-row key={i}>
                        <calcite-table-cell>
                          {dato.usuarioNombre}
                        </calcite-table-cell>
                        <calcite-table-cell>
                          {formatHour(dato.ultimoLogin, true)}
                        </calcite-table-cell>
                      </calcite-table-row>
                    );
                  })}
                </calcite-table>
              )}
            </article>
          </main>
        </Box>
      </Modal>
    </>
  );
};
