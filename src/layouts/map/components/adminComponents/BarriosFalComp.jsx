import { useEffect, useState } from "react";
import axios from "axios";

import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";

import Typography from "@mui/material/Typography";

import { Pie } from "react-chartjs-2";
//import { Bar } from "react-chartjs-2";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { exportToExcel } from "../../../../global/utils/toXlsx";

ChartJS.register(ArcElement, Tooltip, Legend);

/* import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend); */

/* export const AdminLogsComponente = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [orden, setOrden] = useState("desc");

  const selectRef = useRef();

  const obtenerServicios = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_REACT_APP_API_URL_ALT}/consulta/barrios/log`
      );
      setData(response.data);
    } catch (error) {
      console.error("Error al obtener datos:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    obtenerServicios();
  }, []);

  const handleOrdenChange = useCallback((value) => {
    setOrden(value);
    
  }, [])
  useEffect(() => {
    const selectElement = selectRef.current;

    const handleChange = (event) => {
      const value = event.target.value;
      handleOrdenChange(value);
    };

    if (selectElement) {
      selectElement.addEventListener("calciteSelectChange", handleChange);
    }

    return () => {
      if (selectElement) {
        selectElement.removeEventListener("calciteSelectChange", handleChange);
      }
    };
  }, [handleOrdenChange]);

  const ordenarDatos = (datos, orden) => {
    return [...datos].sort((a, b) => {
      const fechaA = new Date(a.fecha);
      const fechaB = new Date(b.fecha);
      return orden === "asc" ? fechaA - fechaB : fechaB - fechaA;
    });
  };

  const dataOrdenada = ordenarDatos(data, orden);

  return (
    <div style={{ maxHeight: "50vh", overflow: "auto" }}>
      <calcite-block open>
        <h3 style={{ padding: "0 1rem" }}>Reporte de barrios</h3>

        {loading ? (
          <calcite-loader
            active
            type="indeterminate"
            label="Cargando datos..."
          ></calcite-loader>
        ) : (
          <>
            <calcite-label style={{margin: '0 1em '}}> 
              Ordenar por fecha:
              <calcite-select ref={selectRef} value={orden}>
                <calcite-option
                  value="desc"
                  label="Más recientes primero"
                ></calcite-option>
                <calcite-option
                  value="asc"
                  label="Más antiguos primero"
                ></calcite-option>
              </calcite-select>
            </calcite-label>
            {dataOrdenada.map((item) => (
              <calcite-card key={item.id} style={{ margin: "1rem" }}>
                <span slot="title">{item.barrio || "Sin barrio"}</span>
                <div slot="subtitle">
                  <span>{new Date(item.fecha).toLocaleString()}</span>

                  <p>
                    <strong>Dirección:</strong>{" "}
                    {item.direccion || "No disponible"}
                  </p>
                  <p>
                    <strong>Referencia:</strong>{" "}
                    {item.referencia || "No disponible"}
                  </p>
                </div>
              </calcite-card>
            ))}
          </>
        )}
      </calcite-block>
    </div>
  );
}; */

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
  height: { "lg": "80%", xs: "90%" },
  width: { "lg": "80%", xs: "90%" },
  /*   width: "100vh",
    height: "80vh", */
  bgcolor: "background.paper",

  boxShadow: 24,
  p: 4,
};

export const BarriosFaltantesComponente = ({ open, setOpen }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const obtenerBarrios = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_REACT_APP_API_URL_ALT}/consulta/barrios/log`
      );
      return response.data;
    } catch (error) {
      console.error("Error al obtener datos:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    obtenerBarrios().then((barrios) => {
      const barriosF = agruparPorBarrio(barrios);
      setData(barriosF);
    });
  }, []);

  const agruparPorBarrio = (barrrios) => {
    const mapa = new Map();
    barrrios.forEach(({ barrio }) => {
      if (!barrio) return;
      mapa.set(barrio, (mapa.get(barrio) || 0) + 1);
    });

    return Array.from(mapa.entries()).map(([key, value]) => ({
      barrio: key,
      total: value,
    })).sort((a, b) => b.total - a.total);
  };

  const TablaBarrios = ({ barrios, size = "s" }) => {
    //const cantidadCerts = barrios.reduce((a, b) => a + b.total, 0);

    return (
      <>
        <calcite-table
          style={{ width: "100%", height: "100%" }}
          caption="Tabla de barrios"
          numbered
          layout="auto"
          page-size="10"
          scale={size}
          selection-display="top"
          selection-mode="none"
          striped
        >
          <calcite-table-row slot="table-header">
            <calcite-table-header
              heading="Nombre "
              description="Nombre del barrio"
            ></calcite-table-header>
            <calcite-table-header
              heading="Cantidad"
              description="Cantidad de certificados"
            ></calcite-table-header>
          </calcite-table-row>
          {barrios.map((barrio) => (
            
              <calcite-table-row key={`${barrio.barrio},${barrio.total}`}>
                <calcite-table-cell>{barrio.barrio}</calcite-table-cell>

                <calcite-table-cell>
                  {barrio.total.toLocaleString("es-CO")}
                </calcite-table-cell>
              </calcite-table-row>
            
          ))}
        </calcite-table>
      </>
    );
  };

  return (
    <Modal
      open={open}
      onClose={() => {
        setOpen(false);
      }}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <h3 style={{ textAlign: "center" }}>Barrios sin Ficha</h3>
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
              exportToExcel(
                data,
                `Estadistica de Barrios sin Ficha (${new Date().toLocaleString()})`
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
        {loading ? (
          <calcite-loader active label="Cargando gráfico..."></calcite-loader>
        ) : data.length === 0 ? (
          <p style={{ color: "gray", textAlign: "center" }}>
            No hay datos para mostrar
          </p>
        ) : (
          <>
            <TablaBarrios barrios={data} size="m" />
          </>
        )}
      </Box>
    </Modal>
  );
};
