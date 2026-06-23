import {
  Avatar,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import FloodIcon from "@mui/icons-material/Flood";
import { constans } from "../../../global";
import { GlobalVars } from "../../map";
import {
  getNameByDomain,
  getNameByDomainByLayerUrl,
} from "../../../global/utils/getNameByDomain";
import { useEffect, useState } from "react";
import { ErrorTecnico } from "./ErrorTecnico";

export const RiesgoInundacionItem = (props) => {
  const { datos, handleOpenAlertError, handleSetFormulario } = props;

  const [valor, setvalor] = useState([]);

  /*  if (datos.length > 0) {
    getNameByDomainByLayerUrl(
      datos[0].attributes[`${constans.Inundacion_amenaza}`],
      constans.Inundacion_amenaza,
      constans.INUNDACION_SERVICE[2]
    ).then((data) => setvalor(data)); //datos[0].attributes['Nivel_Amenaza'];
  } else {
    setvalor("Información no encontrada");
  }
 */
  useEffect(() => {
    const fetchEstados = async () => {
      if (datos.length > 0) {
        const nuevosEstados = [];

        for (const d of datos) {
          const data = await getNameByDomainByLayerUrl(
            d.attributes[`${constans.Inundacion_amenaza}`],
            constans.Inundacion_amenaza,
            constans.INUNDACION_SERVICE[2]
          );
          nuevosEstados.push(data);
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
              <FloodIcon />
            </Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={
              <>
                <strong style={{ fontSize: "14px" }}>
                  El nivel de riesgo de inundación es:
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
        formulario="INUNDACION"
      />
    </Box>
  );
};
