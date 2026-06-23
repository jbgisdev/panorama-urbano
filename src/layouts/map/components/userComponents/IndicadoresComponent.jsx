import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";

import axios from "axios";
import { CreateFichaComponent } from "./CreateFichaComponente";
import useAuthStore from "../../../../global/store/authStore";
import EstadosComponente from "./IndicadoresComponentes/EstadosIndicadorComponente";
import CambiarUsuarioComponente from "./IndicadoresComponentes/CambiarUsuarioComponente";
import fetchWithAuth from "../../../../global/utils/refreshToken";

const IndicadoresComponent = ({ setOpen }) => {
  const [loading, setLoading] = useState(false);
  const [fichas, setFichas] = useState([]);
  const [selectedFicha, setSelectedFicha] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [openTimelineDialog, setOpenTimelineDialog] = useState(false);
  const [openChangeUserDialog, setOpenChangeUserDialog] = useState(false);

  const [fichasFiltradas, setFichasFiltradas] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 600);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const fetchFichas = async () => {
    setLoading(true);
    try {
      const urlBase = import.meta.env.VITE_REACT_APP_API_URL_ALT;
      let response;
      if (user.rol == "admin") {
        response = await fetchWithAuth(`${urlBase}/indicadores/fichaCompleta`);
      } else {
        response = await fetchWithAuth(`${urlBase}/indicadores/fichas/${user.id}`);
      }
      setFichas(response.data);
      console.log(response, response.data);
    } catch (error) {
      console.error("Error fetching fichas:", error);
    } finally {
      setLoading(false);
    }
  };
  const fetchFiltroFichas = async () => {
    setLoading(true);
    try {
      const urlBase = import.meta.env.VITE_REACT_APP_API_URL_ALT;
      let response;

      response = await fetchWithAuth(
        `${urlBase}/indicadores/filtrados?search=${debouncedSearch}&&rol=${
          user.rol == "admin" ? "A" : "U"
        }`
      );
      if (user.rol != "admin") {
        response.data = response.data.fichaIndicador;
      }

      setFichasFiltradas(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching fichas:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchTerm) {
      fetchFiltroFichas();
    } else {
      fetchFichas();
    }
  }, [openDialog, openChangeUserDialog, debouncedSearch]);

  const TablaIndicadores = () => {
    return (
      <calcite-table
        caption="Tabla de fichas"
        style={{ width: "100%", height: "100%", overflow: "auto" }}
        scale="s"
        selection-mode="none"
        selection-display="top"
        page-size={15}
        striped
      >
        {user.rol == "admin" ? (
          <>
            <calcite-table-row slot="table-header">
              {/* Añadir: Usuario responsable, estado indicador */}

              <calcite-table-header heading="ID"></calcite-table-header>
              <calcite-table-header heading="Nombre"></calcite-table-header>
              <calcite-table-header heading="Fuente de informacion"></calcite-table-header>
              <calcite-table-header heading="Modulo"></calcite-table-header>
              <calcite-table-header heading="Sector"></calcite-table-header>
              <calcite-table-header heading="Estado"></calcite-table-header>
              <calcite-table-header heading="Usuario"></calcite-table-header>
              {/* Acciones header*/}
              <calcite-table-header heading="Acciones"></calcite-table-header>
            </calcite-table-row>
            {/*Contenido de la tabla */}
            {(debouncedSearch == "" ? fichas : fichasFiltradas).map((f) => (
              <calcite-table-row key={f.id}>
                <calcite-table-cell>
                  {f.fichaIndicador.indId}
                </calcite-table-cell>
                <calcite-table-cell>
                  {f.fichaIndicador.indNombreIndicador}
                </calcite-table-cell>
                <calcite-table-cell>
                  {f.fichaIndicador.indFuenteDeInformacion}
                </calcite-table-cell>
                <calcite-table-cell>
                  {f.fichaIndicador.fkModuloComponente?.modNombreModulo}
                </calcite-table-cell>
                <calcite-table-cell>
                  {f.fichaIndicador.fkSector?.secNombreSector}
                </calcite-table-cell>
                <calcite-table-cell>
                  {f.estado}{" "}
                  {f.observacion.includes("responsable") &&
                    "(Cambio responsable)"}
                </calcite-table-cell>
                <calcite-table-cell>
                  {f.usuarioCreador?.nombre}
                </calcite-table-cell>

                {/* Acciones header ADMIN*/}
                <calcite-table-cell>
                  <div
                    style={{
                      display: "flex",
                      width: "100%",
                      flexDirection: "row",
                      gap: "0.2em",
                    }}
                  >
                    <calcite-button
                      kind="brand"
                      scale="s"
                      onClick={() => {
                        setSelectedFicha(f);
                        setOpenDialog(true);
                      }}
                      title="Ver indicador"
                      icon-start="view-visible"
                    ></calcite-button>
                    <calcite-button
                      kind="brand"
                      scale="s"
                      onClick={() => {
                        setSelectedFicha(f);
                        setOpenTimelineDialog(true);
                      }}
                      title="Ver bitácora"
                      icon-start="line-check"
                    ></calcite-button>
                    <calcite-button
                      kind={f.estado != "PUBLICADO" ? "brand" : "neutral"}
                      scale="s"
                      onClick={() => {
                        if (f.estado != "PUBLICADO") {
                          setSelectedFicha(f);
                          setOpenChangeUserDialog(true);
                        }
                      }}
                      title="Cambiar usuario responsable"
                      icon-start="users"
                    ></calcite-button>
                  </div>
                </calcite-table-cell>
              </calcite-table-row>
            ))}
          </>
        ) : (
          <>
            <calcite-table-row slot="table-header">
              {/* Añadir: Usuario responsable, estado indicador */}

              <calcite-table-header heading="ID"></calcite-table-header>
              <calcite-table-header heading="Nombre"></calcite-table-header>
              <calcite-table-header heading="Fuente de informacion"></calcite-table-header>
              <calcite-table-header heading="Modulo"></calcite-table-header>
              <calcite-table-header heading="Sector"></calcite-table-header>
              {/* Acciones header*/}
              <calcite-table-header heading="Acciones"></calcite-table-header>
            </calcite-table-row>

            {/*Contenido de la tabla */}
            {fichas.map((f) => (
              <calcite-table-row key={f.indId}>
                <calcite-table-cell>{f.indId}</calcite-table-cell>
                <calcite-table-cell>{f.indNombreIndicador}</calcite-table-cell>
                <calcite-table-cell>
                  {f.indFuenteDeInformacion}
                </calcite-table-cell>
                <calcite-table-cell>
                  {f.fkModuloComponente?.modNombreModulo}
                </calcite-table-cell>
                <calcite-table-cell>
                  {f.fkSector?.secNombreSector}
                </calcite-table-cell>

                {/* Acciones header USER*/}
                <calcite-table-cell>
                  <div
                    style={{
                      display: "flex",
                      width: "100%",
                      flexDirection: "row",
                      gap: "0.2em",
                    }}
                  >
                    <calcite-button
                      kind="brand"
                      scale="s"
                      onClick={() => {
                        setSelectedFicha(f);
                        setOpenDialog(true);
                      }}
                      title="Ver indicador"
                      icon-start="view-visible"
                    ></calcite-button>
                    <calcite-button
                      kind="brand"
                      scale="s"
                      onClick={() => {
                        setSelectedFicha(f);
                        setOpenTimelineDialog(true);
                      }}
                      title="Ver estados"
                      icon-start="line-check"
                    ></calcite-button>
                  </div>
                </calcite-table-cell>
              </calcite-table-row>
            ))}
          </>
        )}
      </calcite-table>
    );
  };

  return (
    <Box
      sx={{
        p: 2,
        bgcolor: "background.paper",
        borderRadius: 2,
        boxShadow: 1,
        minWidth: 200,
        width: "100%",
      }}
    >
      <CreateFichaComponent
        open={openDialog}
        setOpen={setOpenDialog}
        indicador={selectedFicha}
      />

      <EstadosComponente
        open={openTimelineDialog}
        onClose={() => {
          setOpenTimelineDialog(false);
        }}
        fichaIndicador={selectedFicha}
      />

      <CambiarUsuarioComponente
        open={openChangeUserDialog}
        setOpen={setOpenChangeUserDialog}
        fichaIndicador={selectedFicha}
      />

      {loading ? (
        <calcite-loader />
      ) : (
        <>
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
              icon-start="plus"
              kind="brand"
              scale="s"
              onClick={() => {
                setSelectedFicha(null);
                setOpenDialog(true);
              }}
            >
              Añadir indicador
            </calcite-button>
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
          <div>
            <div style={{ marginBottom: "0.5em" }}>
              <calcite-input
                placeholder={`Busque un indicador por nombre, modulo, estado ${
                  user.rol != "admin" ? "o sector " : ", sector o usuario"
                }`}
                clearable
                value={searchTerm}
                onInput={(e) => {
                  setSearchTerm(e.target.value);
                }}
                onClick={(e) => {
                  setSearchTerm(e.target.value);
                }}
              ></calcite-input>

              <b>
                {" "}
                <span style={{ fontSize: "0.9em", color: "#555" }}>
                  {`Cantidad de indicadores: ${
                    debouncedSearch === ""
                      ? fichas.length
                      : fichasFiltradas.length
                  }`}
                </span>
              </b>
            </div>
            <TablaIndicadores />
          </div>
        </>
      )}
    </Box>
  );
};

export default IndicadoresComponent;
