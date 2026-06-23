import { Box, Grid, MenuItem, Modal, TextField } from "@mui/material";
import { useCallback, useEffect, useRef, useState } from "react";
import useAuthStore from "../../../../global/store/authStore";
import fetchWithAuth from "../../../../global/utils/refreshToken";

import tipos_certificados from "../../../../global/utils/tipoCertificados";
import { formatHour } from "../../../../global/utils/formatHour";

const ValidarReferencia = ({ open, setOpen }) => {
  const [certificados, setCertificados] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const [error, setError] = useState(null);
  const [referencia, setReferencia] = useState("");

  const selectRef = useRef();

  const onChangeCertType = useCallback((e) => {
    setSelectedCert(e);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {

      if (!selectRef.current) return;

      const selectElement = selectRef.current;

      const handleChangeCertType = (event) => {
        const value = event.target.value;
        console.log(value);

        onChangeCertType(value);
      };

      if (selectElement) {
        selectElement.addEventListener(
          "calciteComboboxChange",
          handleChangeCertType
        );
      }
    }, 0);
    return () => {
      clearTimeout(timeout); // Limpia el timeout si el componente se desmonta o se vuelve a renderizar
    };
  }, []);

  const searchReferencia = async () => {
    console.log(selectedCert, referencia);

    if (!selectedCert) {
      setError("No ha seleccionado un certificado");
      return;
    }
    if (!referencia.length > 0) {
      setError("No ha seleccionado una referencia");
      return;
    }

    setLoading(true);

    const url = `${
      import.meta.env.VITE_REACT_APP_API_URL_ALT
    }/consulta/validar/verificar`;
    const options = {
      method: "POST",
      data: {
        referencia: referencia,
        certificado: selectedCert,
      },
    };
    try {
      const results = await fetchWithAuth(url, options);

      setCertificados(results.data);
      setError(null);
    } catch (error) {
      setError(error.message);
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Modal maxWidth="lg" fullWidth open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            //            width: { xs: "90%", sm: 400 },
            maxWidth: "lg",
            maxHeight: "lg",
            height: { lg: "80%", xs: "90%" },
            width: { lg: "80%", xs: "90%" },

            /*    width: "90%",
             */

            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
          }}
        >
          {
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
                  icon-start="x"
                  kind="brand"
                  appearance="outline"
                  scale="s"
                  onClick={() => {
                    setOpen(false);
                  }}
                ></calcite-button>
              </div>

              <div
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1em",
                }}
              >
                <h2>Verificación de Certificados</h2>

                <section
                  style={{
                    display: " flex",
                    width: " 100%",
                    gap: " 1em",
                  }}
                >
                  <calcite-combobox
                    label="Seleccionar"
                    value={selectedCert}
                    selection-mode="single"
                    style={{ width: "20em" }}
                    ref={selectRef}
                  >
                    <calcite-combobox-item
                      key="0"
                      value={null}
                      heading="Seleccionar"
                    />
                    {tipos_certificados.map((tp, index) => (
                      <calcite-combobox-item
                        key={index}
                        value={tp.tipo}
                        textLabel={tp.label}
                        heading={tp.label}
                      />
                    ))}
                    {}
                  </calcite-combobox>
                  <calcite-input
                    placeholder="Buscar por Referencia"
                    clearable
                    value={referencia}
                    onInput={(e) => setReferencia(e.target.value)}
                    style={{ width: "100%" }}
                  >
                    <calcite-button
                      slot="action"
                      icon-start="search"
                      onClick={searchReferencia}
                    ></calcite-button>
                  </calcite-input>
                </section>

                {error && <p>{error}</p>}

                {certificados.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "2em" }}>
                    <h2>No hay certificados para mostrar.</h2>
                  </div>
                ) : loading ? (
                  <calcite-loader />
                ) : (
                  <>
                    <calcite-table
                      caption="Tabla de certificados"
                      style={{
                        width: "100%",
                        height: "100%",
                        overflow: "auto",
                      }}
                      scale="s"
                      selection-mode="none"
                      selection-display="top"
                      page-size={15}
                      striped
                    >
                      <calcite-table-row>
                        <calcite-table-header heading="Consecutivo"></calcite-table-header>
                        <calcite-table-header heading="Fecha Creación"></calcite-table-header>
                        <calcite-table-header heading="Nomenclatura"></calcite-table-header>

                        <calcite-table-header heading="Solicitante"></calcite-table-header>
                        <calcite-table-header heading="Correo solicitante"></calcite-table-header>
                        <calcite-table-header heading="Validacion"></calcite-table-header>
                      </calcite-table-row>
                      {certificados.map((cert, key) => (
                        <calcite-table-row key={key}>
                          <calcite-table-cell>
                            {cert.consecutivo}
                          </calcite-table-cell>
                          <calcite-table-cell>
                            {formatHour(cert.fecha_creacion)}
                          </calcite-table-cell>
                          <calcite-table-cell>
                            {cert.nomenclatura ||
                              cert.direccionIga ||
                              cert.direccionPredio ||
                              "-"}
                          </calcite-table-cell>
                          <calcite-table-cell>{cert.nombre}</calcite-table-cell>
                          <calcite-table-cell>{cert.correo}</calcite-table-cell>
                          <calcite-table-cell>
                            <a
                              href={`${window.location.href}/Validar/Documento${cert.urlVerificacion}`}
                              target="_blank"
                            >
                              Validar
                            </a>
                          </calcite-table-cell>
                        </calcite-table-row>
                      ))}
                    </calcite-table>
                  </>
                )}
              </div>
            </>
          }
        </Box>
      </Modal>
    </>
  );
};

export default ValidarReferencia;
