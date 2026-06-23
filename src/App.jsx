import { CssBaseline, ThemeProvider } from "@mui/material";
import { useRoutes } from "react-router-dom";
import { Router } from "./routes/router.jsx";
import { setDefaultOptions } from 'esri-loader';


import { baselightTheme } from "./theme/DefaultColors.js";
import "../src/css/styles.css";

setDefaultOptions({ version: '4.32' })

// Configura el idioma global
window.dojoConfig = {
  locale: 'es'
};

function App() {
  // const routing = useRoutes(Router);
  const theme = baselightTheme;

  if (!String.prototype.capitalize) {
    String.prototype.capitalize = function () {
      return this.split(" ")
        .map((word) =>
          word
            .split("-")
            .map(
              (word) =>
                word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
            )
            .join("-")
        )
        .join(" ");
    };
  }

  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <Router />
        {/*   {routing} */}
        {/* <MapaComponente /> */}
      </ThemeProvider>
    </>
  );
}

export default App;
