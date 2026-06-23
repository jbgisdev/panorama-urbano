import {
  Avatar,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Switch,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { Fragment } from "react";

export const CertificadoListItem = ({
  primaryText,
  secondaryText,
  checked,
  onChange,
  img,
}) => {
  const isSmallScreen = useMediaQuery("(max-width:900px)");

  return (
    <>
      {/* !isSmallScreen ? */ (
        <ListItem>
          <ListItemAvatar>
            <Avatar alt="Usos de Suelo" src={img} />
          </ListItemAvatar>
          <ListItemText
            primary={
              <Fragment>
                <Typography
                  sx={{ display: "inline" }}
                  component="span"
                  variant="body2"
                  color="text.primary"
                >
                  {primaryText}
                </Typography>
              </Fragment>
            }
            secondary={
              <>
                <strong style={{ fontSize: "13px" }}>{secondaryText}</strong>
              </>
            }
          />
          <Switch
            checked={checked}
            onChange={onChange}
            edge="end"
            inputProps={{
              "aria-labelledby": "switch-list-label-wifi",
            }}
          />
        </ListItem>
      )  /* (
        <div style={{padding: '.5em 0em'}}> 
          <section style={{padding: '0em .5em'}}>
            <div>
              <Fragment>
                <Typography
                  sx={{ display: "inline" }}
                  component="span"
                  variant="body2"
                  color="text.primary"
                >
                  {primaryText}
                </Typography>
              </Fragment>
            </div>
            <div>
              <strong style={{ fontSize: "13px" }}>{secondaryText}</strong>
            </div>
          </section>

          <section style={{ display: "flex", padding: '0 .5em' }}>
            <ListItemAvatar>
              <Avatar alt="Usos de Suelo" src={img} />
            </ListItemAvatar>
            <Switch
              checked={checked}
              onChange={onChange}
              edge="end"
              inputProps={{
                "aria-labelledby": "switch-list-label-wifi",
              }}
            />
          </section>
        </div>
      ) */}
    </>
  );
};
