import { memo } from "react";
import { Box, Grid, TextField } from "@mui/material";

export const ThirdForm = memo(({ formulario, handleChange, isEditable }) => {
  /* 
  Fuentes de informacion (texto),
  Fuentes de informacion URL (texto),
   Observaciones (text area) */
  return (
    <Box sx={{ height: "95%", padding: "2em 1em" }}>
      <Grid container spacing={2}>
        {/* FUENTES DE INFORMACIÓN */}
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Fuentes de información"
            name="fuentesInformacion"
            value={formulario.fuentesInformacion}
            onChange={handleChange}
            disabled={!isEditable}
          />
        </Grid>

        {/* FUENTES DE INFORMACIÓN URL */}
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Fuentes de información URL"
            name="fuentesInformacionUrl"
            value={formulario.fuentesInformacionUrl}
            onChange={handleChange}
            disabled={!isEditable}
          />
        </Grid>

        {/* OBSERVACIONES */}
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Observaciones"
            name="observaciones"
            value={formulario.observaciones}
            onChange={handleChange}
            multiline
            rows={4}
            disabled={!isEditable}
          />
        </Grid>
      </Grid>
    </Box>
  );
});
