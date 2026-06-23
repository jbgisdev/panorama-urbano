import React, { useContext, useState } from "react";
import {
  useMediaQuery,
  Box,
  Drawer,
  Avatar,
  Button,
  Dialog,
  Typography,
} from "@mui/material";
import Fab from "@mui/material/Fab";
import { styled } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import Logo from "../shared/logo/Logo";
//import SidebarItems from "./SidebarItems";
//import { Validar } from "./Validar";
import { NameContext } from "../../../global/index";
import { SidebarItems } from "./SidebarItems";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import CloseIcon from "@mui/icons-material/Close";
import AdsClickIcon from '@mui/icons-material/AdsClick';

import FactCheckIcon from "@mui/icons-material/FactCheck";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import PersonIcon from "@mui/icons-material/Person";

import logoPanorama from "../../../assets/images/logos/logo-panorama-3.png";
import { Link } from "react-router-dom";
import { LoginModal } from "../loginModal/LoginModal";
import useAuthStore from "../../../global/store/authStore";
import axios from "axios";
import getArcGISToken from "../../../global/authToken";
import { useTheme } from "@mui/material/styles";
import SendIcon from "@mui/icons-material/Send";
import { registrarActividadUsuario } from "../../../global/registerUserActivity";

const FabButton = styled(Fab)(({ theme }) => ({
  position: "absolute",
  right: "12px", // Alineado a la derecha del contenedor padre
  top: "12px",   // Espacio equilibrado desde arriba
  zIndex: 10,
  backgroundColor: "#009a3e",
  color: "#fff",
  width: "32px",
  height: "32px",
  minHeight: "32px", // Evita que MUI fuerce el tamaño estándar
  boxShadow: "0 2px 8px rgba(0,0,0,0.15)", // Sombra suave para profundidad
  transition: "all 0.2s ease-in-out",

  "& svg": {
    fontSize: "1.2rem", // Icono bien proporcionado
  },

  "&:hover": {
    backgroundColor: "#239B48", // Un verde más brillante, no más oscuro
    transform: "scale(1.1)",    // Pequeña animación de crecimiento
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
  },

  "&:active": {
    transform: "scale(0.95)", // Feedback táctil al hacer clic
  },
}));
const CustomButtons = ({ name, color, icon, action, hexaColor, textColor = "text.primary" }) => (
  <Button
    onClick={action}
    sx={{
      width: '100%',
      minHeight: '70px',
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      gap: 1,
      borderRadius: "12px",
      textTransform: "none",
      // Glassmorphism effect
      backgroundColor: hexaColor ? `${hexaColor}22` : "rgba(0,0,0,0.04)",
      border: `1px solid ${hexaColor ? hexaColor : 'rgba(0,0,0,0.08)'}`,
      color: textColor === "white" ? hexaColor || "primary.main" : textColor,
      transition: "all 0.3s ease",
      "&:hover": {
        backgroundColor: hexaColor || "primary.main",
        color: "white",
        transform: "translateY(-3px)",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        "& svg": { color: "white" }
      },
    }}
  >
    <Box sx={{
      color: hexaColor || "#545353ff",
      display: 'flex',
      transition: "color 0.3s"
    }}>
      {React.cloneElement(icon, { sx: { fontSize: 20 } })}
    </Box>
    <Typography
      variant="caption"
      sx={{
        fontSize: "0.55rem",
        fontWeight: 600,
        textAlign: "center",
        lineHeight: 1.2,
        whiteSpace: "pre-line" // Permite el \n si lo usas
      }}
    >
      {name}
    </Typography>
  </Button>
);

const FloatingCard = ({ setOpenLogin }) => {
  const [openInstructivo, setOpenInstructivo] = useState(false);

  const user = useAuthStore((state) => state.user);

  const handleClickOpen = () => {
    setOpenInstructivo(true);
  };
  const handleClose = () => {
    setOpenInstructivo(false);
  };

  return (
    <>
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
        }}
      //className="WidgetWrapper__Wrapper-sc-1bv4zy4-0 ctHpde"
      /*   style={{
border: "2px solid black",
height: "fit-content",
width: "fit-content",
}} */
      >
        {/* <span data-focus-scope-start="true" hidden=""></span> */}
        <div
          //className="InitialMessageBubble__StyleWrapper-sc-1u8mvwr-0 cZrkID"
          aria-label="Mensaje de bienvenida"
          role="status"
          style={{
            /* border: "2px solid black", */
            //boxShadow: "0 4px 16px rgba(0, 0, 0, 0.3)",
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            role="button"
            //tabIndex="0"
            aria-haspopup="dialog"
            //className="initial-message-bubble"
            aria-label="Abrir live chat"
            aria-describedby="welcome-message"
            style={{
              width: "90%",
              marginTop: "0.5rem",
              marginBottom: "1.2rem",
            }}
          >
            <div
              //   data-test-id="initial-message-avatar-wrapper"
              className="initial-message-avatar justify-centerfloat"
              style={{ top: "-24px" }}
            ></div>
            <Box sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              mb: 2,
              p: 0.8,
              borderRadius: '12px 12px 12px 0', // Estilo burbuja de chat
              bgcolor: '#F5F5F5', // Verde muy suave (Barranquilla)
              borderLeft: '4px solid #239B48' // Acento verde
            }}>
              <Avatar
                sx={{
                  bgcolor: '#239B48',
                  width: 32,
                  height: 32,
                  fontSize: '1rem'
                }}
              >
                <AdsClickIcon />
              </Avatar>
              <Typography
                variant="body2"
                sx={{ color: 'text.primary', lineHeight: 1.4, fontWeight: 500 }}
              >
                <Box component="span" sx={{ fontWeight: 800, color: '#239B48', display: 'block' }}>
                  Servicios al Ciudadano
                </Box>
                Gestiona aquí tus trámites:
              </Typography>
            </Box>

            {/* <Link to="/PanoramaUrbano/Validar/Documento"> */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                gap: "8px",
                height: "auto",
              }}
            >
              <div data-tour="accesos-rapidos" style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-evenly",
                alignItems: "center",
                gap: "8px",
                height: "auto",
              }}>


                <Link to="/PanoramaUrbano/Validar/Documento">
                  <CustomButtons
                    name={"Validar \nDocumento"}
                    color="primary"
                    icon={<FactCheckIcon />}
                  >
                  </CustomButtons>
                </Link>

                <CustomButtons
                  name={"Radicar \nPQRSD"}
                  color="error"
                  icon={<QuestionAnswerIcon />}
                  action={() =>
                    window.open(
                      "https://www.barranquilla.gov.co/atencion-al-ciudadano/pqrsd"
                    )
                  }
                ></CustomButtons>
                <Dialog
                  open={openInstructivo}
                  onClose={handleClose}
                  aria-labelledby="alert-dialog-title"
                  aria-describedby="alert-dialog-description"
                  height="800px"
                  width="700px"
                >
                  <DialogTitle id="alert-dialog-title">
                    {"Como hacer consultas en Panorama Urbano"}
                  </DialogTitle>
                  <DialogContent>
                    <video
                      //src="src/assets/VideoPanoramaUrbano.mp4"
                      src={`${window.location.href.split("#")[0]
                        }/VideoPanoramaUrbano.mp4`}
                      controls
                      height="300px"
                      width="550px"
                    ></video>
                  </DialogContent>
                  <DialogActions>
                    <Button variant="contained" onClick={handleClose}>
                      {" "}
                      {<CloseIcon fontSize="small" />}
                      Cerrar
                    </Button>
                  </DialogActions>
                </Dialog>
                <CustomButtons
                  name={"Ver \nInstructivo"}
                  color="secondary"
                  icon={<LibraryBooksIcon />}
                  action={() => {
                    handleClickOpen();
                    /* const  href = window.location.href;
                  fetch(`${href.split("#")[0]}/ManualPanoramaV4.pdf`).then(
                    (response) => {
                      response.blob().then((blob) => {
                        // Creating new object of PDF file
                        const fileURL = window.URL.createObjectURL(blob);
                        // Setting various property values
                        let alink = document.createElement("a");
                        alink.href = fileURL;
                        alink.download = `ManualPanoramaV4.pdf`;
                        alink.click();
                      });
                    }
                  ); */
                    //window.open("./src/assets/ManualPanoramaV4.pdf");
                  }}
                ></CustomButtons>
              </div>
              <div data-tour="sesion">

                <CustomButtons

                  name={
                    user
                      ? /*  `${user.usuario}\n(Salir)` */ `Cerrar \nSesión`
                      : "Iniciar \nSesión"
                  }
                  textColor="black"
                  hexaColor="#999602ff"
                  icon={<PersonIcon />}
                  action={() => {
                    setOpenLogin(true);
                  }}
                ></CustomButtons>
              </div>
              {/*   <IconButton aria-label="delete" color="primary" size="medium">
              <DeleteIcon />
            </IconButton> */}
            </div>
            {/*  <menu>
            <Link
              to="#"
              onClick={() =>
                window.open("/#/PanoramaUrbano/Validar/Documento", "_blank")
              }
            >
              <Button
                color="primary"
                target="_blank"
                //   href="/PanoramaUrbano/Validar/Documento"
                variant="contained"
                aria-label="logout"
                size="small"
                sx={{ width: "100%", marginBottom: ".5em" }}
              >
                Validar Documento
              </Button>
            </Link>
            <Button
              color="error"
              target="_blank"
              href="https://www.barranquilla.gov.co/atencion-al-ciudadano/pqrsd"
              variant="contained"
              aria-label="logout"
              size="small"
              sx={{ width: "100%" }}
            >
              Radicar PQRSD
            </Button>
          </menu> */}
          </div>
        </div>

        <span data-focus-scope-end="true" hidden=""></span>
      </div>

      {/*  <div
      style={{ position: "absolute", right: ".3rem", bottom: ".5em" }}
    ></div> */}
    </>
  );
};

export const Sidebar = (props) => {
  // const lgUp = useMediaQuery((theme) => theme.breakpoints.up("lg"));

  const theme = useTheme();

  const { name } = useContext(NameContext);
  const [openLogin, setOpenLogin] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const user = useAuthStore((state) => state.user);
  const login = useAuthStore((state) => state.login); // Usamos el estado global

  const handleLogin = async (username, password) => {
    //console.log("Login attempt:", { username, password });

    try {
      setLoading(true);
      const response = await axios.post(
        `${import.meta.env.VITE_REACT_APP_API_URL_ALT}/user/login`,
        {
          usuario: username,
          password: password,
        }
      );

      await getArcGISToken();

      await login({ ...response.data.user, token: response.data.accessToken, refreshToken: response.data.refreshToken });
      await registrarActividadUsuario({
        accion: "LOGIN",
        usuario: `${response.data.user.nombre} (${response.data.user.usuario})`,
        token: response.data.accessToken,
      });
      setLoading(false);
      // If successful:
      setError("");
      setOpenLogin(false);
    } catch (error) {
      setLoading(false);
      setError(error.response.data.message);
    }
  };

  const sidebarWidth = "380px"; //jbuelvas

  return (
    <>
      <Fab
        color="primary"
        aria-label="add"
        sx={{
          //borderRadius: "0 25px 25px 0",
          left: "1em",

          position: "absolute",
          top: user ? "15px" : "25px",
          height: user ? "41.5px" : "3.5em",
          width: user ? "41.5px" : "3.5em",

          display: props.isMobileSidebarOpen ? "none" : "block",
        }}
        onClick={() => props.changeMenuState()}
      >
        {/* <MenuIcon /> */}
        <MenuOpenIcon sx={{ color: "#fff", transform: "scaleX(-1)" }} />
      </Fab>

      <Drawer
        anchor="left"
        variant="persistent"
        open={props.isMobileSidebarOpen}
        style={{
          overflow: "auto",
        }}
        sx={{
          overflow: "auto",
        }}
        // onClose={props.onSidebarClose}
        // variant="temporary"
        PaperProps={{
          sx: {
            //maxWidth: `calc(${sidebarWidth})`,
            //boxShadow: (theme) => theme.shadows[8],
            width: sidebarWidth,
            maxHeight: "90vh",
            height: "fit-content",
            marginLeft: "0.4em",
            marginTop: ".5em",
            borderRadius: ".5em",
            boxShadow: "0 4px 16px rgba(0, 0, 0, 0.3)",
          },
        }}
      >
        {/* ------------------------------------------- */}
        {/* Logo */}
        {/* ------------------------------------------- */}
        <div>
          <Box
            sx={{
              display: "flex",
              marginTop: ".5em",
              padding: ".5em .5em 0em",
              justifyContent: "flex-start",

              flexDirection: "row",
              //border: "2px solid black",
              width: "100%",
              height: "fit-content",
            }}
          >
            <Logo />

            <FabButton
              aria-label="Cerrar"
              color="primary"
              sx={{
                width: "2.5em",
                //border: "2px solid black",
                height: ".5em",
                position: "absolute",
                top: "1em",
                right: "0.65em",
              }}
              onClick={() => props.changeMenuState()}
            >
              <MenuOpenIcon sx={{ color: "#fff" /*  width: ".7em" */ }} />
            </FabButton>
          </Box>
          {/* ------------------------------------------- */}
          {/* Sidebar For Mobile */}
          {/* ------------------------------------------- */}

          {/*  <SidebarItems visiblePanelResultados={props.visiblePanelResultados} /> */}

          {/* <Link href="" color="inherit">Conoce Barranquilla {">>"}</Link> */}

          <SidebarItems
            setLoadingIcon={props.setLoadingIcon}
            setLoadingText={props.setLoadingText}
            setMobileSidebarOpen={props.onSidebarClose}
          />

          <FloatingCard setOpenLogin={setOpenLogin} />
          {/*  <Validar /> */}
        </div>
      </Drawer>

      <LoginModal
        open={openLogin}
        onClose={() => setOpenLogin(false)}
        onLogin={handleLogin}
        error={error}
        loading={loading}
      />
    </>
  );
};
