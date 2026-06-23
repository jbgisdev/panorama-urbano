import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
import { GlobalVars } from "../../../layouts/map/index";
import { Typography, Paper, Stack, Divider } from "@mui/material";
import ReactLoading from "react-loading";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { constans } from "../../../global";
import { useMediaQuery } from "@mui/material";
import fetchWithAuth from "../../../global/utils/refreshToken";
import { loadModules } from "esri-loader";
import ConfirmDialog from "../../../global/utils/ConfirmDialog";
import useAuthStore from "../../../global/store/authStore";

const estratos = ["1", "2", "3", "4", "5", "6"];

const style = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "start",
  position: "relative",
  maxWidth: "sm",
  maxHeight: "lg",
  height: { lg: "auto", xs: "90%" },
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};

export const EditEstratificacion = ({
  open,
  setOpen,
  referencia,
  geometria,
  attributes,
  onUpdate,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const user = useAuthStore((state) => state.user);

  const [estrato, setEstrato] = useState("");
  const [observaciones, setObservaciones] = useState("");
  const [resolucion, setResolucion] = useState("");
  const [tipoCaso, setTipoCaso] = useState("");
  const isMobile = useMediaQuery("(max-width:599px)");

  const [openConfirm, setOpenConfirm] = useState(false);

  useEffect(() => {
    limpiar();
  }, [open]);

  const limpiar = () => {
    setEstrato("");
    setObservaciones("");
    setResolucion("");
    setTipoCaso("");
    setError(null);
  };

  const handleSave = () => {
    if (!estrato) {
      setError("Falta seleccionar el nuevo estrato.");
      return;
    }
    if (!tipoCaso) {
      setError("Falta el campo tipo de caso.");
      return;
    }
    if (!resolucion) {
      setError("Falta el campo Resolución.");
      return;
    }

    saveEditEstratificacion();
  };

  const getLatLonFromCentroid = async (geometry) => {
    const [projection, SpatialReference] = await loadModules([
      "esri/geometry/projection",
      "esri/geometry/SpatialReference",
    ]);
    await projection.load();
    const wgs84 = new SpatialReference({ wkid: 4326 });
    const projected = projection.project(geometry, wgs84);
    return {
      latitud: projected.latitude,
      longitud: projected.longitude,
    };
  };

  const saveEditEstratificacion = async () => {
    setLoading(true);
    try {
      const { latitud, longitud } = await getLatLonFromCentroid(geometria);

      await applyEditsLayer();

      /* await fetchWithAuth(
        `${import.meta.env.VITE_REACT_APP_API_URL_ALT}/estadisticas/guardarCambioEstratificacion`,
        {
          method: "POST",
          data: {
            referencia: referencia,
            estratoAntiguo: estratoViejo,
            estratoNuevo: estrato,
            latitud,
            longitud,
            observacion: observaciones || "-",
            resolucion: resolucion,
            tipoCaso,
          },
        },
      );
 */
      setOpen(false);
      limpiar();
      onUpdate();
    } catch (error) {
      console.error("Error al guardar:", error);
      setError("Ocurrió un error al guardar los cambios.");
    } finally {
      setLoading(false);
      setOpenConfirm(false);
    }
  };

  const applyEditsLayer = async () => {
    const layer = GlobalVars.viewMap.map.allLayers.items.find((l) =>
      l.title.toUpperCase() == ("estrato".toUpperCase()),
    );

    /* const fieldEstrato = constans.Estratificacion_tipoEstratificacion;
    const obsCapa = attributes["OBSERVACIO"] ? attributes["OBSERVACIO"].trim() : "";

    const newObsCapa = obsCapa
      ? `${obsCapa.split("antiguo: ")[0]} antiguo: ${estratoViejo}`
      : `Estrato Inicial: ${estratoViejo} / Estrato antiguo: ${estratoViejo}`; */

    await layer.applyEdits({
      updateFeatures: [
        {
          attributes: {
            FID: attributes.FID,
            ObjectID: attributes.ObjectID,
            /* OBJECTID: attributes.OBJECTID,
            [fieldEstrato]: estrato,
            Acto_Admin: resolucion,
            Fecha: `Fecha Modificación: ${new Date().toLocaleString()}`,
            OBSERVAC_1: `Usuario: ${user.usuario}, ${observaciones}`,
            OBSERVACIO: newObsCapa, */
            ESTRATO: estrato,
            observaciones_actualizacion: tipoCaso,
            pu_fecha_actualizacion: `${new Date().toLocaleString()}`,
            pu_observaciones_actualizacion:  observaciones,
            pu_resolucion_actualizacion: resolucion,
            usuario_panorama: user.nombre,
          },
        },
      ],
    });
  };

  const test = () => {
    /*   console.log(GlobalVars.viewMap.map.allLayers.items.find((l) =>
        l.title.toUpperCase() == ("estrato".toUpperCase()),
      ), GlobalVars.viewMap.map.allLayers.items.map(l => [l.title, l.url])
        , GlobalVars.viewMap.map.allLayers.items) */
    console.log("attributess", attributes, user);
    
  }
  return (
    <>
      <ConfirmDialog
        open={openConfirm}
        title="¿Editar estratificación?"
        content="Esta acción editará el estrato del predio."
        confirmText="Sí, editar"
        cancelText="No"
        onConfirm={handleSave}
        onCancel={() => setOpenConfirm(false)}
        disabled={loading}
      />
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogContent sx={style}>
          <Box sx={{ position: 'relative', p: 2, textAlign: 'center' }}>
          {/*   <button onClick={() => test()}> test</button> */}
            <IconButton onClick={() => setOpen(false)} sx={{ position: 'absolute', top: 8, right: 8, color: 'text.secondary' }} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1, color: 'primary.main' }}>Editor de Estratificación</Typography>
            <Box sx={{ bgcolor: 'action.hover', borderRadius: '8px', py: 1, px: 2, mb: 2, borderLeft: '4px solid #239B48' }}>
              <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: 700 }}>Estrato Actual</Typography>
              <Typography variant="h5" sx={{ fontWeight: 500 }}>{attributes.ESTRATO}</Typography>
              {estrato && (
                <Box sx={{ mt: 2, p: 1, bgcolor: 'action.selected', borderRadius: '8px', border: '1px dashed #ccc' }}>
                  <Typography variant="caption" color="textSecondary">ESTRATO NUEVO RESULTANTE:</Typography>
                  <Typography variant="h4" fontWeight="900" color="primary.main">{estrato}</Typography>
                </Box>
              )}
            </Box>
            <Divider sx={{ my: 2 }} />
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Typography variant="caption" fontWeight="bold">Nuevo Estrato*</Typography>
                <TextField select size="small" fullWidth value={estrato} onChange={(e) => setEstrato(e.target.value)}>
                  {estratos.map((option) => (<MenuItem key={option} value={option}>{option}</MenuItem>))}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" fontWeight="bold">Tipo de Caso*</Typography>
                <TextField select size="small" fullWidth value={tipoCaso} onChange={(e) => setTipoCaso(e.target.value)}>
                  {constans["Lista_tipo_casos"].map((tc) => (<MenuItem key={tc} value={tc.normalize("NFD").replace(/[\u0300-\u036f]/g, "")}>{tc}</MenuItem>))}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" fontWeight="bold">Resolución o Motivo de cambio*</Typography>
                <TextField size="small" fullWidth value={resolucion} onChange={(e) => setResolucion(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" fontWeight="bold">Observaciones</Typography>
                <TextField multiline rows={2} fullWidth size="small" value={observaciones} onChange={(e) => setObservaciones(e.target.value)} />
              </Grid>
            </Grid>
            {error && <Typography variant="caption" sx={{ color: 'error.main', mt: 1, fontWeight: 'bold' }}>{error}</Typography>}
            <Stack direction={isMobile ? "column" : "row"} spacing={2} justifyContent="center" sx={{ mt: 3 }}>
              <Button variant="outlined" color="inherit" startIcon={<ClearAllIcon />} onClick={limpiar}>Limpiar</Button>
              <Button variant="contained" startIcon={<CheckIcon />} onClick={() => setOpenConfirm(true)} sx={{ px: 4, bgcolor: "certificate.secondary" }} disabled={loading}>
                {loading ? "Guardando..." : "Confirmar Cambio"}
              </Button>
            </Stack>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};
