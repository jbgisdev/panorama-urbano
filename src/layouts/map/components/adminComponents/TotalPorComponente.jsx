import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";

import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";

import Typography from "@mui/material/Typography";
import { exportToExcel } from "../../../../global/utils/toXlsx";
import { closeAllExpands } from "../../../../global/utils/expandStore";
import fetchWithAuth from "../../../../global/utils/refreshToken";

const meses = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

const colores = [
  "#FFC0CB",
  "#ADD8E6",
  "#FFFFE0",
  "#BDF0E6",
  "#E6E6FA",
  "#FFDAB9",
  "#F0F0F0",
  "#F7C6F7",
  "#B0E0E6",
  "#C1FFD7",
  "#D8D8FF",
  "#D4D8F7",
  "#D4E9D4",
  "#FFD8BF",
  "#E0BBE4",
];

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
  /* width: "100vh",
  height: "80vh", */
  bgcolor: "background.paper",

  boxShadow: 24,
  p: 4,
};

export const TotalStatsComponente = ({
  stat,
  title,
  open,
  setOpen,
  tipo = "certificado",
  /*   handleOpen,
  handleClose, */
}) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [config, setConfig] = useState({});
  const [total, setTotal] = useState(0);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [year, setYear] = useState("");
  const [error, setError] = useState("");
  const [consultados, setConsultados] = useState({
    mes: "",
    year: "",
  });

  const [screenSize, setScreenSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setScreenSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const selectRef = useRef();
  const selectYearRef = useRef();

  const obtenerData = async () => {
    setLoading(true);
    try {
      const url =
        tipo == "certificado"
          ? `${
              import.meta.env.VITE_REACT_APP_API_URL_ALT
            }/estadisticas/cantidadUsuarios?tipo=${stat}`
          : tipo == "reportes"
            ? `${
                import.meta.env.VITE_REACT_APP_API_URL_ALT
              }/estadisticas/reportes?tipo=${stat}`
            : "";

      //const response = await axios.get(url);
      const response = await fetchWithAuth(url);

      setData(response.data);
      if (tipo == "reportes") {
        setData(response.data.stat);
      }
      return response.data;
    } catch (error) {
      console.error("Error al obtener datos:", error);
    } finally {
      setLoading(false);
    }
  };

  const onChangeMonthType = useCallback((e) => {
    setSelectedMonth(e);
  }, []);
  const onChangeYearType = useCallback((e) => {
    setYear(e);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!selectRef.current || !selectYearRef.current) return;

      const selectElement = selectRef.current;
      const selectYearElement = selectYearRef.current;

      const handleChangeMonth = (event) => {
        const value = event.target.value;

        onChangeMonthType(value);
      };
      const handleChangeYear = (event) => {
        const value = event.target.value;
        onChangeYearType(value);
      };

      if (selectElement && selectYearElement) {
        selectElement.addEventListener(
          "calciteComboboxChange",
          handleChangeMonth,
        );
        selectYearElement.addEventListener(
          "calciteComboboxChange",
          handleChangeYear,
        );
      }

      return () => {
        if (selectElement) {
          selectElement.removeEventListener(
            "calciteComboboxChange",
            handleChangeMonth,
          );
          selectYearElement.removeEventListener(
            "calciteComboboxChange",
            handleChangeMonth,
          );
        }
      };
    }, 0);
    return () => {
      clearTimeout(timeout); // Limpia el timeout si el componente se desmonta o se vuelve a renderizar
    };
  }, [open]);

  const fetchData = () => {
    obtenerData().then((responseData) => {
      const { labels, values } = agruparPor(responseData);

      setGraphicConfig({ labels, values });

      setOpen(true);
    });
  };

  useEffect(() => {
    fetchData();
  }, [screenSize]);

  const setGraphicConfig = ({ labels, values }) => {
    setConfig({
      chartData: {
        labels: labels,
        datasets: [
          {
            label: title,
            data: values,
            backgroundColor: colores,
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: false,

        plugins: {
          legend: {
            display: screenSize.width > 550,
            position: "top",
            labels: {
              generateLabels: function (chart) {
                const data = chart.data;
                if (data.labels.length && data.datasets.length) {
                  return data.labels.map((label, i) => {
                    const value = data.datasets[0].data[i];
                    const backgroundColor = data.datasets[0].backgroundColor[i];

                    /* .toLocaleString("es-CO") */

                    return {
                      text: `${label} (${
                        value ? Number(value).toLocaleString("es-CO") : 0
                      })`.capitalize(),
                      fillStyle: backgroundColor,
                      strokeStyle: backgroundColor,
                      lineWidth: 1,
                      hidden: isNaN(data.datasets[0].data[i]),
                      index: i,
                    };
                  });
                }
                return [];
              },
            },
            onClick: (e, legendItem, legend) => {
              const chart = legend.chart;
              const index = legendItem.index; // Esto es el índice de la barra

              const dataset = chart.data.datasets[0];

              // Alternar visibilidad: si el valor es null, restaurarlo
              if (dataset._originalData === undefined) {
                // Guardamos los datos originales la primera vez
                dataset._originalData = [...dataset.data];
              }

              if (dataset.data[index] === null) {
                // Restaurar valor
                dataset.data[index] = dataset._originalData[index];
              } else {
                // Ocultar valor
                dataset.data[index] = null;
              }

              chart.update();
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            precision: 0,
          },
        },
      },
    });
  };

  const searchByDate = async () => {
    const organizarData = (dataUsed, atributo = "certificado", total) => {
      let labels = [];
      let values = [];

      dataUsed = dataUsed.sort((a, b) => b.cantidad - a.cantidad);

      dataUsed.forEach((cert) => {
        labels.push(cert[atributo].capitalize());
        values.push(cert.cantidad);
      });

      if (total) {
        setTotal(total);
      } else {
        const total = dataUsed.reduce((a, b) => a + b.cantidad, 0);
        setTotal(total);
      }

      return { labels, values, dataUsed };
    };

    if (selectedMonth === "" && year === "") {
      setError("Debes seleccionar un mes y un año.");
      return;
    }

    if (selectedMonth && year == "") {
      setError("Debes seleccionar un año.");
      return;
    }

    if (year) {
      setLoading(true); // Iniciar carga
      setError(""); // Limpiar error si estaba

      const url =
        tipo == "certificado"
          ? new URL(
              `${
                import.meta.env.VITE_REACT_APP_API_URL_ALT
              }/estadisticas/cantidadUsuarios`,
            )
          : tipo == "reportes"
            ? new URL(
                `${
                  import.meta.env.VITE_REACT_APP_API_URL_ALT
                }/estadisticas/reportes?tipo=${stat}`,
              )
            : null;
      if (tipo == "certificado") {
        url.searchParams.append("tipo", "totalTipoPorFecha");
      }

      if (selectedMonth) url.searchParams.append("mes", selectedMonth);
      url.searchParams.append("year", year);

      try {
        //const response = await axios.get(url.toString());
        const response = await fetchWithAuth(url);
        setConsultados({
          mes: selectedMonth,
          year: year,
        });
        let data = response.data;
        console.log("dataAntes", data, typeof data);

        if (data.map) {
          data = data.map((d) => {
            delete d.tablas;
            return d;
          });
          console.log("DATA ", data);
        }

        let atributo;
        if (stat == "error") {
          atributo = "observacion";
          data = data.stat;
        } else if (stat == "tipoCertificado") {
          atributo = "tipoCert";
          data = data.stat;
        }
        const { labels, values, dataUsed } = organizarData(
          data,
          atributo,
          response.data.totalReportes,
        );

        setData(dataUsed);
        setGraphicConfig({ labels, values });
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.error("Error al buscar:", error);
        setError("Error al buscar los datos. Intenta nuevamente.");
      }
    }
  };

  console.log(data);

  const agruparPor = (dataUsed) => {
    let labels = [];
    let values = [];

    //? Filtrado por usuario
    if (stat == "totalPorUsuario") {
      const sortedEntries = Object.entries(dataUsed).sort(
        (a, b) => b[1] - a[1],
      );

      dataUsed = Object.fromEntries(sortedEntries);

      labels = Array.from(Object.keys(dataUsed));
      values = Array.from(Object.values(dataUsed));

      const total = Object.entries(dataUsed).reduce((a, b) => a + b[1], 0);
      setTotal(total);

      setData(
        Object.entries(dataUsed).map((i) => ({
          usuario: i[0],
          cantidad: i[1],
        })),
      );

      //? Filtrado por Certificado
    } else if (stat == "totalPorCertificado") {
      dataUsed = dataUsed.sort((a, b) => b.cantidad - a.cantidad);

      dataUsed.forEach((cert) => {
        labels.push(cert.certificado.capitalize());
        values.push(cert.cantidad);
      });

      const total = dataUsed.reduce((a, b) => a + b.cantidad, 0);
      setTotal(total);

      //? Filtrado por Barrios
    } else if (stat == "totalPorBarrios") {
      dataUsed = dataUsed.sort((a, b) => b.total - a.total);

      dataUsed.forEach((barrio) => {
        labels.push(barrio.barrio);
        values.push(barrio.total);
      });

      const totalB = dataUsed.reduce((a, b) => a + b.total, 0);
      setTotal(totalB);

      dataUsed = [...dataUsed].map((b) => ({
        ...b,
        porcentaje: ((b.total * 100) / totalB).toFixed(2),
      }));

      setData(dataUsed);
      //? Filtrado por año
    } else if (stat == "totalPorYear") {
      dataUsed = dataUsed.sort((a, b) => b.total - a.total);
      dataUsed.forEach((obj) => {
        labels.push(obj.year);
        values.push(obj.total);
      });
      const total = dataUsed.reduce((a, b) => a + b.total, 0);
      setTotal(total);
      //? Filtrado por Poblacion
    } else if (stat == "totalPorPoblacion") {
      const sortedEntries = Object.entries(dataUsed).sort(
        (a, b) => b[1] - a[1],
      );

      dataUsed = Object.fromEntries(sortedEntries);

      labels = Array.from(Object.keys(dataUsed));
      values = Array.from(Object.values(dataUsed));

      const total = Object.entries(dataUsed).reduce((a, b) => a + b[1], 0);
      setTotal(total);

      setData(
        Object.entries(dataUsed).map((i) => ({
          poblacion: i[0],
          cantidad: i[1],
        })),
      );
    } else if (stat == "tipoCertificado") {
      dataUsed.stat = dataUsed.stat.sort((a, b) => b.cantidad - a.cantidad);

      dataUsed.stat.forEach((cert) => {
        labels.push(cert.tipoCert.capitalize());
        values.push(cert.cantidad);
      });

      setTotal(dataUsed.totalReportes);
    } else if (stat == "error") {
      dataUsed.stat = dataUsed.stat.sort((a, b) => b.cantidad - a.cantidad);

      dataUsed.stat.forEach((cert) => {
        labels.push(cert.observacion);
        values.push(cert.cantidad);
      });

      setTotal(dataUsed.totalReportes);
    }

    return { labels, values };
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
            <calcite-table-header
              heading="Porcentaje"
              description="Porcentaje que representa"
            ></calcite-table-header>
          </calcite-table-row>
          {barrios.map((barrio) => (
            <>
              <calcite-table-row key={`${barrio.barrio},${barrio.total}`}>
                <calcite-table-cell>{barrio.barrio}</calcite-table-cell>

                <calcite-table-cell>
                  {barrio.total.toLocaleString("es-CO")}
                </calcite-table-cell>
                <calcite-table-cell>{barrio.porcentaje}%</calcite-table-cell>
              </calcite-table-row>
            </>
          ))}
        </calcite-table>
      </>
    );
  };

  const CustomLegend = ({ labels }) => {
    const dato = Object.keys(labels[0])[0];

    return (
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          marginTop: "16px",
        }}
      >
        {labels.map((cert, idx) => (
          <div
            key={idx}
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "14px",
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: "12px",
                height: "12px",
                backgroundColor: colores[idx],
                marginRight: "6px",
                borderRadius: "2px",
              }}
            />
            <span>
              {cert[dato]} ({cert.cantidad})
            </span>
          </div>
        ))}
      </div>
    );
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
        <Box sx={[style, { overflow: "auto" }]}>
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "1em",
            }}
          >
            {/* Botones cerrar/descargar */}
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
                  let corte = "";

                  if (consultados.mes == "" && consultados.year == "") {
                    corte = ` ${consultados.year}`;
                  } else if (consultados.mes && consultados.year) {
                    corte = ` ${meses[consultados.mes - 1]} de ${
                      consultados.year
                    }`;
                  }

                  exportToExcel(
                    data,
                    `Estadistica de ${title}${corte} (${new Date().toLocaleString()})`,
                    stat == "totalPorBarrios"
                      ? [
                          { key: "barrio", label: "Barrio" },
                          { key: "total", label: "Cantidad" },
                          { key: "porcentaje", label: "Porcentaje (%)" },
                        ]
                      : null,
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

            <div>
              <Typography
                sx={{ marginTop: screenSize.width < 550 ? "6em" : "0" }}
                id="modal-modal-title"
                variant="h6"
                component="h2"
              >
                {title}
              </Typography>
            </div>

            {(stat == "totalPorCertificado" || tipo == "reportes") && (
              <div style={{}}>
                <div
                  style={{
                    display: "flex",
                    //    flexDirection:"row",
                    gap: "0.5em",
                    width: "100%",
                    margin: "0",

                    flexDirection: screenSize.width < 600 ? "column" : "row",
                  }}
                >
                  {/* Combobox de Meses */}
                  <div
                    style={{
                      display: "flex",
                      gap: "0.5em",
                      width: "100%",
                      justifyContent: "center",
                    }}
                  >
                    <calcite-combobox
                      label="Seleccionar"
                      value={selectedMonth}
                      selection-mode="single"
                      style={{ maxWidth: "12em" }}
                      ref={selectRef}
                    >
                      <calcite-combobox-item
                        key="0"
                        value=""
                        heading="Seleccionar"
                      />
                      {meses.map((mes, index) => (
                        <calcite-combobox-item
                          key={index}
                          value={index + 1}
                          heading={mes}
                        />
                      ))}
                      {}
                    </calcite-combobox>

                    {/* Input de Año */}
                    <calcite-combobox
                      label="Seleccionar año"
                      placeholder="Seleccionar año"
                      value={year}
                      selection-mode="single"
                      ref={selectYearRef}
                      style={{ maxWidth: "12em" }}
                    >
                      {Array.from(
                        { length: new Date().getFullYear() - 2024 + 1 },
                        (_, i) => 2024 + i,
                      ).map((year) => (
                        <calcite-combobox-item
                          key={year}
                          value={year}
                          heading={`${year}`}
                        />
                      ))}
                      {/*   <calcite-combobox-item
                        key={2024}
                        value={2024}
                        heading={"2024"}
                      />
                      <calcite-combobox-item
                        key={2025}
                        value={2025}
                        heading={"2025"}
                      /> */}
                    </calcite-combobox>
                    {/*  <calcite-input-number
                      integer
                      max={new Date().getFullYear()}
                      min="2024"
                      value={year}
                      onInput={(event) => {
                        setYear(event.target.value);
                      }}
                      onClick={(event) => {
                        setYear(event.target.value);
                      }}
                      placeholder="Ingresa el año"
                    ></calcite-input-number> */}
                  </div>
                  {/* Botón de Búsqueda */}
                  <div
                    style={{
                      display: "flex",
                      gap: "0.5em",

                      justifyContent: "center",
                    }}
                  >
                    <calcite-button
                      loading={loading ? "" : undefined}
                      onClick={() => {
                        searchByDate();
                      }}
                      icon-start="search"
                    >
                      Buscar
                    </calcite-button>
                    <calcite-button
                      type="submit"
                      appearance="outline-fill"
                      scale="m"
                      icon-start="graph-bar"
                      onClick={async () => {
                        setSelectedMonth("");
                        setYear("");
                        setConsultados({
                          mes: "",
                          year: "",
                        });
                        fetchData();
                      }}
                    >
                      Ver todos
                    </calcite-button>
                  </div>
                </div>
                <div>
                  <span style={{ color: "red" }}>{error}</span>
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          {loading ? (
            <calcite-loader active label="Cargando gráfico..."></calcite-loader>
          ) : data.length === 0 ? (
            <p style={{ color: "gray", textAlign: "center" }}>
              No hay datos para mostrar
            </p>
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div style={{}}>
                <Typography
                  id="modal-modal-title"
                  variant="h6"
                  component="h4"
                  sx={{ mt: 0 }}
                >
                  {/*  {tipo == "certificado" ? (
                  <>
                    Total de certificados generados
                    {consultados.mes == "" && consultados.year == ""
                      ? ` ${consultados.year}: `
                      : consultados.mes && consultados.year
                      ? ` ${meses[consultados.mes - 1]} de ${
                          consultados.year
                        }: `
                      : ": "}
                    {total.toLocaleString("es-CO")}{" "}
                  </>
                ) : tipo == "reportes" ? (
                  <>
                    Total de reportes generados: {consultados.mes == "" && consultados.year == ""
                      ? ` ${consultados.year}: `
                      : consultados.mes && consultados.year
                      ? ` ${meses[consultados.mes - 1]} de ${
                          consultados.year
                        }: `
                      : ": "}
                    {total.toLocaleString("es-CO")}
                  </>
                ) : null} */}

                  {(tipo === "certificado" || tipo === "reportes") && (
                    <div style={{ marginTop: "2em" }}>
                      Total de{" "}
                      {tipo === "certificado" ? "certificados" : "reportes"}{" "}
                      generados
                      {consultados.mes === ""
                        ? ` ${consultados.year}: `
                        : consultados.mes && consultados.year
                          ? ` ${meses[consultados.mes - 1]} de ${
                              consultados.year
                            }: `
                          : ": "}
                      {total.toLocaleString("es-CO")}
                    </div>
                  )}
                </Typography>
              </div>

              {stat == "totalPorBarrios" ? (
                <>
                  <TablaBarrios barrios={data} size="m" />
                </>
              ) : screenSize.width > 550 ? (
                <Bar
                  data={config.chartData}
                  options={{ ...config.options, responsive: true }}
                />
              ) : (
                <>
                  <CustomLegend labels={data} />
                  <Bar
                    data={config.chartData}
                    options={{ ...config.options, responsive: true }}
                  />
                </>
              )}
            </div>
          )}
        </Box>
      </Modal>
    </>
  );
};
