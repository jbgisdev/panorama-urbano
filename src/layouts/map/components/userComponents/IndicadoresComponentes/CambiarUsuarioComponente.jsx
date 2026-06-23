import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  CircularProgress,
} from "@mui/material";
import ConfirmDialog from "../../../../../global/utils/ConfirmDialog";
import useAuthStore from "../../../../../global/store/authStore";

const CambiarUsuarioComponente = ({ open, setOpen, fichaIndicador }) => {
  const user = useAuthStore((state) => state.user);

  const [usuarios, setUsuarios] = useState([]);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState("");
  const [observaciones, setObservaciones] = useState("");
  const [loading, setLoading] = useState(false);

  const [openConfirm, setOpenConfirm] = useState(false);

  useEffect(() => {
    console.log(fichaIndicador);

    if (fichaIndicador) {
      // Obtener lista de usuarios desde la API
      const fetchUsuarios = async () => {
        const url = `${
          import.meta.env.VITE_REACT_APP_API_URL_ALT
        }/user/getUsers`;
        try {
          const response = await fetchWithAuth(url);
          setUsuarios(response.data);
        } catch (error) {
          console.error("Error al obtener usuarios:", error);
        }
      };
      fetchUsuarios();
    }
  }, [fichaIndicador]);

  useEffect(() => {
    setUsuarioSeleccionado("");
    setObservaciones("");
  }, [open]);

  const handleAsignarUsuario = async () => {
    if (!usuarioSeleccionado || !observaciones) return;
    setLoading(true);
    setOpenConfirm(false);
    try {
      const url = `${import.meta.env.VITE_REACT_APP_API_URL_ALT}`;
      console.log({
        usuarioId: usuarioSeleccionado,
        observacion: observaciones,
        estado: fichaIndicador?.estado,
      });
      const response = await fetchWithAuth(
        `${url}/indicadores/${fichaIndicador?.fichaIndicador?.indId}/cambiar-responsable`,
        {method: "POST",data: {
          usuarioId: usuarioSeleccionado,
          observacion: `${observaciones} + (Cambio responsable)`,
          estado: fichaIndicador?.estado,
          usuarioValId: user.id,
        }}
      );

      setOpen(false);
    } catch (error) {
      console.error("Error", error);
    }
    setLoading(false);
    setOpenConfirm(false);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Reasignar indicador a nuevo usuario</DialogTitle>
        <DialogContent>
          <FormControl fullWidth margin="normal">
            <InputLabel id="usuario-label">Seleccionar usuario</InputLabel>
            <Select
              labelId="usuario-label"
              value={usuarioSeleccionado}
              label="Seleccionar usuario"
              onChange={(e) => setUsuarioSeleccionado(e.target.value)}
            >
              <MenuItem value="">
                <em>-- Selecciona --</em>
              </MenuItem>
              {usuarios.map((usuario) => (
                <MenuItem key={usuario.id} value={usuario.id}>
                  {usuario.nombre} {usuario.apellidos}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            label="Observaciones"
            multiline
            rows={4}
            fullWidth
            margin="normal"
            value={observaciones}
            onChange={(e) => setObservaciones(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} color="secondary">
            Cancelar
          </Button>
          <Button
            onClick={() => setOpenConfirm(true)}
            color="primary"
            disabled={loading || !usuarioSeleccionado || !observaciones}
            variant="contained"
            startIcon={loading ? <CircularProgress size={20} /> : null}
          >
            {loading ? "Asignando..." : "Asignar nuevo usuario"}
          </Button>
        </DialogActions>
      </Dialog>
      <ConfirmDialog
        open={openConfirm}
        title="¿Cambiar de usuario?"
        content="Esta acción cambiará el usuario responsable del indicador."
        confirmText="Sí, cambiar"
        cancelText="No"
        onConfirm={handleAsignarUsuario}
        onCancel={() => setOpenConfirm(false)}
        disabled={loading}
      />
    </>
  );
};

export default CambiarUsuarioComponente;
