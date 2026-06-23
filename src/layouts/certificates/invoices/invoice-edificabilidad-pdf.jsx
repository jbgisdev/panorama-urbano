import PropTypes from "prop-types";
import { format } from "date-fns";
import moment from "moment";
import numeral from "numeral";
import {
  Document,
  Page,
  View,
  Text,
  Image,
  StyleSheet,
} from "@react-pdf/renderer";
import EdificabilidadImg from "../../../../src/assets/images/logos/certificados/Edificabilidad.png";
import LogoHeaderImg from "../../../../src/assets/images/logos/certificados/logo-header-certificado.png";
import LogoFooterImg from "../../../../src/assets/images/logos/certificados/footer2024.png";
import { wrap } from "lodash";
import { formatearDireccion } from "../../../global/utils/formatDireccion";

const COL1_WIDTH = 40;
const COLN_WIDTH = (100 - COL1_WIDTH) / 2;
const BORDER_COLOR = "#000";
const BORDER_STYLE = "solid";
const HREF = window.location.href;

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#ffffff",
    padding: 20,
  },
  h4: {
    fontSize: 14,
    fontWeight: 600,
    lineHeight: 1.235,
  },
  h6: {
    fontSize: 12,
    fontWeight: 600,
    lineHeight: 1.6,
  },
  textBold9: {
    fontSize: 8,
    fontWeight: "bold",
  },
  container: {
    display: "flex",
    justifyContent: "space-evenly",
    flexDirection: "row",
  },
  body2: {
    fontSize: 10,
    paddingLeft: 40,
    paddingRight: 40,
    lineHeight: 1.43,
    textAlign: "justify",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  brand: {
    width: "100%",
    maxHeight: "100%",
    maxWidth: "100%",
    objectFit: "cover",
    Height: "auto",
  },
  items: {
    marginTop: 3,
  },
  map: {
    height: "166px",
    maxHeight: "166px",
    width: "60%",
  },
  notes: {
    marginTop: 5,
  },
  notes_p10: {
    marginTop: 10,
  },
  table: {
    display: "flex",
    height: "100px",
    width: "auto",
  },
  tableSecond: {
    position: "relative",
    left: -25,
    width: 605,
    marginTop: -10,
  },
  tableThird: {
    display: "flex",
    width: "290%",
  },

  tableHeader: {},

  tableRow: {
    borderWidth: 0,
    borderColor: "#000",
    borderStyle: "solid",
    flexDirection: "row",
    marginTop: -1,
  },
  tableRow2: {
    borderWidth: 0,
    borderColor: "#000",
    borderStyle: "solid",
    display: "flex",
    flexDirection: "row",
  },
  tableCell1: {
    padding: 6,
    width: "40%",
    borderWidth: 1,
  },
  tableCells: {
    padding: 6,
    width: "60%",
    borderWidth: 1,
  },
  tableCellN: {
    padding: 6,
    width: `60%`,
    marginLeft: -1,
    borderWidth: 1,
  },
  tableRow120: {
    borderWidth: 0,
    borderColor: "#000",
    borderStyle: "solid",
    flexDirection: "row",
    height: 80,
  },
  texto10p0: {
    paddingLeft: 0,
    paddingRight: 0,
    fontSize: 9,
    lineHeight: 1.2,
    textAlign: "justify",
  },
  texto10p25: {
    fontSize: 10,
    lineHeight: 1.2,
    textAlign: "justify",
  },
  texto8p25: {
    paddingLeft: 20,
    fontSize: 8,
    lineHeight: 1,
    textAlign: "justify",
  },
  texto6p25: {
    fontSize: 6,
    lineHeight: 1,
    textAlign: "justify",
    letterSpacing: -0.3,
  },
  footer: {
    left: "0%",
    marginTop: "35px",
    marginRight: "100px",
    position: "absolute",
    top: "96%",
    width: "110%",
    height: "90%",
  },
  tableBody: {
    display: "table",
    width: "auto",
    borderStyle: BORDER_STYLE,
    borderColor: BORDER_COLOR,
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  tableColHeader: {
    width: COLN_WIDTH + "%",
    borderStyle: BORDER_STYLE,
    borderColor: BORDER_COLOR,
    borderBottomColor: "#000",
    borderWidth: 1,
  },
  tableRowWithOutBorderTopRightColor: {
    borderTop: 0,
    borderRight: 0,
    height: 65,
  },
  tableRowWithOutBorderRight: {
    borderRight: 0,
    padding: "0px 10px",
  },
  headerEdificability: {
    width: COL1_WIDTH + "%",
    borderStyle: BORDER_STYLE,
    borderColor: BORDER_COLOR,
    borderWidth: 1,
  },
  celHeader: {
    borderRight: 0,
    whiteSpace: "wrap",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  tableCol: {
    width: COLN_WIDTH + "%",
    borderStyle: BORDER_STYLE,
    borderColor: BORDER_COLOR,
    borderRight: 1,
    borderBottom: 1,
  },
  tableCellHeader: {
    fontSize: 8,
    fontWeight: "bold",
    textAlign: "center",
    paddingTop: 5,
    paddingBottom: 5,
  },
  tableCell: {
    margin: 5,
    fontSize: 8,
  },
  tableCellHeaderCenter: {
    padding: 2,
    width: `auto`,
    borderWidth: 0,
    fontSize: 10,
    fontWeight: "bold",
    textAlign: "center",
  },
  divider: {
    borderBottom: 1,
  },
  list: {
    display: "flex",
    flexDirection: "row",
    marginBottom: 5,
  },
  tableWithOutX: {
    padding: 0,
    width: "40%",
    borderTop: 1,
  },
  tableRow1: {
    borderBottom: 1,
    flexDirection: "row",
    marginTop: -1,
    paddingLeft: 0,
    paddingRight: 0,
  },
  tableRowp25: {
    borderWidth: 0,
    borderColor: "#000",
    borderStyle: "solid",
    flexDirection: "row",
    marginTop: -1,
    paddingLeft: 25,
    paddingRight: 25,
  },
  tableCell60: {
    padding: 6,
    width: `70%`,
    borderBottom: 0,
    borderTop: 1,
    borderRight: 1,
    borderLeft: 1,
  },
  normas: {
    marginTop: -10,
    width: "100%",
    display: "flex",
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
  },
});

export const InvoiceEdificabilidadPDF = (props) => {
  const niveles = Object.keys(props._listaEdificabilidades);

  /* const listTratamiento = props._predio.data._nivelTratamiento.split(', ');
  const numberTableTratamiento = listTratamiento.length;

  if (props._listaEdificabilidadBasica.length == 4) {
    listaEdiBas = props._listaEdificabilidadBasica.sort((a, b) =>
      a.EDI_BAS_DENSIDAD > b.EDI_BAS_DENSIDAD
        ? 1
        : -1 && a.EDI_BAS_RANGO > b.EDI_BAS_RANGO
          ? 1
          : -1
    );
    listaEdiMax = props._listaEdificabilidadMaxima.sort((a, b) =>
      a.EDI_MAX_DENSIDAD > b.EDI_MAX_DENSIDAD
        ? 1
        : -1 && a.EDI_MAX_RANGO > b.EDI_MAX_RANGO
          ? 1
          : -1
    );
  } else {
    listaEdiBas = props._listaEdificabilidadBasica.sort((a, b) =>
      a.EDI_BAS_DENSIDAD > b.EDI_BAS_DENSIDAD ? 1 : -1
    );
    listaEdiMax = props._listaEdificabilidadMaxima.sort((a, b) =>
      a.EDI_MAX_DENSIDAD > b.EDI_MAX_DENSIDAD ? 1 : -1
    );
  }

  props._listaEdificabilidadBasica = listaEdiBas;
  props._listaEdificabilidadMaxima = listaEdiMax; */

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View fixed style={styles.items}>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow120}>
                <View style={styles.tableCell1}>
                  <Image source={LogoHeaderImg} style={styles.brand} />
                </View>

                <View style={styles.tableWithOutX}>
                  <View style={styles.tableCellHeaderCenter}>
                    <View style={styles.tableCellHeaderCenter}>
                      <Text style={styles.tableCellHeaderCenter}>
                        PANORAMA URBANO - SIG-POT
                      </Text>
                      <Text style={styles.tableCellHeaderCenter}>
                        DISTRITO DE BARRANQUILLA
                      </Text>
                    </View>
                  </View>
                  <div style={styles.divider}></div>
                  <View
                    style={[
                      styles.tableCellHeaderCenter,
                      { borderBottom: 1, height: "46px" },
                    ]}
                  >
                    <View style={styles.tableCellHeaderCenter}>
                      <Text
                        style={[
                          styles.tableCellHeaderCenter,
                          { paddingTop: 10 },
                        ]}
                      >
                        REPORTE EDIFICABILIDAD
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={styles.tableWithOutX}>
                  <View style={styles.table}>
                    <View style={styles.tableHeader}>
                      <View style={styles.tableRow1}>
                        <View style={styles.tableCell60}>
                          <Text style={styles.textBold9}>
                            Código de Verificación
                          </Text>
                        </View>
                        <View style={[styles.tableCellN, { borderBottom: 0 }]}>
                          <Text style={[styles.textBold9]}>
                            {props._consecutivo_edificabilidad}
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.tableHeader}>
                      <View style={styles.tableRow1}>
                        <View style={[styles.tableCell60, { height: "30px" }]}>
                          <Text style={styles.textBold9}>Versión</Text>
                        </View>
                        <View
                          style={[
                            styles.tableCellN,
                            { height: "35px", borderBottom: 0 },
                          ]}
                        >
                          <Text style={[styles.textBold9]}>4.0</Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.tableHeader}>
                      <View style={styles.tableRow1}>
                        <View style={styles.tableCell60}>
                          <Text style={styles.textBold9}>Fecha</Text>
                        </View>
                        <View
                          style={[
                            styles.tableCellN,
                            { height: "35px", borderBottom: 0 },
                          ]}
                        >
                          <Text style={[styles.textBold9]}>
                            {props._fecha_creacion}
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.tableHeader}>
                      <View style={styles.tableRow1}></View>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.tableSecond}>
          <View style={styles.tableHeader}>
            <View style={styles.tableRowp25}>
              <View style={styles.tableCell1}>
                <Text style={styles.textBold9}>Nombre del Solicitante</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>
                  {`${props._nombre}`.capitalize()}
                </Text>
              </View>
              <View style={[styles.tableCell1, { borderLeft: 0 }]}>
                <Text style={styles.textBold9}>Identificación</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>
                  {props._numeroIdentificacion}
                </Text>
              </View>
            </View>

            <View style={styles.tableRowp25}>
              <View style={styles.tableCell1}>
                <Text style={styles.textBold9}>Dirección del Solicitante</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>
                  {`${props._direccion}`.capitalize()}
                </Text>
              </View>
              <View style={[styles.tableCell1, { borderLeft: 0 }]}>
                <Text style={styles.textBold9}>Correo Electrónico</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>{props._correo}</Text>
              </View>
            </View>
          </View>
        </View>
        {/*  </View>  */}

        <View style={styles.notes_p10}>
          <Text style={styles.texto10p25}>
            La Oficina de Planeación Territorial de la Secretaría Distrital de
            Planeación informa que, según lo establecido por el Decreto No.0212
            del 28 de febrero de 2014 (Plan de Ordenamiento Territorial del
            Distrito de Barranquilla), en especial lo contenido en los Mapas
            U-13 - Tratamientos Urbanísticos, U-16 - Edificabilidad- Densidades
            Urbanísticas y el Anexo Norma Edificabilidad POT, y teniendo en
            cuenta la información geográfica de la base catastral del Distrito,
            el predio en consulta se localiza en área con tratamiento
            urbanístico de{" "}
            {`${props._predio.data._nivelTratamiento}`.capitalize()}, para el
            cual la regulación de edificabilidad es la siguiente:
          </Text>
          <Text style={[styles.body2]}> </Text>
        </View>
        <View style={styles.container}>
          {/*
            <View style={[styles.tableCell1, styles.map]}>
              <Image source={props._salida_grafica_base64} style={styles.brand} />
            </View>
          */}
          <View style={styles.tableThird}>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>
                    DIRECCIÓN PREDIO CONSULTADO
                  </Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {formatearDireccion(props._predio.data._direccion)}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>REFERENCIA CATASTRAL </Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {props._predio.data._referencia}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>BARRIO</Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {`${props._predio.data._barrio}`.capitalize()}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>PIEZA URBANA</Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {`${props._predio.data._piezaUrbana}`.capitalize()}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>TRATAMIENTO URBANÍSTICO </Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {`${props._predio.data._nivelTratamiento}`.capitalize()}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>NIVEL DE TRATAMIENTO:</Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {`${props._predio.data._tipoTratamiento}`.capitalize()}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* ? TABLA DE EDIFICABILIDAD */}
        <View
          style={{
            /* border: '2px solid black' */
            marginTop: "-5px",
          }}
        >
          {niveles.map((nivel, i) => {
            return (
              <>
                <Text style={[styles.body2]}> </Text>
                {/*   <Text style={[styles.body2]}> </Text> */}

                <View break={i > 1}>
                  <View
                    style={[
                      styles.container,
                      { border: 1, borderBottom: 0, margin: "0px 0px" },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      NORMAS DE EDIFICABILIDAD TRATAMIENTO DE{" "}
                      {nivel.toUpperCase()} {/* {listTratamiento[0]} */}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.container,
                      {
                        border: 1,
                        borderBottom: 0,
                        justifyContent: "center",
                        margin: "0px 0px",
                      },
                    ]}
                  >
                    <View style={{ borderRight: 1, paddingLeft: 8 }}>
                      <Text style={[styles.tableCellHeader, { left: -100 }]}>
                        EDIFICABILIDAD BASE
                      </Text>
                    </View>
                    <View>
                      <Text
                        style={[
                          styles.tableCellHeader,
                          { position: "relative", right: -100 },
                        ]}
                      >
                        EDIFICABILIDAD MÁXIMA
                      </Text>
                    </View>
                  </View>

                  <View style={[{ width: "100%" }]}>
                    <View style={styles.tableRow2}>
                      <View style={[{ width: "100%" }]}>
                        <View style={styles.tableRow2}>
                          <View
                            style={[
                              styles.tableColHeader,
                              styles.tableRowWithOutBorderRight,
                            ]}
                          >
                            <Text style={styles.tableCellHeader}>
                              RANGO DEL ÁREA DEL PREDIO (M2)
                            </Text>
                          </View>
                          <View
                            style={[styles.tableColHeader, styles.celHeader]}
                          >
                            <Text
                              style={[
                                styles.tableCellHeader,
                                { width: "100%" },
                              ]}
                            >
                              DENSIDAD MAX.
                            </Text>
                            <Text
                              style={[
                                styles.tableCellHeader,
                                { fontSize: 7, marginTop: -10 },
                              ]}
                            >
                              (Viv/m2 Área Predio)
                            </Text>
                          </View>
                          <View
                            style={[styles.tableColHeader, styles.celHeader]}
                          >
                            <Text
                              style={[
                                styles.tableCellHeader,
                                { width: "100%" },
                              ]}
                            >
                              ALTURA MÁXIMA
                            </Text>
                            <Text
                              style={[
                                styles.tableCellHeader,
                                { fontSize: 7, marginTop: -10 },
                              ]}
                            >
                              (Pisos)
                            </Text>
                          </View>
                          <View
                            style={[
                              styles.tableColHeader,
                              styles.tableRowWithOutBorderRight,
                            ]}
                          >
                            <Text style={styles.tableCellHeader}>
                              RANGO DEL ÁREA DEL PREDIO (M2)
                            </Text>
                          </View>
                          <View
                            style={[styles.tableColHeader, styles.celHeader]}
                          >
                            <Text
                              style={[
                                styles.tableCellHeader,
                                { width: "100%" },
                              ]}
                            >
                              DENSIDAD MAX.
                            </Text>
                            <Text
                              style={[
                                styles.tableCellHeader,
                                { fontSize: 7, marginTop: -10 },
                              ]}
                            >
                              (Viv/m2 Área Predio)
                            </Text>
                          </View>
                          <View
                            style={[
                              styles.tableColHeader,
                              styles.celHeader,
                              { borderRight: 1 },
                            ]}
                          >
                            <Text
                              style={[
                                styles.tableCellHeader,
                                { width: "100%" },
                              ]}
                            >
                              ALTURA MÁXIMA
                            </Text>
                            <Text
                              style={[
                                styles.tableCellHeader,
                                { fontSize: 7, marginTop: -10 },
                              ]}
                            >
                              (Pisos)
                            </Text>
                          </View>
                        </View>

                        {props._listaEdificabilidades[nivel].map((l) => {
                          return (
                            <>
                              <View style={[styles.tableRow2]}>
                                <View
                                  style={[
                                    styles.tableColHeader,
                                    styles.tableRowWithOutBorderTopRightColor,
                                    { height: 25 },
                                  ]}
                                >
                                  <Text style={styles.tableCellHeader}>
                                    {
                                      /*  {
                                    props.infoaltura.data[0].listaEdificabilidadBasica[0]
                                      .EDI_BAS_RANGO
                                  } */
                                      l.EDI_BAS_RANGO
                                    }
                                  </Text>
                                </View>
                                <View
                                  style={[
                                    styles.tableColHeader,
                                    styles.tableRowWithOutBorderTopRightColor,
                                    { height: 25 },
                                  ]}
                                >
                                  <Text style={styles.tableCellHeader}>
                                    {
                                      /*   {
                                    props.infoaltura.data[0].listaEdificabilidadBasica[0]
                                      .EDI_BAS_DENSIDAD
                                      } */
                                      l.EDI_BAS_DENSIDAD
                                    }
                                  </Text>
                                </View>
                                <View
                                  style={[
                                    styles.tableColHeader,
                                    styles.tableRowWithOutBorderTopRightColor,
                                    { height: 25 },
                                  ]}
                                >
                                  <Text style={styles.tableCellHeader}>
                                    {
                                      /*  {
                                    props.infoaltura.data[0].listaEdificabilidadBasica[0]
                                      .EDI_BAS_ALTURA
                                  } */
                                      l.EDI_BAS_ALTURA
                                    }
                                  </Text>
                                </View>
                                <View
                                  style={[
                                    styles.tableColHeader,
                                    styles.tableRowWithOutBorderTopRightColor,
                                    { height: 25 },
                                  ]}
                                >
                                  <Text style={styles.tableCellHeader}>
                                    {
                                      /*  {
                                    props.infoaltura.data[1].listaEdificabilidadMaxima[0]
                                      .EDI_MAX_RANGO
                                  } */ l.EDI_MAX_RANGO
                                    }
                                  </Text>
                                </View>
                                <View
                                  style={[
                                    styles.tableColHeader,
                                    styles.tableRowWithOutBorderTopRightColor,
                                    { height: 25 },
                                  ]}
                                >
                                  <Text style={styles.tableCellHeader}>
                                    {
                                      /*  {
                                    props.infoaltura.data[1].listaEdificabilidadMaxima[0]
                                      .EDI_MAX_DENSIDAD
                                  } */ l.EDI_MAX_DENSIDAD
                                    }
                                  </Text>
                                </View>
                                <View
                                  style={[
                                    styles.tableColHeader,
                                    { borderTop: 0, height: 25 },
                                  ]}
                                >
                                  <Text style={styles.tableCellHeader}>
                                    {
                                      /*  {
                                    props.infoaltura.data[1].listaEdificabilidadMaxima[0]
                                      .EDI_MAX_ALTURA
                                  } */ l.EDI_MAX_ALTURA
                                    }
                                  </Text>
                                </View>
                              </View>
                            </>
                          );
                        })}
                      </View>
                    </View>
                  </View>
                </View>
              </>
            );
          })}
        </View>

        {/*   <Text style={[styles.body2]}> </Text>
        <View
          style={[
            styles.container,
            { border: 1, borderBottom: 0, margin: "0px 0px" },
          ]}
        >
          <Text style={styles.tableCellHeader}>NORMAS DE EDIFICABILIDAD TRATAMIENTO DE {listTratamiento[0]}</Text>
        </View>
        <View
          style={[
            styles.container,
            {
              border: 1,
              borderBottom: 0,
              justifyContent: "center",
              margin: "0px 0px",
            },
          ]}
        >
          <view style={{ borderRight: 1, paddingLeft: 8 }}>
            <Text style={[styles.tableCellHeader, { left: -100 }]}>
              EDIFICABILIDAD BASE
            </Text>
          </view>
          <View>
            <Text
              style={[
                styles.tableCellHeader,
                { position: "relative", right: -100 },
              ]}
            >
              EDIFICABILIDAD MÁXIMA
            </Text>
          </View>
        </View>
        <View style={[{ width: "100%" }]}>
          <View style={styles.tableRow2}>
            <View style={[{ width: "100%" }]}>
              <View style={styles.tableRow2}>
                <View
                  style={[
                    styles.tableColHeader,
                    styles.tableRowWithOutBorderRight,
                  ]}
                >
                  <Text style={styles.tableCellHeader}>
                    RANGO DEL ÁREA DEL PREDIO (M2)
                  </Text>
                </View>
                <View style={[styles.tableColHeader, styles.celHeader]}>
                  <Text style={[styles.tableCellHeader, { width: "100%" }]}>
                    DENSIDAD MAX.
                  </Text>
                  <Text
                    style={[
                      styles.tableCellHeader,
                      { fontSize: 7, marginTop: -10 },
                    ]}
                  >
                    (Viv/m2 Área Predio)
                  </Text>
                </View>
                <View style={[styles.tableColHeader, styles.celHeader]}>
                  <Text style={[styles.tableCellHeader, { width: "100%" }]}>
                    ALTURA MÁXIMA
                  </Text>
                  <Text
                    style={[
                      styles.tableCellHeader,
                      { fontSize: 7, marginTop: -10 },
                    ]}
                  >
                    (Pisos)
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColHeader,
                    styles.tableRowWithOutBorderRight,
                  ]}
                >
                  <Text style={styles.tableCellHeader}>
                    RANGO DEL ÁREA DEL PREDIO (M2)
                  </Text>
                </View>
                <View style={[styles.tableColHeader, styles.celHeader]}>
                  <Text style={[styles.tableCellHeader, { width: "100%" }]}>
                    DENSIDAD MAX.
                  </Text>
                  <Text
                    style={[
                      styles.tableCellHeader,
                      { fontSize: 7, marginTop: -10 },
                    ]}
                  >
                    (Viv/m2 Área Predio)
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColHeader,
                    styles.celHeader,
                    { borderRight: 1 },
                  ]}
                >
                  <Text style={[styles.tableCellHeader, { width: "100%" }]}>
                    ALTURA MÁXIMA
                  </Text>
                  <Text
                    style={[
                      styles.tableCellHeader,
                      { fontSize: 7, marginTop: -10 },
                    ]}
                  >
                    (Pisos)
                  </Text>
                </View>
              </View>

              <View style={styles.tableRow2}>
                <View
                  style={[
                    styles.tableColHeader,
                    styles.tableRowWithOutBorderTopRightColor,
                    { height: 30 },
                  ]}
                >
                  <Text style={styles.tableCellHeader}>
                    {props._listaEdificabilidadBasica[0]?.EDI_BAS_RANGO}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColHeader,
                    styles.tableRowWithOutBorderTopRightColor,
                    { height: 30 },
                  ]}
                >
                  <Text style={styles.tableCellHeader}>
                    {props._listaEdificabilidadBasica[0]?.EDI_BAS_DENSIDAD}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColHeader,
                    styles.tableRowWithOutBorderTopRightColor,
                    { height: 30 },
                  ]}
                >
                  <Text style={styles.tableCellHeader}>
                    {props._listaEdificabilidadBasica[0]?.EDI_BAS_ALTURA}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColHeader,
                    styles.tableRowWithOutBorderTopRightColor,
                    { height: 30 },
                  ]}
                >
                  <Text style={styles.tableCellHeader}>
                    {props._listaEdificabilidadMaxima[0]?.EDI_MAX_RANGO}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColHeader,
                    styles.tableRowWithOutBorderTopRightColor,
                    { height: 30 },
                  ]}
                >
                  <Text style={styles.tableCellHeader}>
                    {props._listaEdificabilidadMaxima[0]?.EDI_MAX_DENSIDAD}
                  </Text>
                </View>
                <View
                  style={[styles.tableColHeader, { borderTop: 0, height: 30 }]}
                >
                  <Text style={styles.tableCellHeader}>
                    {props._listaEdificabilidadMaxima[0]?.EDI_MAX_ALTURA}
                  </Text>
                </View>
              </View>

              {props._listaEdificabilidadMaxima[1] && (
                <View style={styles.tableRow2}>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadBasica[1]?.EDI_BAS_RANGO}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadBasica[1]?.EDI_BAS_DENSIDAD}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadBasica[1]?.EDI_BAS_ALTURA}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadMaxima[1]?.EDI_MAX_RANGO}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadMaxima[1]?.EDI_MAX_DENSIDAD}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      { borderTop: 0, height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadMaxima[1]?.EDI_MAX_ALTURA}
                    </Text>
                  </View>
                </View>
              )}
              {props._listaEdificabilidadMaxima[2] && (
                <View style={styles.tableRow2}>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadBasica[2]?.EDI_BAS_RANGO}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadBasica[2]?.EDI_BAS_DENSIDAD}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadBasica[2]?.EDI_BAS_ALTURA}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadMaxima[2]?.EDI_MAX_RANGO}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadMaxima[2]?.EDI_MAX_DENSIDAD}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      { borderTop: 0, height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadMaxima[2]?.EDI_MAX_ALTURA}
                    </Text>
                  </View>
                </View>
              )}
              {props._listaEdificabilidadMaxima[3] && (
                <View style={styles.tableRow2}>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadBasica[3]?.EDI_BAS_RANGO}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadBasica[3]?.EDI_BAS_DENSIDAD}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadBasica[3]?.EDI_BAS_ALTURA}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadMaxima[3]?.EDI_MAX_RANGO}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                      { height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadMaxima[3]?.EDI_MAX_DENSIDAD}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      { borderTop: 0, height: 30 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props._listaEdificabilidadMaxima[3]?.EDI_MAX_ALTURA}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </View>
        </View> */}

        {/*  {numberTableTratamiento >= 2 && (
          <View>
            <Text style={[styles.body2]}> </Text>
            <View
              style={[
                styles.container,
                { border: 1, borderBottom: 0, margin: "0px 0px" },
              ]}
            >
              <Text style={styles.tableCellHeader}>NORMAS DE EDIFICABILIDAD TRATAMIENTO DE {listTratamiento[1]}</Text>
            </View>
            <View
              style={[
                styles.container,
                {
                  border: 1,
                  borderBottom: 0,
                  justifyContent: "center",
                  margin: "0px 0px",
                },
              ]}
            >
              <view style={{ borderRight: 1, paddingLeft: 8 }}>
                <Text style={[styles.tableCellHeader, { left: -100 }]}>
                  EDIFICABILIDAD BASE
                </Text>
              </view>
              <View>
                <Text
                  style={[
                    styles.tableCellHeader,
                    { position: "relative", right: -100 },
                  ]}
                >
                  EDIFICABILIDAD MÁXIMA
                </Text>
              </View>
            </View>
            <View style={[{ width: "100%" }]}>
              <View style={styles.tableRow2}>
                <View style={[{ width: "100%" }]}>
                  <View style={styles.tableRow2}>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderRight,
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        RANGO DEL ÁREA DEL PREDIO (M2)
                      </Text>
                    </View>
                    <View style={[styles.tableColHeader, styles.celHeader]}>
                      <Text style={[styles.tableCellHeader, { width: "100%" }]}>
                        DENSIDAD MAX.
                      </Text>
                      <Text
                        style={[
                          styles.tableCellHeader,
                          { fontSize: 7, marginTop: -10 },
                        ]}
                      >
                        (Viv/m2 Área Predio)
                      </Text>
                    </View>
                    <View style={[styles.tableColHeader, styles.celHeader]}>
                      <Text style={[styles.tableCellHeader, { width: "100%" }]}>
                        ALTURA MÁXIMA
                      </Text>
                      <Text
                        style={[
                          styles.tableCellHeader,
                          { fontSize: 7, marginTop: -10 },
                        ]}
                      >
                        (Pisos)
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderRight,
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        RANGO DEL ÁREA DEL PREDIO (M2)
                      </Text>
                    </View>
                    <View style={[styles.tableColHeader, styles.celHeader]}>
                      <Text style={[styles.tableCellHeader, { width: "100%" }]}>
                        DENSIDAD MAX.
                      </Text>
                      <Text
                        style={[
                          styles.tableCellHeader,
                          { fontSize: 7, marginTop: -10 },
                        ]}
                      >
                        (Viv/m2 Área Predio)
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.celHeader,
                        { borderRight: 1 },
                      ]}
                    >
                      <Text style={[styles.tableCellHeader, { width: "100%" }]}>
                        ALTURA MÁXIMA
                      </Text>
                      <Text
                        style={[
                          styles.tableCellHeader,
                          { fontSize: 7, marginTop: -10 },
                        ]}
                      >
                        (Pisos)
                      </Text>
                    </View>
                  </View>

                  <View style={styles.tableRow2}>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                        { height: 30 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        PROPS[0]
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                        { height: 30 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        PROPS[0]
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                        { height: 30 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        PROPS[0]
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                        { height: 30 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        PROPS[0]
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                        { height: 30 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        PROPS[0]
                      </Text>
                    </View>
                    <View
                      style={[styles.tableColHeader, { borderTop: 0, height: 30 }]}
                    >
                      <Text style={styles.tableCellHeader}>
                        PROPS[0]
                      </Text>
                    </View>
                  </View>

                  {props._listaEdificabilidadMaxima[1] && (
                    <View style={styles.tableRow2}>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[1]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[1]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[1]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[1]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[1]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          { borderTop: 0, height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[1]
                        </Text>
                      </View>
                    </View>
                  )}
                  {props._listaEdificabilidadMaxima[2] && (
                    <View style={styles.tableRow2}>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[2]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[2]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[2]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[2]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[2]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          { borderTop: 0, height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[2]
                        </Text>
                      </View>
                    </View>
                  )}
                  {props._listaEdificabilidadMaxima[3] && (
                    <View style={styles.tableRow2}>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[3]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[3]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[3]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[3]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[3]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          { borderTop: 0, height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[3]
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
              </View>
            </View>
          </View>
        )}
        {numberTableTratamiento >= 3 && (
          <View>
            <Text style={[styles.body2]}> </Text>
            <View
              style={[
                styles.container,
                { border: 1, borderBottom: 0, marginTop: "17px" }
              ]}
            >
              <Text style={styles.tableCellHeader}>NORMAS DE EDIFICABILIDAD TRATAMIENTO DE {listTratamiento[2]}</Text>
            </View>
            <View
              style={[
                styles.container,
                {
                  border: 1,
                  borderBottom: 0,
                  justifyContent: "center",
                  margin: "0px 0px",
                },
              ]}
            >
              <view style={{ borderRight: 1, paddingLeft: 8 }}>
                <Text style={[styles.tableCellHeader, { left: -100 }]}>
                  EDIFICABILIDAD BASE
                </Text>
              </view>
              <View>
                <Text
                  style={[
                    styles.tableCellHeader,
                    { position: "relative", right: -100 },
                  ]}
                >
                  EDIFICABILIDAD MÁXIMA
                </Text>
              </View>
            </View>
            <View style={[{ width: "100%" }]}>
              <View style={styles.tableRow2}>
                <View style={[{ width: "100%" }]}>
                  <View style={styles.tableRow2}>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderRight,
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        RANGO DEL ÁREA DEL PREDIO (M2)
                      </Text>
                    </View>
                    <View style={[styles.tableColHeader, styles.celHeader]}>
                      <Text style={[styles.tableCellHeader, { width: "100%" }]}>
                        DENSIDAD MAX.
                      </Text>
                      <Text
                        style={[
                          styles.tableCellHeader,
                          { fontSize: 7, marginTop: -10 },
                        ]}
                      >
                        (Viv/m2 Área Predio)
                      </Text>
                    </View>
                    <View style={[styles.tableColHeader, styles.celHeader]}>
                      <Text style={[styles.tableCellHeader, { width: "100%" }]}>
                        ALTURA MÁXIMA
                      </Text>
                      <Text
                        style={[
                          styles.tableCellHeader,
                          { fontSize: 7, marginTop: -10 },
                        ]}
                      >
                        (Pisos)
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderRight,
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        RANGO DEL ÁREA DEL PREDIO (M2)
                      </Text>
                    </View>
                    <View style={[styles.tableColHeader, styles.celHeader]}>
                      <Text style={[styles.tableCellHeader, { width: "100%" }]}>
                        DENSIDAD MAX.
                      </Text>
                      <Text
                        style={[
                          styles.tableCellHeader,
                          { fontSize: 7, marginTop: -10 },
                        ]}
                      >
                        (Viv/m2 Área Predio)
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.celHeader,
                        { borderRight: 1 },
                      ]}
                    >
                      <Text style={[styles.tableCellHeader, { width: "100%" }]}>
                        ALTURA MÁXIMA
                      </Text>
                      <Text
                        style={[
                          styles.tableCellHeader,
                          { fontSize: 7, marginTop: -10 },
                        ]}
                      >
                        (Pisos)
                      </Text>
                    </View>
                  </View>

                  <View style={styles.tableRow2}>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                        { height: 30 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        PROPS[0]
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                        { height: 30 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        PROPS[0]
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                        { height: 30 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        PROPS[0]
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                        { height: 30 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        PROPS[0]
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                        { height: 30 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        PROPS[0]
                      </Text>
                    </View>
                    <View
                      style={[styles.tableColHeader, { borderTop: 0, height: 30 }]}
                    >
                      <Text style={styles.tableCellHeader}>
                        PROPS[0]
                      </Text>
                    </View>
                  </View>

                  {props._listaEdificabilidadMaxima[1] && (
                    <View style={styles.tableRow2}>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[1]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[1]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[1]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[1]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[1]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          { borderTop: 0, height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[1]
                        </Text>
                      </View>
                    </View>
                  )}
                  {props._listaEdificabilidadMaxima[2] && (
                    <View style={styles.tableRow2}>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[2]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[2]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[2]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[2]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[2]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          { borderTop: 0, height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[2]
                        </Text>
                      </View>
                    </View>
                  )}
                  {props._listaEdificabilidadMaxima[3] && (
                    <View style={styles.tableRow2}>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[3]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[3]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[3]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[3]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                          { height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[3]
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          { borderTop: 0, height: 30 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>
                          PROPS[3]
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
              </View>
            </View>
          </View>
        )} */}
        <View style={styles.normas}>
          <Image
            source={EdificabilidadImg}
            style={{
              width: "1200px",
              height: "80%",
              // marginBottom: !props._listaEdificabilidadMaxima[2] && numberTableTratamiento >= 1 ? "0px" : "-30px"
            }}
          />
        </View>
        {<Text style={[styles.body2]}> </Text>}
        <Text
          style={[
            styles.texto10p0,
            {
              //  marginTop: !props._listaEdificabilidadMaxima[3] && numberTableTratamiento >= 1 ? "0px" : "-10px",
            },
            {
              marginTop: "0px",
            },
          ]}
        >
          <Text
            style={{
              fontWeight: "bold",
            }}
          >
            DEFINICIONES:
            <Text>
              {" "}
              Edificabilidad Básica: Es la edificabilidad permitida sin que se
              requiera aplicar compensaciones urbanísticas por intercambio de
              edificabilidad, excepto en el tratamiento de desarrollo y de
              renovación urbana por redesarrollo, donde para la edificabilidad
              básica se requiere el cumplimiento de obligaciones urbanísticas,
              como las cesiones obligatorias, obras indispensables para la
              urbanización de los terrenos, entre otras.
            </Text>
            <Text>
              {" "}
              Edificabilidad Máxima: Es la edificabilidad máxima permitida
              expresada en índices de construcción o números de pisos.
            </Text>
            <Text>
              {" "}
              Edificabilidad adicional: Es la edificabilidad a la que se pueda
              acceder mediante la compensación para suelo y construcción de
              espacio público y para infraestructura vial, por intercambio de
              edificabilidad adicional, sin superar la edificabilidad máxima, en
              las condiciones establecidas en el plan de ordenamiento
              territorial.
            </Text>
            <Text>
              {" "}
              Densidad: Correspondiente al número de unidades de vivienda que se
              puede desarrollar en un predio, aplica para los proyectos donde
              exista el uso residencial y se determina multiplicando la densidad
              señalada, de acuerdo al tratamiento, por el área total del predio.
              (Artículo 352 del Decreto 0212 de 2014).{" "}
            </Text>
          </Text>
        </Text>
        <Text style={[styles.body2]}> </Text>
        <View
          style={[
            { display: "flex", flexDirection: "column" },
            styles.texto10p0,
            {
              //   marginTop: !props._listaEdificabilidadMaxima[0] ? '0px' : '15px',
            },
          ]}
        >
          <Text>OBSERVACIONES GENERALES: </Text>
          <Text>
            {" "}
            1. El área destinada a uso de estacionamiento no será contabilizada
            dentro del Área Total Construida (ATC).{" "}
          </Text>
          <Text>
            {" "}
            2. En caso dado de que se proponga patio de ventilación, la
            dimensión mínima de uno de sus lados debe tener el aislamiento
            lateral mínimo exigido de la altura de la edificación.{" "}
          </Text>
          <Text>
            {" "}
            3. En cuanto a las fracciones decimales se deberá aproximar por
            exceso o por defecto según sea el caso al número entero anterior o
            posterior.
          </Text>
          <Text>
            {" "}
            4. La ocupación máxima permitida será la resultante de aplicar los
            aislamientos requeridos, de acuerdo con la altura permitida en el
            predio, a excepción de los tratamientos y modalidades en las que se
            señale en forma específica.{" "}
          </Text>
          <Text>
            {" "}
            5. La densidad aplica para los proyectos donde exista el uso
            residencial y se determina multiplicando la densidad permitida, de
            acuerdo con el tratamiento, por el área total del predio. El valor
            resultante corresponde al número de unidades habitacionales máximas
            que se pueden desarrollar.
          </Text>
          <Text>
            {" "}
            6. Si no se requiere utilizar la altura máxima permitida según el
            nivel de tratamiento en el que se encuentre el predio, podrá
            utilizar altura inferior junto con los aislamientos y patios que le
            correspondan a dicha altura, en forma proporcional.
          </Text>
          <Text>
            {" "}
            7. En todos los casos se seguirán las reglas de adosamiento y
            paramento señaladas en el Estatuto Urbanístico, en especial, el
            artículo 505 del decreto 0212 de 2014.
          </Text>
          <Text
            style={[
              styles.notes,
              {
                /* marginTop: !props._listaEdificabilidadMaxima[3] && numberTableTratamiento >= 3 ? "0px" : "45px",  */
              },
            ]}
          >
            NOTA 1: Este reporte no otorga derechos ni obligaciones a su
            peticionario, no modifica los derechos conferidos mediante licencias
            que estén vigentes o hayan sido ejecutadas. No autoriza ningún tipo
            de obra o intervención. Se resalta que, de conformidad con lo
            dispuesto en el artículo 2.2.6.1.1.1 del Decreto Único Reglamentario
            1077 de 2015, la licencia urbanística es el acto administrativo de
            carácter particular y concreto por medio del cual se autoriza
            específicamente a adelantar obras de urbanización y parcelación de
            predios, de construcción, ampliación, modificación, adecuación,
            reforzamiento estructural, restauración, reconstrucción, cerramiento
            y demolición de edificaciones, de intervención y ocupación del
            espacio público, y realizar el loteo o subdivisión de predios.
            Asimismo, es el otorgamiento de la respectiva licencia urbanística
            lo que conlleva la autorización específica sobre uso y
            aprovechamiento del suelo en tanto esté vigente o cuando se haya
            ejecutado la obra siempre y cuando se hayan cumplido con todas las
            obligaciones establecidas en la misma.
          </Text>
          <Text style={[styles.notes]}>
            NOTA 2: La información suministrada está sujeta a la vigencia del
            plan de ordenamiento territorial adoptado mediante Decreto 0212 de
            2014 o su revisión.
          </Text>
          <Text style={[styles.notes]}>
            NOTA 3: Esta información únicamente aplica de acuerdo con las áreas
            o cabidas y linderos prediales señalados en la base de datos
            alfanumérica y gráfica que reposa en la base de datos de la Gerencia
            de Gestión Catastral, Gestor y autoridad Oficial de la información
            cartográfica y catastral del Distrito de Barranquilla, cumpliendo
            las especificaciones técnicas de referencia establecidas por el
            Instituto Geográfico Agustín Codazzi - IGAC, que tienen que
            considerar los productos de la cartografía básica oficial de
            Colombia, es decir, ortoimágenes, modelos digitales de terreno y
            bases de datos cartográficas. Cualquier modificación realizada en
            fecha posterior a la emisión de este reporte, puede variar la
            información aplicable, aún cuando conserve la misma nomenclatura,
            dirección o matrícula inmobiliaria.
          </Text>
          <Text style={[styles.notes]}>
            NOTA 4: Para el desarrollo de la edificabilidad del predio debe
            tenerse en cuenta la dimensión de su frente, el cual determina la
            tipología edificatoria a desarrollar, relacionada con la exigencia
            de aislamientos que debe tener una construcción respecto de sus
            linderos.
          </Text>
          <Text style={[styles.notes]}>
            NOTA 5: Frente a las diferencias que pudieran existir entre lo
            estipulado en el presente documento y lo adoptado en el Decreto 0212
            del 2014 (POT) y las demás normas que lo regulen y lo complementen,
            prevalecerá la información de éstos actos administrativos sobre lo
            consignado en el presente documento.
          </Text>
        </View>

        <Text style={[styles.body2, { minHeight: 100 }]}> </Text>
        <View
          style={[
            styles.container,
            {
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: -50,
            },
          ]}
        >
          <View
            style={{
              flexDirection: "column",
              position: "relative",
              right: 20,
            }}
          >
            <Text style={styles.texto8p25}>
              Secretaría Distrital de Planeación
            </Text>
            <Text style={styles.texto8p25}>Oficina Planeación Territorial</Text>
          </View>
          <View
            style={[
              styles.tableCell1,
              { position: "relative", width: "98px", height: "93px" },
            ]}
          >
            <Image source={props._qr_base64_edificabilidad} />
          </View>
        </View>
        <Text style={[styles.body2]}> </Text>
        <Text style={styles.texto6p25}>
          Nota: Para validar la autenticidad de este documento se debe consultar
          en la Oficina de Planeación Territorial de la Secretaria Distrital de
          Planeación y/o en la página web <br />
        </Text>
        <Text style={styles.texto6p25}>
          {HREF}
          /Validar/Documento
        </Text>

        <View fixed style={styles.footer}>
          <Image source={LogoFooterImg} />
        </View>
      </Page>
    </Document>
  );
};

InvoiceEdificabilidadPDF.propTypes = {
  invoice: PropTypes.object.isRequired,
};
