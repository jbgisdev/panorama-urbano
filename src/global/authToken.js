import axios from "axios";
import { loadModules } from "esri-loader";

const getArcGISToken = async () => {
  const url = "https://www.arcgis.com/sharing/rest/oauth2/token";

  const params = new URLSearchParams();
  params.append("client_id", import.meta.env.VITE_ARCGIS_CLIENID);
  params.append("client_secret", import.meta.env.VITE_ARCGIS_CLIENT_SECRET);
  params.append("grant_type", "client_credentials");

  try {
    const { data } = await axios.post(url, params, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
    });

    if (data.access_token) {

      // Registrar el token en ArcGIS Identity Manager
      registerToken(data.access_token);

      return data.access_token;
    } else {
      console.error("❌ Error obteniendo el token:", data);
      return null;
    }
  } catch (error) {
    console.error("❌ Error en la solicitud:", error);
    return null;
  }
};

// Función para registrar el token en ArcGIS Identity Manager
const registerToken = async (token) => {
  try {
    const [esriId] = await loadModules(["esri/identity/IdentityManager"]);

    esriId.registerToken({
      server: "https://www.arcgis.com/sharing/rest",
      token: token,
    });

  } catch (error) {
    console.error("❌ Error registrando el token:", error);
  }
};

export default getArcGISToken;
