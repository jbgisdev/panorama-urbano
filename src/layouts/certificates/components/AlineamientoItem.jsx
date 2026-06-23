import {
  Avatar,
  Box,
  Grid,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import EditRoadIcon from "@mui/icons-material/EditRoad";

import StreetviewIcon from "@mui/icons-material/Streetview";

import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

import { ErrorTecnico } from "./ErrorTecnico";
import { constans } from "../../../global";
import { useEffect, useState } from "react";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#05914f",
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

export const AlineamientoItem = (props) => {
  const {
    datos,
    handleOpenAlertError,
    handleSetFormulario,
    setAlineamientoData,
  } = props;
  let valor = "";
  const [tableData, setTableData] = useState([]);
  // console.log(props);

  function createRow() {
    const row1 = [
      datos[0].attributes["Via1_LMz"],
      datos[0].attributes["Perf1"],
      datos[0].attributes["Jerarquia"],
      datos[0].attributes["LbLc_1"],
    ];

    const row2 = [
      datos[0].attributes["Via2_LMz"],
      datos[0].attributes["Perf2"],
      datos[0].attributes["Jerarquia"],
      datos[0].attributes["LbLc_2"],
    ];

    const row3 = [
      datos[0].attributes["Via3_LMz"],
      datos[0].attributes["Perf3"],
      datos[0].attributes["Jerarquia"],
      datos[0].attributes["LbLc_3"],
    ];

    const row4 = [
      datos[0].attributes["Via4_LMz"],
      datos[0].attributes["Perf4"],
      datos[0].attributes["Jerarquia"],
      datos[0].attributes["LbLc_4"],
    ];

    const rows = [row1, row2, row3, row4];
    const data = [];

    rows.forEach((row) => {
      const status = row.some((value) => {
        return value == "" || value == " ";
      });

      if (!status) {
        data.push(row);
      }
    });

    setAlineamientoData(data);
    setTableData(data);
  }

  useEffect(() => {
    createRow();
  }, []);

  return (
    <Box>
      <Grid container spacing={0} padding={1}>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 500 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <StyledTableCell>Nom. Via</StyledTableCell>
                <StyledTableCell align="right">Nom. Perfil</StyledTableCell>
                <StyledTableCell align="right">Jerarquía</StyledTableCell>
                <StyledTableCell align="right">LB LC</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tableData.map((row) => (
                <StyledTableRow
                  key={row.name}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <StyledTableCell component="th" scope="row">
                    {row[0]}
                  </StyledTableCell>
                  <StyledTableCell align="right">{row[1]}</StyledTableCell>
                  <StyledTableCell align="right">{row[2]}</StyledTableCell>
                  <StyledTableCell align="right">{row[3]}</StyledTableCell>
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/*   <Grid container>
          <Grid item xs={6} p={2}>
            <List sx={{ width: "100%", maxWidth: 380 }}>
               <ListItem>
                <ListItemAvatar>
                  <Avatar>
                    <EditRoadIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <>
                      <strong style={{ fontSize: "14px" }}>Nom. Vía</strong>
                    </>
                  }
                  secondary={
                    <>
                      <strong style={{ fontSize: "15px", color: "green" }}>
                        {datos.length > 0
                          ? datos[0].attributes[
                              `${constans.Alineamiento_nomVia}`
                            ]
                          : "--"}
                      </strong>
                    </>
                  }
                />
              </ListItem> 

              <ListItem>
                <ListItemAvatar>
                  <Avatar>
                    <EditRoadIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <>
                      <strong style={{ fontSize: "14px" }}>Nom. Perfil</strong>
                    </>
                  }
                  secondary={
                    <>
                      <strong style={{ fontSize: "15px", color: "green" }}>
                        {datos.length > 0
                          ? datos[0].attributes[
                              `${constans.Alineamiento_nomPerfil}`
                            ]
                          : "--"}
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
                    <StreetviewIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <>
                      <strong style={{ fontSize: "14px" }}>Jerarquía</strong>
                    </>
                  }
                  secondary={
                    <>
                      <strong style={{ fontSize: "15px", color: "green" }}>
                        {datos.length > 0 ? "Local" : "--"}
                      </strong>
                    </>
                  }
                />
              </ListItem>

              <ListItem>
                <ListItemAvatar>
                  <Avatar>
                    <StreetviewIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <>
                      <strong style={{ fontSize: "14px" }}>LB LC</strong>
                    </>
                  }
                  secondary={
                    <>
                      <strong style={{ fontSize: "15px", color: "green" }}>
                        {datos.length > 0
                          ? datos[0].attributes[`${constans.Alineamiento_lbLc}`]
                          : "--"}
                      </strong>
                    </>
                  }
                />
              </ListItem>
            </List>
          </Grid>
        </Grid> */}
      </Grid>

      <ErrorTecnico
        handleOpenAlertError={handleOpenAlertError}
        handleSetFormulario={handleSetFormulario}
        formulario="ALINEAMIENTO"
      />
    </Box>
  );
};
