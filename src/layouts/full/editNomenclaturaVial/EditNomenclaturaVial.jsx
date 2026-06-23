import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { useEffect, useState } from "react";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import Radio from "@mui/material/Radio";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Divider from "@mui/material/Divider";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import ListItemButton from "@mui/material/ListItemButton";
import { GlobalVars, seleccionarDirecciones } from "../../../layouts/map/index";
import { Checkbox, FormControlLabel, Typography, Paper, Stack } from "@mui/material";
import PlaceIcon from "@mui/icons-material/Place";
import ReactLoading from "react-loading";
//import { Transition } from "../../global/utils/Transition";

import ClearAllIcon from "@mui/icons-material/ClearAll";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { constans } from "../../../global";

import { useMediaQuery } from "@mui/material";
import fetchWithAuth from "../../../global/utils/refreshToken";
import { loadModules } from "esri-loader";
import ConfirmDialog from "../../../global/utils/ConfirmDialog";
import getArcGISToken from "../../../global/authToken";
import useAuthStore from "../../../global/store/authStore";
import { Transition } from "../../../global/utils/Transition";

const letras = [
    "",
    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
    "N", "O", "P", "Q", "R", "S", "U", "V", "W", "X", "Y", "Z",
];

const style = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "start",
    position: "relative",
 
    maxWidth: "lg",
    maxHeight: "lg",
    height: { lg: "90%", xs: "90%" },
 
    bgcolor: "background.paper",

    boxShadow: 24,
    p: 4,
};

export const EditNomenclaturaVial = ({
    open,
    setOpen,
    attributes, // New prop
    onUpdate, // New prop
}) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const user = useAuthStore((state) => state.user);

    const [viaPrimaria, setViaPrimaria] = useState("");
    const [numeroViaPrimaria, setNumeroViaPrimaria] = useState("");
    const [letraViaPrimaria, setLetraViaPrimaria] = useState("");

    const [observaciones, setObservaciones] = useState("");
    const [resolucion, setResolucion] = useState("");
    const [tipoCaso, setTipoCaso] = useState("");
    const isMobile = useMediaQuery("(max-width:599px)");

    const [openConfirm, setOpenConfirm] = useState(false);

    console.log(attributes);

    useEffect(() => {
        if (attributes) {
            setViaPrimaria(attributes.Tipo_Via || "");
            setNumeroViaPrimaria(attributes.Numero_Via || "");
            setLetraViaPrimaria(attributes.Letra_Via || "");
            // OBSERVACIO and Acto_Admin are from the layer, OBSERVAC_1 is from the backend log
            setObservaciones(attributes.OBSERVAC_1 || ""); // This might be the user's observation from previous edit
            setResolucion(attributes.Acto_Admin || "");
            // tipoCaso is not directly from layer attributes, it's a new input for the edit action
        }
    }, [attributes]);

    const limpiar = () => {
        setViaPrimaria("");
        setNumeroViaPrimaria("");
        setLetraViaPrimaria("");
        setObservaciones("");
        setResolucion("");
        setTipoCaso("");
        setError(null);
    };

    const formatDireccionVial = () => {
        let result = `${viaPrimaria} ${numeroViaPrimaria}`;
        if (letraViaPrimaria && letraViaPrimaria !== "-") {
            result += letraViaPrimaria;
        }
        return result.trim();
    };

    const isFormValid = () => {
        if (!viaPrimaria || !numeroViaPrimaria || !resolucion || !tipoCaso) {
            setError("Por favor, complete todos los campos obligatorios.");
            return false;
        }
        setError(null);
        return true;
    };

    const handleConfirmClick = () => {
        if (isFormValid()) {
            setOpenConfirm(true);
        }
    };

    const saveEditNomenclaturaVial = async () => {
        setLoading(true);
        setError(null);
        try {
            const nuevaDireccionVial = formatDireccionVial();

            await applyEditsLayerVial(nuevaDireccionVial);

            await fetchWithAuth(
                `${import.meta.env.VITE_REACT_APP_API_URL_ALT}/estadisticas/guardarCambioNomenclaturaVial`,
                {
                    method: "POST",
                    data: {
                        objectId: attributes.OBJECTID, // Assuming OBJECTID is the unique identifier for the road segment
                        direccionAntigua: `${attributes.Tipo_Via} ${attributes.Numero_Via}${attributes.Letra_Via || ''}`.trim(),
                        direccionNueva: nuevaDireccionVial,
                        observacion: observaciones || "-",
                        resolucion: resolucion,
                        tipoCaso: tipoCaso,
                        usuario: user.usuario,
                    },
                },
            );

            setOpen(false);
            limpiar();
            if (onUpdate) {
                onUpdate();
            }
        } catch (err) {
            console.error("Error al guardar la edición de nomenclatura vial:", err);
            setError("Error al guardar la edición. Intente nuevamente.");
        } finally {
            setLoading(false);
            setOpenConfirm(false);
        }
    };

    const applyEditsLayerVial = async (nuevaDireccionVial) => {
        const layer = GlobalVars.viewMap.map.allLayers.items.find((l) =>
            l.title.toUpperCase().includes("NOMENCLATURA VIAL".toUpperCase()),
        );

        if (!layer) {
            throw new Error("Capa de Nomenclatura Vial no encontrada.");
        }

        const obsCapa = attributes["OBSERVACIO"] || ""; // Original OBSERVACIO field
        const newObsCapa = obsCapa
            ? `${obsCapa.split("antigua: ")[0]} antigua: ${formatDireccionVial()}` // Update existing log
            : `Dirección Inicial: ${formatDireccionVial()} / Dirección antigua: ${formatDireccionVial()} `; // New log if none existed

        const results = await layer.applyEdits({
            updateFeatures: [
                {
                    attributes: {
                        OBJECTID: attributes.OBJECTID,
                        Tipo_Via: viaPrimaria,
                        Numero_Via: numeroViaPrimaria,
                        Letra_Via: letraViaPrimaria === "-" ? "" : letraViaPrimaria,
                        Numero_Via_Completa: nuevaDireccionVial, // Assuming a field for the full formatted name
                        Acto_Admin: resolucion,
                        Fecha: `Fecha Modificación: ${new Date().toLocaleString()}`,
                        OBSERVAC_1: `Usuario: ${user.usuario}, ${observaciones}`, // Log user and observation
                        OBSERVACIO: newObsCapa, // Update the layer's observation field
                    },
                },
            ],
        });

        console.log("Apply edits results:", results);
        if (results.updateFeatureResults.some(r => r.error)) {
            throw new Error("Error al aplicar la edición en la capa ArcGIS.");
        }
    };

    return <>

        <ConfirmDialog
            open={openConfirm}
            title="¿Editar nomenclatura vial?"
            content="Esta acción editará la nomenclatura de la vía seleccionada."
            confirmText="Sí, editar"
            cancelText="No"
            onConfirm={saveEditNomenclaturaVial}
            onCancel={() => setOpenConfirm(false)}
            disabled={loading}
        />
        <Dialog
            open={open}
            onClose={() => {
                setOpen(false);
            }}
            maxWidth="lg"
            fullWidth
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"

        >
            <DialogContent sx={style}>
                <Box sx={{ position: 'relative', p: 2, textAlign: 'center' }}>


                    <Typography variant="h6"
                        component="h3"
                        sx={{ fontWeight: 'bold', mb: 1, color: 'primary.main' }}>


                        Editor de Nomenclatura Vial
                    </Typography>

                    <Box sx={{
                        bgcolor: 'action.hover',
                        borderRadius: '8px',
                        py: 1,
                        px: 2,
                        mb: 2,
                        borderLeft: '4px solid #239B48'
                    }}>
                        <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'uppercase', fontSize: '0.65rem', fontWeight: 700 }}>
                            Vía Actual
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 500, letterSpacing: '-0.5px' }}>
                            {attributes ? `${attributes.Tipo_Via} ${attributes.Numero_Via}${attributes.Letra_Via || ''}`.trim() : 'Cargando...'}
                        </Typography>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Typography
                        variant="body1"
                        sx={{ color: 'text.secondary', fontStyle: 'italic' }}
                    >
                        Construye la nueva nomenclatura vial
                    </Typography>
                </Box>

                <Grid container columns={16} p={0} justifyContent="center">
                    <Grid item xs={15}>
                        <Paper
                            variant="outlined"
                            sx={{
                                p: 2,
                                borderRadius: '12px',
                                bgcolor: 'background.paper',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                width: '100%'
                            }}
                        >
                            <Grid
                                container
                                spacing={1}
                                columns={isMobile ? 14 : 12}
                                direction={isMobile ? "column" : "row"}
                                sx={{
                                    alignItems: "flex-end",
                                    mb: 2
                                }}
                            >
                                <Grid item xs={1} sm={4} sx={{ width: "100%" }}>
                                    <Typography fontSize={11} fontWeight="bold">
                                        Tipo de Vía*
                                    </Typography>
                                    <TextField
                                        select
                                        label=""
                                        value={viaPrimaria}
                                        onChange={(e) => setViaPrimaria(e.target.value)}
                                        fullWidth
                                        size="small"
                                    >
                                        {constans["VIA_PRINCIPAL"].map((option) => (
                                            <MenuItem
                                                translate="no"
                                                className="notranslate"
                                                key={option}
                                                value={option}
                                            >
                                                {option}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>

                                <Grid item xs={2} sm={4} sx={{ width: "100%" }}>
                                    <Typography fontSize={11} fontWeight="bold">
                                        Número de Vía*
                                    </Typography>
                                    <TextField
                                        label=""
                                        value={numeroViaPrimaria}
                                        onChange={(e) => setNumeroViaPrimaria(e.target.value)}
                                        inputProps={{ maxLength: 3 }}
                                        required
                                        fullWidth
                                        size="small"
                                    />
                                </Grid>

                                <Grid item xs={2} sm={4} sx={{ width: "100%" }}>
                                    <Typography fontSize={11} fontWeight="bold">
                                        Letra de la Vía
                                    </Typography>
                                    <TextField
                                        select
                                        label="-"
                                        value={letraViaPrimaria}
                                        onChange={(e) => setLetraViaPrimaria(e.target.value)}
                                        fullWidth
                                        size="small"
                                    >
                                        {["-", ...letras].map((option) => (
                                            <MenuItem
                                                translate="no"
                                                className="notranslate"
                                                key={option}
                                                value={option}
                                            >
                                                {option}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>
                            </Grid>

                            <Box sx={{
                                mt: 2, p: 2, bgcolor: 'action.selected', borderRadius: '8px', textAlign: 'center', border: '1px dashed #ccc', width: '100%'
                            }}>
                                <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                                    NUEVA NOMENCLATURA VIAL:
                                </Typography>
                                <Typography
                                    variant={isMobile ? "h5" : "h4"}
                                    fontWeight="900"
                                    color="primary.main"
                                    sx={{ letterSpacing: 1 }}
                                >
                                    {formatDireccionVial()}
                                </Typography>
                            </Box>

                            <Divider sx={{ my: 2, width: '100%' }} />

                            <Typography
                                variant="body1"
                                sx={{ color: 'text.secondary', fontStyle: 'italic', mb: 2 }}
                            >
                                Información de la edición
                            </Typography>

                            <Grid
                                container
                                spacing={1}
                                columns={isMobile ? 14 : 12}
                                direction={isMobile ? "column" : "row"}
                                sx={{
                                    alignItems: "flex-end",
                                    width: '100%'
                                }}
                            >
                                <Grid item xs={1} sm={12} sx={{ width: "100%" }}>
                                    <Typography fontSize={11} fontWeight="bold">
                                        Tipo de Caso*
                                    </Typography>
                                    <TextField
                                        select
                                        label=""
                                        value={tipoCaso}
                                        onChange={(e) => setTipoCaso(e.target.value)}
                                        required
                                        error={error && error.toLowerCase().includes("caso")}
                                        fullWidth
                                        size="small"
                                    >
                                        {constans["Lista_tipo_casos"].map((tc) => (
                                            <MenuItem
                                                key={tc}
                                                value={tc.normalize("NFD").replace(/[\u0300-\u036f]/g, "")}
                                            >
                                                {tc}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>
                            </Grid>

                            <Grid
                                container
                                spacing={1}
                                columns={isMobile ? 14 : 12}
                                direction={isMobile ? "column" : "row"}
                                sx={{
                                    alignItems: "flex-end",
                                    width: '100%'
                                }}
                            >
                                <Grid item xs={1} sm={12} sx={{ width: "100%" }}>
                                    <Typography fontSize={11} fontWeight="bold">
                                        Resolución o Motivo de cambio*
                                    </Typography>
                                    <TextField
                                        label=""
                                        value={resolucion}
                                        onChange={(e) => setResolucion(e.target.value)}
                                        required
                                        error={error && error.toLowerCase().includes("resolucion")}
                                        fullWidth
                                        size="small"
                                    />
                                </Grid>
                            </Grid>

                            <Grid
                                container
                                spacing={1}
                                columns={isMobile ? 14 : 12}
                                direction={isMobile ? "column" : "row"}
                                sx={{
                                    alignItems: "flex-end",
                                    width: '100%'
                                }}
                            >
                                <Grid item xs={1} sm={12} sx={{ width: "100%" }}>
                                    <Typography fontSize={11} fontWeight="bold">
                                        Observaciones
                                    </Typography>
                                    <TextField
                                        label=""
                                        value={observaciones}
                                        onChange={(e) => setObservaciones(e.target.value)}
                                        fullWidth
                                        multiline
                                        rows={2}
                                        size="small"
                                    />
                                </Grid>
                            </Grid>

                            <Stack direction={isMobile ? "column" : "row"} spacing={2} justifyContent="center" sx={{ mt: 3 }}>
                                <Button
                                    variant="outlined"
                                    color="inherit"
                                    startIcon={<ClearAllIcon />}
                                    onClick={limpiar}
                                >
                                    Limpiar
                                </Button>
                                <Box sx={{ textAlign: 'center' }}>
                                    <Button
                                        variant="contained"
                                        startIcon={<CheckIcon />}
                                        onClick={handleConfirmClick}
                                        sx={{ px: 4, bgcolor: `${"certificate.secondary"}` }}
                                        disabled={loading}
                                    >
                                        Confirmar Edición
                                    </Button>
                                    {error && (
                                        <Typography variant="caption" display="block" sx={{ color: 'error.main', mt: 1, fontWeight: 'bold' }}>
                                            {error}
                                        </Typography>
                                    )}
                                </Box>
                            </Stack>
                        </Paper>
                    </Grid>
                </Grid >

            </DialogContent>
        </Dialog >
    </>
}