import {
  Avatar,
  Box,
  Grid,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import VillaIcon from "@mui/icons-material/Villa";
import ArticleIcon from "@mui/icons-material/Article";
import { ErrorTecnico } from "./ErrorTecnico";
import { constans } from "../../../global";

import * as React from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

const StyledTableCell = styled(TableCell)(({ theme }) => {
  return {
    [`&.${tableCellClasses.head}`]: {
      backgroundColor:
        theme.palette.primary.light /*  theme.palette.common.black */,
      color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
    },
  };
});

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

export const InstrumentosItem = (props) => {
  const { datos, handleOpenAlertError, handleSetFormulario } = props;

  let { ipt, pp } = datos;

  if (ipt.length > 0) {
    ipt = ipt[0];
  }
  if (pp.length > 0) {
    pp = pp[0];
  }

  

  return (
    <Box>
      <strong style={{ fontSize: "14px", padding: "5px" }}>
        Los Instrumentos de Planificación del predio consultado son:
      </strong>

      {/*  <Grid container spacing={1}>
        <Grid container>
          <Grid item xs={6} p={2}>
            <List sx={{ width: "100%", maxWidth: 380 }}>
              <ListItem>
                <ListItemAvatar>
                  <Avatar>
                    <VillaIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <>
                      <strong style={{ fontSize: "14px" }}>
                        Instrumento de Planificación
                      </strong>
                    </>
                  }
                  secondary={
                    <>
                      <strong style={{ fontSize: "15px", color: "green" }}>
                        {datos.length > 0
                          ? datos[0].attributes[
                              `${constans.Instrumentos_instrumentoPlan}`
                            ]
                          : "Información no encontrada"}
                      </strong>
                    </>
                  }
                />
              </ListItem>

              <ListItem>
                <ListItemAvatar>
                  <Avatar>
                    <VillaIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <>
                      <strong style={{ fontSize: "14px" }}>
                        Nombre de Instrumento de Planificación
                      </strong>
                    </>
                  }
                  secondary={
                    <>
                      <strong style={{ fontSize: "15px", color: "green" }}>
                        {datos.length > 0
                          ? datos[0].attributes[
                              `${constans.Instrumentos_nombreInstrumento}`
                            ]
                          : "Información no encontrada"}
                      </strong>
                    </>
                  }
                />
              </ListItem>
            </List>
          </Grid>

          <Grid item xs={6} p={2}>
            <List sx={{ width: "100%", maxWidth: 380 }}>
              <ListItem>
                <ListItemAvatar>
                  <Avatar>
                    <ArticleIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <>
                      <strong style={{ fontSize: "14px" }}>
                        Acto Administrativo que lo Adopta
                      </strong>
                    </>
                  }
                  secondary={
                    <>
                      <strong style={{ fontSize: "15px", color: "green" }}>
                        {datos.length > 0
                          ? datos[0].attributes[
                              `${constans.Instrumentos_actoAdministrativo}`
                            ]
                          : "Información no encontrada"}
                      </strong>
                    </>
                  }
                />
              </ListItem>

              <ListItem>
                <ListItemAvatar>
                  <Avatar>
                    <ArticleIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <>
                      <strong style={{ fontSize: "14px" }}>
                        Acto Administrativo que lo Modifica
                      </strong>
                    </>
                  }
                  secondary={
                    <>
                      <strong style={{ fontSize: "15px", color: "green" }}>
                        {datos.length > 0
                          ? datos[0].attributes[
                              `${constans.Instrumentos_decre_modf}`
                            ]
                          : "Información no encontrada"}
                      </strong>
                    </>
                  }
                />
              </ListItem>
            </List>
          </Grid>
        </Grid>
      </Grid> */}

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell>Nombre ITP</StyledTableCell>
              <StyledTableCell align="left">Tipo</StyledTableCell>
              <StyledTableCell align="right">
                Acto que lo adopta
              </StyledTableCell>
              <StyledTableCell align="right">
                Acto que lo modifica
              </StyledTableCell>
              {/* <StyledTableCell align="right">Protein&nbsp;(g)</StyledTableCell> */}
            </TableRow>
          </TableHead>
          <TableBody>
            <StyledTableRow>
              <StyledTableCell component="th" scope="row">
                {ipt.attributes.nombre}
              </StyledTableCell>
              <StyledTableCell align="left">
                {ipt.attributes.tipo}
              </StyledTableCell>
              <StyledTableCell align="right">
                {ipt.attributes.decre_adop}
              </StyledTableCell>
              <StyledTableCell align="right">
                {ipt.attributes.decre_modf.trim() || "-"}
              </StyledTableCell>
            </StyledTableRow>
            {datos.pp.length > 0 && (
              <StyledTableRow>
                <StyledTableCell component="th" scope="row">
                  {pp.attributes.NAME_PLAN}
                </StyledTableCell>
                <StyledTableCell align="left">
                  {pp.attributes.USO_PRINCI}
                </StyledTableCell>
                <StyledTableCell align="right">
                  {pp.attributes.Acto_Admin.trim()
                    .split("D")
                    .splice(1)
                    .map((l) => (
                      <p style={{ color: "#000" }} key={l}>{`D${l}`}</p>
                    ))}
                </StyledTableCell>
                <StyledTableCell align="right">
                  {pp.attributes.DECRE_MODF.replace("_", " ")}
                </StyledTableCell>
              </StyledTableRow>
            )}
            {/*  {rows.map((row) => (
            <StyledTableRow key={row.name}>
              <StyledTableCell component="th" scope="row">
                {row.name}
              </StyledTableCell>
              <StyledTableCell align="right">{row.calories}</StyledTableCell>
              <StyledTableCell align="right">{row.fat}</StyledTableCell>
              <StyledTableCell align="right">{row.carbs}</StyledTableCell>
              <StyledTableCell align="right">{row.protein}</StyledTableCell>
            </StyledTableRow>
          ))} */}
          </TableBody>
        </Table>
      </TableContainer>

      <ErrorTecnico
        handleOpenAlertError={handleOpenAlertError}
        handleSetFormulario={handleSetFormulario}
        formulario="INSTRUMENTOS DE PLANIFICACION"
      />
    </Box>
  );
};
