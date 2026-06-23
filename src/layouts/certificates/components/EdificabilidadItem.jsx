import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  tableCellClasses,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { ErrorTecnico } from "./ErrorTecnico";

export const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.grey[100],
    color: theme.palette.common.black,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

export const StyledTableCellColspan = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.grey[400],
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

export const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

export const EdificabilidadItem = (props) => {
  const {
    datos,
    listaEdificabilidadBasica,
    listaEdificabilidadMaxima,
    listaEdificabilidades,
    handleOpenAlertError,
    handleSetFormulario,
  } = props;



  let data = {
    EDI_BAS_ALTURA: "--",
    EDI_BAS_DENSIDAD: "--",
    EDI_BAS_RANGO: "--",
    EDI_MAX_ALTURA: "--",
    EDI_MAX_DENSIDAD: "--",
    EDI_MAX_RANGO: "--",
  };

  const tipo = datos.data._tipoUso;
  const edificabilidadPEMP = datos.edificabilidadPEMP;

  let listaElementos = {};

  // listaEdificabilidadBasica.forEach(function (item) {

  //   data.EDI_BAS_ALTURA = item.EDI_BAS_ALTURA;
  //   data.EDI_BAS_DENSIDAD = item.EDI_BAS_DENSIDAD;
  //   data.EDI_BAS_RANGO = item.EDI_BAS_RANGO;

  //   listaElementos.push(data);
  // });

  // listaEdificabilidadMaxima.forEach(function (item) {
  //   data.EDI_MAX_ALTURA = item.EDI_MAX_ALTURA;
  //   data.EDI_MAX_DENSIDAD = item.EDI_MAX_DENSIDAD;
  //   data.EDI_MAX_RANGO = item.EDI_MAX_RANGO;

  //   listaElementos.push(data);
  // });

  const niveles = Object.keys(listaEdificabilidades);

  niveles.forEach((nivel) => {
    listaEdificabilidades[nivel].forEach((item) => {
      let data = {
        EDI_BAS_ALTURA: item.EDI_BAS_ALTURA,
        EDI_BAS_DENSIDAD: item.EDI_BAS_DENSIDAD,
        EDI_BAS_RANGO: item.EDI_BAS_RANGO,
        EDI_MAX_ALTURA: item.EDI_MAX_ALTURA,
        EDI_MAX_DENSIDAD: item.EDI_MAX_DENSIDAD,
        EDI_MAX_RANGO: item.EDI_MAX_RANGO,
      };

      if (!listaElementos[nivel]) {
        listaElementos[nivel] = [];
      }
      listaElementos[nivel] = [...listaElementos[nivel], data];
    });
  

    let listaElem = {};
    if (listaElementos[nivel].length == 4) {
      listaElem[nivel] = listaElementos[nivel].sort((a, b) =>
        a.EDI_BAS_DENSIDAD > b.EDI_BAS_DENSIDAD
          ? 1
          : -1 && a.EDI_BAS_RANGO > b.EDI_BAS_RANGO
          ? 1
          : -1
      );
    } else {
      listaElem[nivel] = listaElementos[nivel].sort((a, b) =>
        a.EDI_BAS_DENSIDAD > b.EDI_BAS_DENSIDAD ? 1 : -1
      );
    }

    listaElementos[nivel] = listaElem[nivel];
  });

  return (
    <Box>
      <br />
      <strong style={{ fontSize: "14px", padding: "10px" }}>
        La Edificabilidad del predio consultado es:
      </strong>
      {tipo != "PEMP" ? (
        <TableContainer component={Paper}>
          {niveles.map((nivel) => {
            return (
              <>
                <br />
                <p style={{ fontSize: "14px", padding: "10px" }}>{nivel}</p>

                <Table sx={{ minWidth: 700, padding: '5em' }} aria-label="customized table">
                  <TableHead>
                    <TableRow>
                      <StyledTableCellColspan align="center" colSpan={3}>
                        Edificabilidad Básica
                      </StyledTableCellColspan>
                      <StyledTableCellColspan align="center" colSpan={3}>
                        Edificabilidad Máxima
                      </StyledTableCellColspan>
                    </TableRow>
                    <TableRow>
                      <StyledTableCell align="center">Rango</StyledTableCell>
                      <StyledTableCell align="center">
                        Densidad Máxima
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        Altura Máxima
                      </StyledTableCell>
                      <StyledTableCell align="center">Rango</StyledTableCell>
                      <StyledTableCell align="center">
                        Densidad Máxima
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        Altura Máxima
                      </StyledTableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {listaElementos[nivel].map((row, i) => (
                      <StyledTableRow key={row + i}>
                        <StyledTableCell align="center">
                          {row.EDI_BAS_RANGO}
                        </StyledTableCell>
                        <StyledTableCell align="center">
                          {row.EDI_BAS_DENSIDAD}
                        </StyledTableCell>
                        <StyledTableCell align="center">
                          {row.EDI_BAS_ALTURA}
                        </StyledTableCell>
                        <StyledTableCell align="center">
                          {row.EDI_MAX_RANGO}
                        </StyledTableCell>
                        <StyledTableCell align="center">
                          {row.EDI_MAX_DENSIDAD}
                        </StyledTableCell>
                        <StyledTableCell align="center">
                          {row.EDI_MAX_ALTURA}
                        </StyledTableCell>
                      </StyledTableRow>
                    ))}
                  </TableBody>
                </Table>
              </>
            );
          })}
        </TableContainer>
      ) : (
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 700 }} aria-label="customized table">
            <TableHead>
              <TableRow>
                <StyledTableCellColspan colSpan={1} align="center">
                  Sector Normativo
                </StyledTableCellColspan>
                <StyledTableCellColspan colSpan={1} align="center">
                  Altura Maxima
                </StyledTableCellColspan>
                <StyledTableCellColspan colSpan={3} align="center">
                  Condición de Altura
                </StyledTableCellColspan>
              </TableRow>
              <TableRow>
                <StyledTableCell colSpan={1} align="center">
                  {datos.data._tipoTratamiento}
                </StyledTableCell>

                <StyledTableCell colSpan={1} align="center">
                  {edificabilidadPEMP.p_altura_maxima}
                </StyledTableCell>

                <StyledTableCell colSpan={3} align="center">
                  {edificabilidadPEMP.p_texto_condicion_altura}
                </StyledTableCell>
              </TableRow>
            </TableHead>
          </Table>
        </TableContainer>
      )}

      <ErrorTecnico
        handleOpenAlertError={handleOpenAlertError}
        handleSetFormulario={handleSetFormulario}
        formulario="EDIFICABILIDAD"
      />
    </Box>
  );
};
