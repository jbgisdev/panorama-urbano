import axios from "axios";
import useAuthStore from "../store/authStore";

const refreshAccessToken = async (refreshToken) => {
  try {
    const res = await axios.post(
      `${import.meta.env.VITE_REACT_APP_API_URL_ALT}/user/refreshToken`,
      { refreshToken: refreshToken }
    );

    const data = res.data;

    return data.accessToken;
  } catch (error) {
    console.error("❌ Error al refrescar token:", error);
    return null;
  }
};

const fetchWithAuth = async (url, options = {}) => {
  const { user, setToken } = useAuthStore.getState();
  const token = user.token;
  const refreshToken = user.refreshToken;

  const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};

  console.log("Tokens", token, refreshToken);

  try {
    // Primera request
    let res = await axios({
      url,
      ...options,
      headers: { ...options.headers, ...authHeaders },
    });

    console.log("options", {
      ...options,
      headers: { ...options.headers, ...authHeaders },
    });

    return res; // ✅ si todo sale bien, devolvemos la respuesta
  } catch (error) {
    // Si fue un 401 (token expirado)
    if (error.response && (error.response.status === 403 || error.response.status === 401)) {
      console.warn("Token expirado, intentando refrescar...");

      const newToken = await refreshAccessToken(refreshToken);

      if (!newToken) {
        console.error("No se pudo refrescar el token.");
        // clearAuth(); // <-- opcional si usas Zustand o logout
        throw error; // o return error.response si prefieres
      }

      // Reintentar la request con el nuevo token
      try {
        const retryRes = await axios({
          url,
          ...options,
          headers: {
            ...options.headers,
            Authorization: `Bearer ${newToken}`,
          },
        });

        setToken(newToken);

        return retryRes; // ✅ devuelve la nueva respuesta
      } catch (retryError) {
        console.error("Error al reintentar con nuevo token:", retryError);
        throw retryError;
      }
    }

    // Si no fue un 401, lanzamos el error original
    throw error;
  }
};

export default fetchWithAuth;
