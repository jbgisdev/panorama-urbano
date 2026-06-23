import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";

import axios from "axios";
import useAuthStore from "../../../../../global/store/authStore";
import ConfirmDialog from "../../../../../global/utils/ConfirmDialog";

const RevisionComponente = ({
  open,
  setOpen,
  indicador,
  usuario,
  estadoFicha,
  onClose,
}) => {
  const [observacion, setObservacion] = useState("");
  const [estado, setEstado] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const [openConfirm, setOpenConfirm] = useState(false);

  const actualUser = useAuthStore((state) => state.user);

  useEffect(() => {
    setEstado("");
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    setObservacion("");
  };

  const enviarRevision = async () => {
    const urlBase = import.meta.env.VITE_REACT_APP_API_URL_ALT;
    setLoading(true);
    try {
      const payload = {
        fkFichaIndicador: indicador.indId,
        estado: estado.toUpperCase(),
        observacion: observacion,
        usuarioCreador: usuario.id,
        usuarioValidador: actualUser.id,
      };

      await fetchWithAuth(`${urlBase}/indicadores/estado`, {
        data: { ...payload },
        method: "POST",
      });
      setLoading(false);
      onClose();
    } catch (error) {
      console.error("Error al enviar la revisión:", error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await enviarRevision();
    setOpenConfirm(false);
    handleClose();
  };

  return (
    <>
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Revisión de Indicador</DialogTitle>
        <DialogContent>
          <Box mb={2}>
            <Typography variant="subtitle1">
              <strong>Indicador:</strong> {indicador.indNombreIndicador}
            </Typography>
            {/* <Typography variant="body2" color="text.secondary">
            <strong>Descripción:</strong> {indicador.indDescripcionIndicador}
          </Typography> */}
            <Typography variant="body2" color="text.secondary">
              <strong>Usuario:</strong> {usuario.nombre}
            </Typography>
          </Box>

          <FormControl fullWidth required error={error} margin="normal">
            <InputLabel id="estado-label">Estado</InputLabel>
            <Select
              labelId="estado-label"
              id="estado"
              value={estado}
              label="Estado"
              onChange={(e) => setEstado(e.target.value)}
            >
              <MenuItem value="DEVUELTO">Devuelto</MenuItem>
              <MenuItem
                value="PUBLICADO"
                disabled={estadoFicha.estado == "DEVUELTO"}
              >
                Publicado
              </MenuItem>
            </Select>
            {error && <FormHelperText>Selecciona un estado</FormHelperText>}
          </FormControl>

          <TextField
            label="Observación"
            multiline
            rows={4}
            fullWidth
            value={observacion}
            onChange={(e) => setObservacion(e.target.value)}
            variant="outlined"
            required
          />
          <DialogActions sx={{ px: 0, pt: 2 }}>
            <Button onClick={handleClose}>Cancelar</Button>
            <Button
              variant="contained"
              color="primary"
              onClick={(e) => {
                e.preventDefault();
                setOpenConfirm(true);
              }}
            >
              Finalizar
            </Button>
          </DialogActions>
        </DialogContent>
      </Dialog>
      <ConfirmDialog
        open={openConfirm}
        title="¿Enviar Revisión?"
        content="Esta acción cambiará el estado del indicador."
        confirmText="Sí, cambiar"
        cancelText="No"
        onConfirm={handleSubmit}
        onCancel={() => setOpenConfirm(false)}
        disabled={loading}
      />
    </>
  );
};

export default RevisionComponente;
