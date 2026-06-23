import { useEffect, useState } from "react";

import { BarriosFaltantesComponente } from "./adminComponents/BarriosFalComp";

import "./ActionButton.css";
import { TotalStatsComponente } from "./adminComponents/TotalPorComponente";
import { ErroresComponent } from "./adminComponents/ErroresComp";
import { closeAllExpands } from "../../../global/utils/expandStore";
import { UltimoLoginPorUsuarioComp } from "./adminComponents/UltimoLoginPorUsuarioComp";
import { NumeroLoginPorUsuarioComp } from "./adminComponents/NumeroLoginPorUsuarioComp";

export const AdminActionsComponent = () => {
  const [opcionSeleccionada, setOpcionSeleccionada] = useState(null);

  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(true);
  }, [opcionSeleccionada]);

  const opciones = [
    {
      id: 1,
      renderComponente: (openn, setOpenn) => (
        <BarriosFaltantesComponente open={openn} setOpen={setOpenn} />
      ),
      icon: "table",
      nombre: (
        <>
          Barrios <br /> (sin Ficha)
        </>
      ),
    },
    {
      id: 2,
      renderComponente: (openn, setOpenn) => (
        <TotalStatsComponente
          stat={"totalPorUsuario"}
          title="Cantidad de certificados por usuario"
          open={openn}
          setOpen={setOpenn}
        />
      ),
      icon: "graph-bar",
      nombre: (
        <>
          Certificados <br /> (por usuario)
        </>
      ),
    },
    {
      id: 3,
      renderComponente: (openn, setOpenn) => (
        <TotalStatsComponente
          stat={"totalPorCertificado"}
          title="Cantidad de certificados por Tipo"
          open={openn}
          /* handleClose={handleClose}
          handleOpen={handleOpen} */
          setOpen={setOpenn}
        />
      ),
      icon: "graph-bar",
      nombre: (
        <>
          Certificados <br /> (por tipo)
        </>
      ),
    },
    {
      id: 4,
      renderComponente: (openn, setOpenn) => (
        <TotalStatsComponente
          stat={"totalPorBarrios"}
          title="Cantidad de certificados por Barrio"
          open={openn}
          setOpen={setOpenn}
        />
      ),
      icon: "table",
      nombre: (
        <>
          Certificados <br /> (por Barrios)
        </>
      ),
    },
    {
      id: 5,
      renderComponente: (openn, setOpenn) => (
        <TotalStatsComponente
          stat={"totalPorYear"}
          title="Cantidad de certificados por Año"
          open={openn}
          setOpen={setOpenn}
        />
      ),
      icon: "graph-bar",
      nombre: (
        <>
          Certificados <br /> (por Año)
        </>
      ),
    },
    {
      id: 6,
      renderComponente: (openn, setOpenn) => (
        <TotalStatsComponente
          stat={"totalPorPoblacion"}
          title="Cantidad de certificados por grupo Poblacional"
          open={openn}
          setOpen={setOpenn}
        />
      ),
      icon: "graph-bar",
      nombre: (
        <>
          Certificados <br /> (por Poblacion)
        </>
      ),
    },
    {
      id: 7,
      renderComponente: (openn, setOpenn) => (
        <TotalStatsComponente
          tipo="reportes"
          stat={"tipoCertificado"}
          title="Cantidad de reportes por tipo de certificado"
          open={openn}
          setOpen={setOpenn}
        />
      ),
      icon: "graph-bar",
      nombre: (
        <>
          Reportes <br /> (por certificado)
        </>
      ),
    },
    {
      id: 8,
      renderComponente: (openn, setOpenn) => (
        <TotalStatsComponente
          tipo="reportes"
          stat={"error"}
          title="Cantidad de reportes por tipo de error"
          open={openn}
          setOpen={setOpenn}
        />
      ),
      icon: "graph-bar",
      nombre: (
        <>
          Reportes <br /> (por Tipo)
        </>
      ),
    },
    {
      id: 9,
      renderComponente: (openn, setOpenn) => (
        <>
          <ErroresComponent open={openn} setOpen={setOpenn} />{" "}
        </>
      ),
      icon: "table",
      nombre: (
        <>
          Errores técnicos <br /> (tabla)
        </>
      ),
    },
    {
      id: 10,
      renderComponente: (openn, setOpenn) => (
        <>
          <UltimoLoginPorUsuarioComp open={openn} setOpen={setOpenn} />{" "}
        </>
      ),
      icon: "table",
      nombre: (
        <>
          Ultimo login por Usuario <br /> (tabla)
        </>
      ),
    },
    {
      id: 11,
      renderComponente: (openn, setOpenn) => (
        <>
          <NumeroLoginPorUsuarioComp open={openn} setOpen={setOpenn} />{" "}
        </>
      ),
      icon: "graph-bar",
      nombre: (
        <>
          Numero de login por Usuario <br /> (Gráfica)
        </>
      ),
    },
  ];

  return (
    <div style={{ maxHeight: "100vh", width: "26rem" }}>
      <calcite-block open heading="Estadisticas" label="Estadisticas">
        <div
          style={{
            /*  display: "flex",
              flexDirection: "column", */
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            padding: "1em",
            gap: "0.5em",
          }}
        >
          {opciones.map((item) => (
            <calcite-button
              class="calcite-button"
              key={item.id}
              appearance="solid"
              kind="neutral"
              scale="s"
              style={{
                
              }}
              onClick={() => {
                closeAllExpands();
                setOpcionSeleccionada(item);
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <calcite-icon icon={item.icon} />
                <span>{item.nombre}</span>
              </div>
            </calcite-button>
          ))}
        </div>
      </calcite-block>
      {open && opcionSeleccionada?.renderComponente(open, setOpen)}
    </div>
  );
};
