import {
  Avatar,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import LandslideIcon from "@mui/icons-material/Landslide";
import {
  getNameByDomain,
  getNameByDomainByLayerUrl,
} from "../../../global/utils/getNameByDomain";
import { constans } from "../../../global";
import { useEffect, useState } from "react";
import { ErrorTecnico } from "./ErrorTecnico";

export const AmenazaRemocionItem = (props) => {
  const { datos, handleOpenAlertError, handleSetFormulario } = props;

  const [valor, setvalor] = useState([]);

  useEffect(() => {
    const fetchEstados = async () => {
      if (datos.length > 0) {
        const nuevosEstados = [];

        for (const d of datos) {
          /* const data = await getNameByDomainByLayerUrl(
            d.attributes["Nivel_Amenaza"],
            "Nivel_Amenaza",
            constans.REMOCION_SERVICE[2]
          ); */
          nuevosEstados.push(d.attributes["Amenaza"]);
        }
        const estados = new Set(nuevosEstados);

        setvalor([...estados]);
      } else {
        setvalor(["Información no encontrada"]);
      }
    };

    fetchEstados();
  }, []);

  return (
    <Box>
      <List sx={{ width: "100%", maxWidth: 380 }}>
        <ListItem>
          <ListItemAvatar>
            <Avatar>
              <LandslideIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={
              <>
                <strong style={{ fontSize: "14px" }}>
                  El nivel de amenaza de Remoción en Masa es:
                </strong>
              </>
            }
            secondary={
              <>
                <strong style={{ fontSize: "16px", color: "green" }}>
                  {valor.join(", ")}
                </strong>
              </>
            }
          />
        </ListItem>
      </List>

      <ErrorTecnico
        handleOpenAlertError={handleOpenAlertError}
        handleSetFormulario={handleSetFormulario}
        formulario="REMOCION"
      />
    </Box>
  );
};
