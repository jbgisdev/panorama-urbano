import { Box, Button, Typography } from "@mui/material";
import ReportIcon from "@mui/icons-material/Report";

export const ErrorTecnico = (props) => {
  const { handleOpenAlertError, handleSetFormulario, formulario } = props;

 
  return (
    <Box
      display={"flex"}
      alignItems="center"
      gap={2}
      sx={{ m: 2, p: 2, bgcolor: `${"grey.100"}`, borderRadius: "8px" }}
    >
      <>
        <Box>
          <Typography variant="h6" mb={1} sx={{ fontSize: "12px" }}>
            Si el predio consultado presenta inconsistencias en la información
            mostrada reportelo a continuación:
          </Typography>
          <Button
            color="error"
            variant="contained"
            size="small"
            startIcon={<ReportIcon />}
            onClick={() => {
              handleSetFormulario(formulario);
              handleOpenAlertError()
            }}
          >
            Reportar Error Técnico
          </Button>
        </Box>
      </>
    </Box>
  );
};
