import { Link } from "react-router-dom";
//import { ReactComponent as LogoDark } from "../../../../assets/images/logos/dark-logo.svg";
import LogoHeader from "../../../../assets/images/logos/logo_alcaldia_panorama.png";
import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";

const LinkStyled = styled(Link)(() => ({
  height: "60px",
  width: "300px",
  overflow: "hidden",
  display: "block",
}));

const Logo = () => {
  return (
    <LinkStyled to="/PanoramaUrbano">
      {/* <LogoDark height={70} /> */}
      {/* <Grid item sm={4} md={4} lg={3}>
        <img src={LogoPanorama} alt="img" width="100%" />
      </Grid> */}
      <Box
        sx={{
          height: "60px",
          width: "100%",
          overflow: "hidden",
          display: "block",
        }}
      >
        <img src={LogoHeader} alt="img" width="100%" loading="lazy" />
      </Box>

    </LinkStyled>
  );
};

export default Logo;
