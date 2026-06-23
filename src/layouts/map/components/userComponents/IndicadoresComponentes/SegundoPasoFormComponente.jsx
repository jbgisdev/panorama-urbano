import { memo } from "react";
import {
  Box,
  Button,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  IconButton,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

import "dayjs/locale/es";
import dayjs from "dayjs";

dayjs.locale("es"); // 👈 Establece el locale global

import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import formatCurrency from "../../../../../global/utils/formatCurrency";
import { formatearMiles } from "../../../../../global/utils/formatMiles";

export const SecondForm = memo(
  ({
    formulario,
    handleChange,
    comboData,
    metas,
    handleMetaChange,
    addMeta,
    removeMeta,
    setFormulario,
    isEditable,
  }) => {
    /* Unidad de medida (combo),
   Periodicidad (combo), 
   Linea Base (numero),
   Fecha Linea Base (Date),
   Fuente Linea Base  (Texto),
   Metas de Gobierno (Personalizado, debe añadirse una lista de años acompañado de una cifra) */
    return (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Box sx={{ height: "95%", padding: "2em 1em" }}>
          <Grid container spacing={2}>
            {/* UNIDAD DE MEDIDA */}
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Unidad de medida</InputLabel>
                <Select
                  name="unidad"
                  value={formulario.unidad}
                  onChange={handleChange}
                  label="Unidad de medida"
                  disabled={!isEditable}
                >
                  {comboData.unidades.map((uni) => {
                    return (
                      <MenuItem key={uni.unmId} value={uni.unmId}>
                        {uni.unmNombreUnidad}
                      </MenuItem>
                    );
                  })}

                  {/*  <MenuItem value="Porcentaje">Porcentaje</MenuItem>
                    <MenuItem value="Número">Número</MenuItem>
                    <MenuItem value="Índice">Índice</MenuItem> */}
                </Select>
              </FormControl>
            </Grid>

            {/* PERIODICIDAD */}
            <Grid item xs={6}>
              <FormControl fullWidth>
                <InputLabel>Periodicidad</InputLabel>
                <Select
                  name="periodicidad"
                  value={formulario.periodicidad}
                  onChange={handleChange}
                  label="Periodicidad"
                  disabled={!isEditable}
                >
                  {comboData.periodicidades.map((perio) => {
                    return (
                      <MenuItem key={perio.prdId} value={perio.prdId}>
                        {perio.prdNombrePreiodo}
                      </MenuItem>
                    );
                  })}
                  {/*  <MenuItem value="Mensual">Mensual</MenuItem>
                    <MenuItem value="Trimestral">Trimestral</MenuItem>
                    <MenuItem value="Anual">Anual</MenuItem> */}
                </Select>
              </FormControl>
            </Grid>

            {/* LÍNEA BASE */}
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Línea base"
                name="lineaBase"
                value={formatearMiles(formulario.lineaBase)}
                onChange={(e) => {
                  const raw = e.target.value.replace(/[^0-9]/g, ""); // solo dígitos
                  const numericValue = parseInt(raw, 10) || 0;

                  const ee = { target: {} };
                  ee.target.value = numericValue;
                  ee.target.name = e.target.name;
                  handleChange(ee);
                }}
                disabled={!isEditable}
              />
            </Grid>

            {/* FECHA LÍNEA BASE */}
            <Grid item xs={6}>
              <DatePicker
                label="Fecha línea base"
                value={formulario.fechaLineaBase}
                disabled={!isEditable}
                onChange={(newValue) =>
                  setFormulario((prev) => ({
                    ...prev,
                    fechaLineaBase: newValue,
                  }))
                }
                slotProps={{ textField: { fullWidth: true } }}
              />
            </Grid>

            {/* FUENTE LÍNEA BASE */}
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Fuente Linea Base</InputLabel>
                <Select
                  name="fuenteLineaBase"
                  value={formulario.fuenteLineaBase}
                  onChange={handleChange}
                  label="Fuente Linea Base"
                  disabled={!isEditable}
                >
                  {comboData.fuenteLineaBase.map((perio) => {
                    return (
                      <MenuItem key={perio.flbId} value={perio.flbId}>
                        {perio.flbNomFuente}
                      </MenuItem>
                    );
                  })}
                </Select>
              </FormControl>
            </Grid>

            {/* METAS DE GOBIERNO */}
            <Grid item xs={12} sx={{ height: "20vh", paddingTop: "1em" }}>
              <Box>
                <strong>Metas de Gobierno</strong>
              </Box>
              <div
                style={{ height: "100%", overflow: "auto", paddingTop: "1em" }}
              >
                {metas.map((meta, index) => (
                  <Grid
                    container
                    spacing={2}
                    //key={meta.anio + meta.valor + index}
                    key={meta.id}
                    alignItems="center"
                    mb={1}
                  >
                    <Grid item xs={3}>
                      <TextField
                        label="Año"
                        type="number"
                        value={meta.anio}
                        disabled={!isEditable}
                        onChange={(e) => {
                          let value = parseInt(e.target.value, 10);
                          if (value.toString().length < 5) {
                            
                            handleMetaChange(index, "anio", value);
                          }
                        }}
                        onBlur={() => {
                          if (meta.anio < 2012) {
                            handleMetaChange(index, "anio", 2012);
                          }
                        }}
                        helperText={
                          meta.anio < 2012
                            ? "El año debe ser igual o mayor a 2012"
                            : ""
                        }
                        inputProps={{ min: 2012 }}
                        fullWidth
                      />
                    </Grid>
                    <Grid item xs={3}>
                      <TextField
                        label="Valor"
                        //type="number"
                        value={formatCurrency(meta.valor)}
                        disabled={!isEditable}
                        onChange={(e) => {
                          const raw = e.target.value.replace(/[^0-9]/g, ""); // solo dígitos
                          const numericValue = parseInt(raw, 10) || 0;
                          handleMetaChange(index, "valor", numericValue);
                        }}
                        helperText={meta.anio < 2012 ? " " : ""}
                        fullWidth
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <IconButton
                        onClick={() => removeMeta(index)}
                        disabled={metas.length === 1 || !isEditable}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Grid>
                  </Grid>
                ))}
              </div>
              <Button
                startIcon={<AddIcon />}
                onClick={addMeta}
                variant="outlined"
                disabled={!isEditable}
                sx={{ mt: 1 }}
              >
                Añadir meta
              </Button>
            </Grid>
          </Grid>
        </Box>
      </LocalizationProvider>
    );
  }
);
