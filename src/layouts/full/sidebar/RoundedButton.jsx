//import { Button } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import PropTypes from "prop-types";

const RoundedButton = ({
  name,
  icon,
  color,
  hexaColor = "",
  textColor = "white",
  action,
}) => {
  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <IconButton
          variant="contained"
          sx={{
              bgcolor: color,
            transition: "background-color .5s",
            "&:hover": {
                bgcolor: "#999",
            },

            height: "1.7em",
            width: "1.7em",
            color: "white",
            //height: "4.8em",
          }}
          onClick={action}
        >
          {icon}
        </IconButton>
        <p style={{ fontSize: ".7em", padding: ".3em" }}>{name}</p>
      </div>
    </>
  );
};

RoundedButton.propTypes = {
  name: PropTypes.string.isRequired,
  icon: PropTypes.element.isRequired,
  color: PropTypes.string,
  hexaColor: PropTypes.string,
  textColor: PropTypes.string,
  action: PropTypes.func.isRequired,
};

export default RoundedButton;
