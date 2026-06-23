import { useState } from "react";
import { LoadShapeFile } from "./userComponents/LoadShapeFile";
import { LoadURLServices } from "./userComponents/LoadUrlServices";
import "./ActionButton.css";
import { GoToComponent } from "./GoToComponent";
import SwipeComponent from "./userComponents/SwipeComponent";
import { closeAllExpands } from "../../../global/utils/expandStore";
import useAuthStore from "../../../global/store/authStore";
import AdminUserCompo from "./adminComponents/adminUserCompo";
import KmzLoader from "./userComponents/LoadKMZFile";
import ValidarReferencia from "./adminComponents/ValidarReferenciaComponent";

export const UserActionsComponent = () => {
  const [opcionSeleccionada, setOpcionSeleccionada] = useState(null);
  const [enabled, setEnabled] = useState(false);
  const user = useAuthStore((state) => state.user);

  const opciones = [
    {
      id: 1,
      componente: () => <LoadShapeFile />,
      icon: "upload",
      nombre: "Cargar Shapefile",
    },
    {
      id: 2,
      componente: () => <LoadURLServices />,
      icon: "web",
      nombre: "Cargar servicio URL",
    },
    {
      id: 3,
      componente: () => <KmzLoader />,
      icon: "web",
      nombre: "Cargar KMZ",
    },
    {
      id: 4,
      componente: () => <GoToComponent />,
      icon: "search",
      nombre: "Ir a coordenadas",
    },

    /* {
      id: 4,
     
        <SwipeComponent enabled={opcionSeleccionada?.id == 4} />)
        
    
      icon: "compare",
      nombre: "Componente 'Swipe'",
    }, */
  ];

  return (
    <div>
      {opcionSeleccionada === null ? (
        // Mostrar botones cuando no hay opción seleccionada
        <calcite-block open heading="Funcionalidades" label="Funcionalidades">
          <div
            style={{
              /*   display: "grid",
            gridTemplateColumns: "1fr 1fr",
            */
              display: "flex",
              flexDirection: "column",
              gap: "0.5em",
              padding: "0.5em",
            }}
          >
            {opciones.map((item) => (
              <calcite-button
                class="calcite-button"
                key={item.id}
                appearance="solid"
                kind="neutral"
                scale="s"
                onClick={() => setOpcionSeleccionada(item)}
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
            <calcite-button
              class="calcite-button"
              style={{
                "--calcite-color-foreground-3": enabled === 4 ? "#888" : "#eee",
              }}
              key={5}
              appearance="solid"
              kind="neutral"
              scale="s"
              onClick={() => {
                setEnabled((prev) => (prev === 4 ? false : 4));
                closeAllExpands();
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
                <calcite-icon icon="compare" />
                <span>Herramienta {"'Swipe'"}</span>
              </div>
            </calcite-button>
            {user?.rol == "admin" && (
              <>
              <calcite-button
                class="calcite-button"
                style={{
                  "--calcite-color-foreground-3":
                    enabled == 5 ? "#888" : "#eee",
                }}
                key={6}
                appearance="solid"
                kind="neutral"
                scale="s"
                onClick={() => {
                  setEnabled((prev) => (prev === 5 ? false : 5));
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
                  <calcite-icon icon="user" />
                  <span>Gestion Usuarios(Admin)</span>
                </div>
              </calcite-button>
              <calcite-button
                class="calcite-button"
                style={{
                  "--calcite-color-foreground-3":
                    enabled == 6 ? "#888" : "#eee",
                }}
                key={7}
                appearance="solid"
                kind="neutral"
                scale="s"
                onClick={() => {
                  setEnabled((prev) => (prev === 6 ? false : 6));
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
                  <calcite-icon icon="user" />
                  <span>Verificar Referencias(Admin)</span>
                </div>
              </calcite-button>
              </>
            )}
          </div>
          <SwipeComponent enabled={enabled == 4} />

          {user?.rol == "admin" && enabled == 5 && (
            <AdminUserCompo open={enabled == 5} setOpen={setEnabled} />
          )}
          {user?.rol == "admin" && enabled == 6 && (
            <ValidarReferencia open={enabled == 6} setOpen={setEnabled} />
          )}
        </calcite-block>
      ) : (
        // Mostrar el flujo seleccionado con botón para regresar
        <FlujoComponent
          opcion={opcionSeleccionada}
          onBack={() => setOpcionSeleccionada(null)}
        />
      )}
    </div>
  );
};

const FlujoComponent = ({ opcion, onBack }) => {
  return (
    <div style={{}}>
      <calcite-button
        style={{ margin: "0.2em" }}
        appearance="transparent"
        kind="neutral"
        scale="xs"
        icon-start="chevron-left"
        onClick={onBack}
      >
        Ir a funcionalidades
      </calcite-button>

      <calcite-block open>{opcion.componente()}</calcite-block>
    </div>
  );
};
