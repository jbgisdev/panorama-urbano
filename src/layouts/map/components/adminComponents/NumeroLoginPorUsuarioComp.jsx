import { Box, Modal, Typography } from "@mui/material";
import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";
import { formatHour } from "../../../../global/utils/formatHour";

import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { exportToExcel } from "../../../../global/utils/toXlsx";
import fetchWithAuth from "../../../../global/utils/refreshToken";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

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
  /* width: "130vh",
  height: "80vh", */
  bgcolor: "background.paper",

  boxShadow: 24,
  p: 4,
};

export const NumeroLoginPorUsuarioComp = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [config, setConfig] = useState({});
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [days, setDays] = useState([]);
  const [selectedDay, setSelectedDay] = useState([]);

  const selectDayRef = useRef();
  const selectMonthRef = useRef();
  const selectYearRef = useRef();

  const setGraphicConfig = ({ labels, values }) => {
    setConfig({
      chartData: {
        labels: labels,
        datasets: [
          {
            label: "Logins",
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
            display: true, //screenSize.width > 550,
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

  const getData = async () => {
    try {
      setLoading(true);

      const url = `${
        import.meta.env.VITE_REACT_APP_API_URL_ALT
      }/estadisticas/getNumeroLoginsPorUsuario`;

      //const result = await axios.get(url);
      const response = await fetchWithAuth(url);

      const data = result.data;
      setLoading(false);
      return data;
    } catch (error) {
      console.log("Ha ocurrido un error", error);
      setLoading(false);
      return [];
    }
  };

  const getDataByDate = async () => {
    try {
      if (month === "" && year === "") {
        //setError("Debes seleccionar un mes y un año.");
        return;
      }

      if (month && year == "") {
        //setError("Debes seleccionar un año.");
        return;
      }
      if (year) {
        setLoading(true);

        const url = new URL(
          `${
            import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/estadisticas/getNumeroLoginsPorUsuario`
        );

        if (selectedDay) {
          url.searchParams.append("dia", selectedDay);
        }
        if (month) {
          url.searchParams.append("mes", month);
        }
        if (year) {
          url.searchParams.append("anio", year);
        }

        //const result = await axios.get(url.toString());
        const result = await fetchWithAuth(url.toString());
        const data = result.data;
        setLoading(false);
        if (data.length > 0) {
          let labels = [];
          let values = [];
          data.forEach((t) => {
            labels.push(t.usuarioNombre);
            values.push(t.totalLogins);
          });
          setData(data);
          setGraphicConfig({ labels: labels, values: values });
        } else {
          setData([]);
        }
      }
    } catch (error) {
      console.log("Ha ocurrido un error", error);
      setLoading(false);
      return setData([]);
    }
  };

  const fetchData = () => {
    getData().then((res) => {
      setData(res);
      let labels = [];
      let values = [];
      res.forEach((t) => {
        labels.push(t.usuarioNombre);
        values.push(t.totalLogins);
      });
      setGraphicConfig({ labels: labels, values: values });
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (year && month) {
      const numDays = new Date(year, month, 0).getDate(); // mes aquí es 1-12
      setDays(Array.from({ length: numDays }, (_, i) => i + 1));
    } else {
      setDays([]); // si no hay selección, vacío
    }
    if (selectDayRef.current) {
      selectDayRef.current.disabled = !(month && year);
    }
  }, [year, month]);

  const onChangeDayType = useCallback((e) => {
    setSelectedDay(e);
  }, []);
  const onChangeMonthType = useCallback((e) => {
    setMonth(e);
  }, []);
  const onChangeYearType = useCallback((e) => {
    setYear(e);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (
        !selectDayRef.current ||
        !selectMonthRef.current ||
        !selectYearRef.current
      )
        return;

      const selectDayElement = selectDayRef.current;
      const selectMonthElement = selectMonthRef.current;
      const selectYearElement = selectYearRef.current;

      const handleChangeDay = (event) => {
        const value = event.target.value;
        onChangeDayType(value);
      };
      const handleChangeMonth = (event) => {
        const value = event.target.value;
        onChangeMonthType(value);
      };
      const handleChangeYear = (event) => {
        const value = event.target.value;
        onChangeYearType(value);
      };

      if (selectDayElement && selectMonthElement && selectYearElement) {
        selectDayElement.addEventListener(
          "calciteComboboxChange",
          handleChangeDay
        );
        selectMonthElement.addEventListener(
          "calciteComboboxChange",
          handleChangeMonth
        );
        selectYearElement.addEventListener(
          "calciteComboboxChange",
          handleChangeYear
        );
      }

      return () => {
        if (selectElement) {
          selectElement.removeEventListener(
            "calciteComboboxChange",
            handleChangeMonth
          );
          selectYearElement.removeEventListener(
            "calciteComboboxChange",
            handleChangeMonth
          );
        }
      };
    }, 0);
    return () => {
      clearTimeout(timeout); // Limpia el timeout si el componente se desmonta o se vuelve a renderizar
    };
  }, [open]);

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
                Cantidad de ingresos por Usuario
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
                  exportToExcel(
                    data,
                    `Estadistica de Cantidad de ingresos por Usuario (${new Date().toLocaleString()})`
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

            <nav>
              <div
                style={{
                  display: "flex",
                  gap: "0.5em",
                  width: "100%",
                  justifyContent: "center",
                }}
              >
                {/* Input de Año */}
                <calcite-combobox
                  label="Seleccionar año"
                  placeholder="Seleccionar año"
                  value={year}
                  selection-mode="single"
                  ref={selectYearRef}
                  style={{ maxWidth: "12em" }}
                >
                  <calcite-combobox-item
                    key={2024}
                    value={2024}
                    heading={"2024"}
                  />
                  <calcite-combobox-item
                    key={2025}
                    value={2025}
                    heading={"2025"}
                  />
                </calcite-combobox>

                {/* Input de mes */}
                <calcite-combobox
                  label="Seleccionar mes"
                  placeholder="Seleccionar mes"
                  editable={false}
                  value={month}
                  selection-mode="single"
                  style={{ maxWidth: "12em" }}
                  ref={selectMonthRef}
                >
                  {/*   <calcite-combobox-item
                    key="0"
                    value=""
                    heading="Seleccionar"
                  /> */}
                  {meses.map((mes, index) => (
                    <calcite-combobox-item
                      key={index}
                      value={index + 1}
                      heading={mes}
                    />
                  ))}
                </calcite-combobox>

                {/* Input de dia */}
                <calcite-combobox
                  label="Seleccionar dia"
                  placeholder="Seleccionar dia"
                  value={selectedDay}
                  selection-mode="single"
                  style={{ maxWidth: "12em" }}
                  ref={selectDayRef}
                >
                  {/*   <calcite-combobox-item
                    key="0"
                    value=""
                    heading="Seleccionar"
                  /> */}
                  {days.map((day, index) => (
                    <calcite-combobox-item
                      key={index}
                      value={day}
                      heading={day}
                    />
                  ))}
                </calcite-combobox>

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
                      getDataByDate();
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
                      setMonth("");
                      setSelectedDay("");
                      setYear("");
                      fetchData();
                    }}
                  >
                    Ver todos
                  </calcite-button>
                </div>
              </div>
            </nav>

            {/* Content */}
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
                <Bar
                  data={config.chartData}
                  options={{ ...config.options, responsive: true }}
                />
              )}
            </article>
          </main>
        </Box>
      </Modal>
    </>
  );
};
