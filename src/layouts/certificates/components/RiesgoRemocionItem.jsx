import {
  Avatar,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import LandslideIcon from "@mui/icons-material/Landslide";
import { getNameByDomainByLayerUrl } from "../../../global/utils/getNameByDomain";
import { constans } from "../../../global";
import { useEffect, useState } from "react";
import { ErrorTecnico } from "./ErrorTecnico";

export const RiesgoRemocionItem = (props) => {
  const { datos, handleOpenAlertError, handleSetFormulario } = props;
  //let valor = "-";

  const [valor, setvalor] = useState([]);

 /*  if (datos.length > 0) {
    //valor = datos[0].attributes['Nivel_Amenaza'];
    //valor = getNameByDomainByLayerUrl()

    getNameByDomainByLayerUrl(
      datos[0].attributes[`${constans.RiesgoRe_riesgoRemocion}`],
      constans.RiesgoRe_riesgoRemocion,
      constans.RIESGO_REMOCION_SERVICE[2]
    ).then((value) => setvalor(value));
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
            d.attributes[`${constans.RiesgoRe_riesgoRemocion}`],
            constans.RiesgoRe_riesgoRemocion,
            constans.RIESGO_REMOCION_SERVICE[2]
          );
          nuevosEstados.push(data);
        }

        const estados = new Set(nuevosEstados)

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
                  El nivel de Riesgo de remoción en Masa es:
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
        formulario="RIESGO REMOCION"
      />
    </Box>
  );
};
