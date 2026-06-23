import { Grid, Box, Card, Typography, Stack } from "@mui/material";

import { Link } from "react-router-dom";

import PageContainer from "../../../src/components/container/PageContainer";
import Logo from "../../../src/layouts/full/shared/logo/Logo";
import bg from "../../assets/images/backgrounds/galeria-barranquilla-10.jpeg";
import not_found from "../../assets/images/backgrounds/404-error-idea.gif";

export const NotFound = () => {
  return (
    <>
      <PageContainer
        title="Pagina no encontrada"
        description="Pagina no encontrada"
      >
        <Box
          sx={{
            position: "relative",
            //    background: "radial-gradient(#d2f1df, #d3d7fa, #bad8f4)",
          }}
        >
          <img
            src={bg}
            style={{
              top: 0,
              width: "100%",
              position: "absolute",
              objectFit: "cover",
              filter: "drop-shadow(-100px -10px green) blur(.3em)",
              height: "100%",
            }}
          />
          <Grid
            container
            spacing={0}
            justifyContent="center"
            sx={{ height: "100vh" }}
          >
            <Grid
              item
              xs={12}
              sm={12}
              lg={4}
              xl={3}
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <Card
                elevation={9}
                sx={{ p: 4, zIndex: 1, width: "100%", maxWidth: "500px" }}
              >
                <Box display="flex" alignItems="center" justifyContent="center">
                  <Logo />
                </Box>
                <Grid
                  container
                  spacing={2}
                  justifyContent="center"
                  alignContent="center"
                  direction="column"
                >
                  <div>
                    <Typography
                      color="WindowText"
                      variant="h4"
                      fontWeight="500"
                      align="center"
                    >
                      No se ha podido encontrar algo.
                    </Typography>
                    <Typography
                      color="textSecondary"
                      variant="h6"
                      fontWeight="400"
                      align="center"
                    >
                      Estamos trabajando para brindarte el mejor servicio.
                    </Typography>
                                  </div>
                                  
                                  <div style={{ height: "15em", display: 'flex', justifyContent: 'center' }}>
                    <img src={not_found} alt="" style={{ height: "100%" }} />
                  </div>

                  <Stack
                    direction="row"
                    justifyContent="center"
                    spacing={1}
                    mt={3}
                  >
                    <Typography
                      color="textSecondary"
                      variant="h6"
                      fontWeight="400"
                    >
                      Ir a
                    </Typography>
                    <Typography
                      component={Link}
                      to="/PanoramaUrbano"
                      fontWeight="500"
                      sx={{
                        textDecoration: "none",
                        color: "primary.main",
                      }}
                    >
                      Panorama Urbano
                    </Typography>
                  </Stack>
                </Grid>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </PageContainer>
    </>
  );
};
