import SignpostIcon from "@mui/icons-material/Signpost";
import {
  Avatar,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import { ErrorTecnico } from "./ErrorTecnico";
import { constans } from "../../../global";
export const NomenclaturaItem = (props) => {
  const { datos, handleOpenAlertError, handleSetFormulario } = props;
  let valor = "";

  if (datos.length > 0) {
    valor = datos[0].attributes[`${constans.Nomenclatura_nomenclatura}`];
  } else {
    valor = "Información no encontrada";
  }

  return (
    <Box>
      <List sx={{ width: "100%", maxWidth: 380 }}>
        <ListItem>
          <ListItemAvatar>
            <Avatar>
              <SignpostIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={
              <>
                <strong style={{ fontSize: "14px" }}>
                  La nomenclatura del predio consultado es:
                </strong>
              </>
            }
            secondary={
              <>
                <strong style={{ fontSize: "16px", color: "green" }}>
                  {valor}
                </strong>
              </>
            }
          />
        </ListItem>
      </List>

      <ErrorTecnico
        handleOpenAlertError={handleOpenAlertError}
        handleSetFormulario={handleSetFormulario}
        formulario="NOMENCLATURA"
      />
    </Box>
  );
};
