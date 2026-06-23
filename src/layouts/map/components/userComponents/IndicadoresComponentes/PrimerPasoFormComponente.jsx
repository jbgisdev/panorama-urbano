import { memo } from "react";
import {
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import formatCurrency from "../../../../../global/utils/formatCurrency";
import { formatearMiles } from "../../../../../global/utils/formatMiles";

export const FirstForm = memo(
  ({ formulario, handleChange, comboData, isEditable }) => {
    /*   Nombre del indicador (texto), Sector (combo), Módulo / Componente
    (combo), Entidad (combo), Metodología de medición (texto), Fórmula de
    cálculo (texto), Días de rezago (texto) , Serie disponible (texto) ,
    Fuentes de información (texto) */
    return (
      <Grid container spacing={2} p={5}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Nombre del indicador"
            name="nombre"
            value={formulario.nombre}
            onChange={handleChange}
            disabled={!isEditable}
          />
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth>
            <InputLabel>Sector</InputLabel>
            <Select
              name="sector"
              value={formulario.sector}
              onChange={handleChange}
              label="Sector"
              disabled={!isEditable}
            >
              {comboData.sectores.map((sec) => {
                return (
                  <MenuItem key={sec.secId} value={sec.secId}>
                    {sec.secNombreSector}
                  </MenuItem>
                );
              })}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth>
            <InputLabel>Módulo / Componente</InputLabel>
            <Select
              name="modulo"
              value={formulario.modulo}
              onChange={handleChange}
              label="Módulo / Componente"
              disabled={!isEditable}
            >
              {comboData.modulos.map((mod) => {
                return (
                  <MenuItem key={mod.modId} value={mod.modId}>
                    {mod.modNombreModulo}
                  </MenuItem>
                );
              })}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth>
            <InputLabel>Entidad</InputLabel>
            <Select
              name="entidad"
              value={formulario.entidad}
              onChange={handleChange}
              label="Entidad"
              disabled={!isEditable}
            >
              {comboData.entidades.map((ent) => {
                return (
                  <MenuItem key={ent.entId} value={ent.entId}>
                    {ent.entNombreEntidad}
                  </MenuItem>
                );
              })}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Metodología de medición"
            name="metodologia"
            value={formulario.metodologia}
            onChange={handleChange}
            disabled={!isEditable}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Fórmula de cálculo"
            name="formula"
            value={formulario.formula}
            onChange={handleChange}
            multiline
            rows={2}
            disabled={!isEditable}
          />
        </Grid>

        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Días de rezago"
            name="rezago"
            value={formatearMiles(formulario.rezago)}
            onChange={(e) => {
              
              const raw = e.target.value.replace(/[^0-9]/g, ""); // solo dígitos
              const numericValue = parseInt(raw, 10) || 0;

              const ee = {target: {}}
              ee.target.value = numericValue;
              ee.target.name = e.target.name;
              if (numericValue.toString().length < 5) {
                handleChange(ee);
                
              }
            }}
            disabled={!isEditable}
          />
        </Grid>

        {/* <Grid item xs={6}>
          <TextField
            fullWidth
            label="Serie disponible"
            name="serie"
            value={formulario.serie}
            onChange={handleChange}
            disabled={!isEditable}
          />
        </Grid> */}

        {/*  <Grid item xs={4}>
          <TextField
            fullWidth
            label="Fuentes de información"
            name="fuentes"
            value={formulario.fuentes}
            onChange={handleChange}
            disabled={!isEditable}
          />
        </Grid> */}
      </Grid>
    );
  }
);
