import React, { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import axios from "axios";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import fetchWithAuth from "../../../../../global/utils/refreshToken";

const EstadosComponente = ({
  open,
  onClose,
  title = "Bitácora",
  fichaIndicador,
}) => {
  const [historial, setHistorial] = useState([]);

  const getHistorialEstados = async (idFicha) => {
    try {
      const urlBase = import.meta.env.VITE_REACT_APP_API_URL_ALT;
      const response = await fetchWithAuth(
        `${urlBase}/indicadores/historial-estados/${idFicha}`
      );
      return response.data;
    } catch (error) {
      console.error("Error obteniendo metas de gobierno:", error);
      return [];
    }
  };

  useEffect(() => {
    if (fichaIndicador) {
      let indicador;
      if (fichaIndicador?.fichaIndicador) {
        indicador = fichaIndicador?.fichaIndicador;
      } else {
        indicador = fichaIndicador;
      }
      console.log(indicador.indId);

      getHistorialEstados(indicador.indId)
        .then((data) => {
          console.log(data);

          setHistorial(data);
        })
        .catch((e) => console.error(e));
    }
  }, [open, fichaIndicador]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth={"xl"}>
      <Box sx={{ p: 0 }}>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <calcite-table
            caption="Tabla de estados"
            style={{ width: "100%", height: "100%", overflow: "auto" }}
            scale="s"
            selection-mode="none"
            selection-display="top"
            page-size={15}
            striped
          >
            <calcite-table-row slot="table-header">
              <calcite-table-header heading="Estado"></calcite-table-header>
              <calcite-table-header heading="Fecha"></calcite-table-header>
              <calcite-table-header heading="Observación"></calcite-table-header>
              <calcite-table-header heading="Usuario responsable"></calcite-table-header>
              <calcite-table-header heading="Usuario validador"></calcite-table-header>
            </calcite-table-row>

            {historial.map((e) => (
              <calcite-table-row key={e.id}>
                <calcite-table-cell>
                 {e.estado}
                </calcite-table-cell>
                <calcite-table-cell>
                  {new Date(e.fecha_estado).toLocaleDateString()}{" "}
                  {new Date(e.fecha_estado).toLocaleTimeString()}
                </calcite-table-cell>
                <calcite-table-cell>{e.observacion}</calcite-table-cell>
                <calcite-table-cell>
                  {e.usuarioCreador.nombre}
                </calcite-table-cell>
                <calcite-table-cell>
                  {e.estado != "GENERADO" && e.estado != "CORREGIDO"
                    ? e.usuarioValidador?.nombre
                    : "-"}
                </calcite-table-cell>
              </calcite-table-row>
            ))}
          </calcite-table>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cerrar</Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default EstadosComponente;
