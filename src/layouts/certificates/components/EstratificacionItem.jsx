import {
  Avatar,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import { ErrorTecnico } from "./ErrorTecnico";
import { constans } from "../../../global";

export const EstratificacionItem = (props) => {
  const { datos, handleOpenAlertError, handleSetFormulario } = props;
  let valor = "";

  if (datos.length > 0) {
    const estrato =
      datos[0].attributes[`${constans.Estratificacion_tipoEstratificacion}`];
    if (estrato == 0) {
      valor = "0 (CERO)";
    } else {
      if (estrato == 1) {
        valor = "1 (UNO)";
      } else {
        if (estrato == 2) {
          valor = "2 (DOS)";
        } else {
          if (estrato == 3) {
            valor = "3 (TRES)";
          } else {
            if (estrato == 4) {
              valor = "4 (CUATRO)";
            } else {
              if (estrato == 5) {
                valor = "5 (CINCO)";
              } else {
                if (estrato == 6) {
                  valor = "6 (SEIS)";
                } else {
                  if (estrato == 7) {
                    valor = "7 (SIETE)";
                  } else {
                    valor = "--";
                  }
                }
              }
            }
          }
        }
      }
    }
  } else {
    valor = "Información no encontrada";
  }

  return (
    <Box>
      <List sx={{ width: "100%", maxWidth: 380 }}>
        <ListItem>
          <ListItemAvatar>
            <Avatar>
              <HomeIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={
              <>
                <strong style={{ fontSize: "14px" }}>
                  El estrato del predio consultado es:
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
        formulario="ESTRATIFICACION"
      />
    </Box>
  );
};
