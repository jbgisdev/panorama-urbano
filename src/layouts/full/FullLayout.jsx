import React, { useState, useEffect, createContext } from "react";
import { styled } from "@mui/material/styles";
import {
  Avatar,
  Box,
  Button,
  Backdrop,
  Dialog,
  IconButton,
  Typography,
} from "@mui/material";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import CloseIcon from "@mui/icons-material/Close";

import FactCheckIcon from "@mui/icons-material/FactCheck";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";

import logoPanorama from "../../assets/images/logos/logo-panorama-3.png";
import { MapaComponente } from "../map/index";
import { Paper } from "@mui/material";
import { Outlet } from "react-router-dom";
import { constans, getConstants, NameContextProvider } from "../../global";
import { Link } from "react-router-dom";
import ReactLoading from "react-loading";

import { Sidebar } from "./sidebar/Sidebar";
import PageContainer from "../../components/container/PageContainer";

const MainWrapper = styled("div")(() => ({
  // display: 'flex',
  // minHeight: '100vh',
  width: "100%",
}));

const PageWrapper = styled("div")(() => ({
  // display: 'block',
  // flexGrow: 1,
  // paddingBottom: '10px', //jbuelvas
  // flexDirection: 'column',
  // zIndex: 1,
  backgroundColor: "transparent",
  //marginTop: "-90px",
}));

const Mapa = (visible, sidebar, setLoading, setLoadingText) => {
  return (
    <MapaComponente
      setLoading={setLoading}
      setLoadingText={setLoadingText}
      visiblePanelResultados={visible}
      sidebar={sidebar}
    />
  );
};

export const FullLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setMobileSidebarOpen] = useState(true);
  const [isLoading, setLoading] = useState(false);
  const [lodingText, setLodingText] = useState("Cargando...");
  // const lgUp = useMediaQuery((theme) => theme.breakpoints.up("lg"));
  const changeMenuState = () => {
    setMobileSidebarOpen((prev) => !prev);
  };

  const [renderComponentB, setRenderComponentB] = useState(false);

  const [visiblePanelResultados, setVisiblePanelResultados] = useState(true);
  

  useEffect(() => {
    setRenderComponentB(true);
    setLoading(true);
    setLodingText("Cargando informacion geografica...");
    getConstants()
      .then(() => {})
      .catch((error) => {
        console.warn("Ocurrió un error", error, Object.keys(constans).length);

        setLoading(false);
      });
  }, []);

 
 

  /*Panorama Urbano - Alcaldía de Barranquilla  */

  return (
    <>
      <PageContainer
        title="Panorama Urbano - Alcaldía de Barranquilla"
        description="Panorama Urbano - Alcaldía de Barranquilla"
      >
        <MainWrapper className="mainwrapper">
          <Backdrop
            //className={classes.backdrop}
            sx={{
              backgroundColor: "#000000AA",
              zIndex: 10000,
            }}
            open={isLoading}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <ReactLoading
                type="bubbles"
                color="#239B48"
                width={"6em"}
                height={"6em"}
              />
              <div
                style={{
                  backgroundColor: "#222222BB",
                  padding: ".5em",
                  borderRadius: "10px",
                }}
              >
                <Typography fontSize={16} color="primary" fontWeight="bold">
                  {lodingText}
                </Typography>
              </div>
            </div>
          </Backdrop>
          <NameContextProvider>
            {/* ------------------------------------------- */}
            {/* Sidebar */}
            {/* ------------------------------------------- */}
            <Sidebar
              isSidebarOpen={isSidebarOpen}
              isMobileSidebarOpen={isMobileSidebarOpen}
              onSidebarClose={setMobileSidebarOpen}
              changeMenuState={changeMenuState}
              setLoadingIcon={setLoading}
              setLoadingText={setLodingText}
              // mapa={<Mapa visible={visiblePanelResultados} />}
              visiblePanelResultados={visiblePanelResultados}
            ></Sidebar>
            {/* ------------------------------------------- */}
            {/* Main Wrapper */}
            {/* ------------------------------------------- */}
            <PageWrapper className="page-wrapper">
              {/* ------------------------------------------- */}
              {/* Header */}
              {/* ------------------------------------------- */}
              {/* <Header toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} toggleMobileSidebar={() => setMobileSidebarOpen(true)} /> */}
              {/* ------------------------------------------- */}
              {/* PageContent */}
              {/* ------------------------------------------- */}
              {/* <Container sx={{
            padding: "20px", maxWidth: "xl" //maxWidth: '1200px',
          }}
          > */}
              {/* ------------------------------------------- */}
              {/* Page Route */}
              {/* ------------------------------------------- */}
              <Box
                sx={{
                  /*  minHeight: "calc(100vh - 170px)", */
                  paddingLeft: "0px",
                  paddingRight: "0px",
                }}
              >
                <Mapa
                  sidebar={{}}
                  setLoading={setLoading}
                  setLoadingText={setLodingText}
                  visible={visiblePanelResultados}
                />
              </Box>

              {/* ------------------------------------------- */}
              {/* End Page */}
              {/* ------------------------------------------- */}
              {/* </Container> */}
            </PageWrapper>
          </NameContextProvider>
        </MainWrapper>
      </PageContainer>
    </>
  );
};
