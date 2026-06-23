import axios from "axios";
import fetchWithAuth from "./utils/refreshToken";

export const registrarActividadUsuario = async ({
  accion,
  usuario,
  consulta = "",
  token,
}) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    data: { accion, usuario, consulta },
  };

  try {
    fetchWithAuth(
      `${
        import.meta.env.VITE_REACT_APP_API_URL_ALT
      }/estadisticas/registrarActividadUsuario`,
      options
    );
    //await axios.request(options);
  } catch (error) {
    console.error(error);
  }
};
