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
import LogoHeaderImg from "../../../../src/assets/images/logos/certificados/logo-header-certificado.png";
import LogoFooterImg from "../../../../src/assets/images/logos/certificados/footer2024.png";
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
    height: "135px",
    maxHeight: "135px",
    width: "60%",
  },
  notes: {
    marginTop: 32,
  },
  notes_p10: {
    marginTop: 10,
  },
  table: {
    display: "flex",
    width: "auto",
  },
  tableSecond: {
    position: "relative",
    left: -25,
    width: "605",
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
  tableCell4: {
    padding: 2,
    width: "40%",
    borderWidth: 0,
  },
  contentTable: {
    display: "table",
    width: "100%",
  },
  contentTableRow: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  tableColumnHeader: {
    width: "73px",
    borderBottom: 0,
    border: 0,
    borderTop: 0,
    borderRight: 0,
    alignItems: "center",
    justifyContent: "center",
    height: "auto",
    //minHeight: "50px",
    padding: 6,
  },
  cellText: {
    color: "#000",
    fontSize: 6,
    height: "auto",
    textAlign: "center",
    padding: "2px",
  },
  textColumnArea: {
    color: "#000",
    fontSize: 6,
    textAlign: "center",
  },
  rowText: {
    alignItems: "flex-start",
    height: "200px",
  },
  section: {
    borderWidth: 0,
    marginTop: "2px",
  },
  tableCell5: {
    padding: 2,
    width: "60%",
    borderWidth: 0,
  },
  tableCellN: {
    padding: 6,
    width: "60%",
    marginLeft: -1,
    borderWidth: 1,
  },
  tableRow120: {
    borderWidth: 0,
    borderColor: "#000",
    borderStyle: "solid",
    flexDirection: "row",
    marginTop: -1,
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
    paddingLeft: 25,
    paddingRight: 25,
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
    marginTop: "30px",
    marginRight: "100px",
    position: "absolute",
    top: "95%",
    width: "110%",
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
  tableCol1Header: {
    width: COL1_WIDTH + "%",
    borderStyle: BORDER_STYLE,
    borderColor: BORDER_COLOR,
    borderBottom: "#000",
    borderWidth: 1,
  },
  tableColHeader: {
    width: COLN_WIDTH + "%",
    borderStyle: BORDER_STYLE,
    borderColor: BORDER_COLOR,
    borderBottomColor: "#000",
    borderWidth: 1,
  },
  tableCol1: {
    width: COL1_WIDTH + "%",
    borderStyle: BORDER_STYLE,
    borderColor: BORDER_COLOR,
    borderWidth: 1,
    borderBottom: 0,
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
  },
  firstColumn: {
    border: 1,
    borderBottom: 0,
    borderRight: 0,
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    paddingLeft: 5,
    width: "130px",
  },
  tableCell: {
    fontSize: 8,
    margin: 5,
  },
  tableCellHeaderCenter: {
    padding: 2,
    width: "auto",
    borderWidth: 0,
    fontSize: 10,
    fontWeight: "bold",
    textAlign: "center",
  },
  divider: {
    borderBottom: 1,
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
  tableCells: {
    padding: 6,
    width: "60%",
    borderWidth: 1,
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
    width: "70%",
    borderBottom: 0,
    borderTop: 1,
    borderRight: 1,
    borderLeft: 1,
  },
});

export const InvoiceUsosPDF = (props) => {
  
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View fixed style={styles.items}>
          <View style={[styles.table, { height: "100px" }]}>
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
                          { paddingTop: 2 },
                        ]}
                      >
                        REPORTE DE POLÍGONO
                      </Text>
                      <Text style={[styles.tableCellHeaderCenter]}>
                        NORMATIVO
                      </Text>
                      <Text style={[styles.tableCellHeaderCenter]}>
                        ACTIVIDADES USOS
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
                            {props._consecutivo}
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
                            { height: "30px", borderBottom: 0 },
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
                            { height: "30px", borderBottom: 0 },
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
        {/* </View> */}

        <View style={styles.notes_p10}>
          <Text style={styles.texto10p25}>
            La Oficina de Planeación Territorial de la Secretaría Distrital de
            Planeación informa que, según lo establecido en el plan de
            ordenamiento territorial del Distrito Especial, Industrial y
            Portuario de Barranquilla, adoptado mediante Decreto 0212 del 28 de
            febrero de 2014, en especial lo señalado en los Mapas U-19 - Piezas
            Urbanas, U-15 - Polígonos Normativos, así como en el Anexo 2 -
            Clasificación de Usos y la Tabla Normativa de Usos, los cuales
            forman parte integral del plan, y teniendo en cuenta la información
            geográfica de la base catastral del Distrito, el predio objeto de su
            solicitud se localiza en el polígono normativo que se indica a
            continuación:
          </Text>
          <Text style={[styles.body2, { paddingLeft: 0 }]}> </Text>
        </View>
        <View style={styles.container}>
          {/* <View style={[styles.tableCell1, styles.map]}>
            <Image
              source={props._salida_grafica_base64}
              style={styles.brand}
            />
          </View> */}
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
                  <Text style={styles.textBold9}>REFERENCIA CATASTRAL</Text>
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
                    {props._predio.data._barrio}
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
                    {props._predio.data._piezaUrbana}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>POLÍGONO NORMATIVO</Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {props.poligonoUsos.join(', ')}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
        <View>
          <Text style={[styles.body2]}> </Text>
          <Text style={[styles.texto10p25, { marginBottom: "2px" }]}>
            { props.poligonoActividadSel.includes(',')  ? 'En estos poligonos' : `En este polígono (${props.poligonoActividadSel})` } la actividad consultada está sujeta a los
            siguientes parámetros:
          </Text>
        </View>
        <Text style={[styles.body2]}> </Text>
        <View style={styles.section}>
          <View style={styles.contentTable}>
            <View style={[styles.contentTableRow, { borderBottom: 1 }]}>
              <View
                style={[
                  styles.tableColumnHeader,
                  {
                    borderTop: 1,
                    borderRight: 1,
                    borderLeft: 1,
                    width: '60px !important'
                  },
                ]}
              >
                <Text style={styles.cellText}>GRUPO</Text>
              </View>
              <View style={[styles.tableColumnHeader,
              {
                borderTop: 1,
                width: '60px !important'
              }]}>
                <Text style={styles.cellText}>SUBGRUPO</Text>
              </View>
              <View
                style={[
                  styles.tableColumnHeader,
                  {
                    borderTop: 1,
                    borderRight: 1,
                    borderLeft: 1,
                    width: "170px",
                  },
                ]}
              >
                <Text style={styles.cellText}>
                  DESCRIPCIÓN DE LA ACTIVIDAD ECONÓMICA
                </Text>
              </View>
              <View style={[styles.tableColumnHeader, { borderTop: 1, width: '59px !important' }]}>
                <Text style={styles.cellText}>ESCALA</Text>
              </View>
              <View
                style={[
                  styles.tableColumnHeader,
                  { borderTop: 1, borderRight: 1, borderLeft: 1 },
                ]}
              >
                <Text style={styles.textColumnArea}>ÁREA MÍNIMA DE CONSTRUCCIÓN</Text>
              </View>
              <View
                style={[
                  styles.tableColumnHeader,
                  { borderTop: 1, borderRight: 1 },
                ]}
              >
                <Text style={styles.textColumnArea}>ÁREA MÁXIMA DE CONSTRUCCIÓN</Text>
              </View>
              <View
                style={[
                  styles.tableColumnHeader,
                  { borderTop: 1, borderRight: 1, width: '60px !important' },
                ]}
              >
                <Text style={styles.cellText}>CATEGORÍA</Text>
              </View>
            </View>
            <View
              style={[
                { display: "flex", flexDirection: "row", borderBottom: 1 },
              ]}
            >
              <View
                style={[
                  { display: "flex", flexDirection: "column", borderRight: 1 },
                ]}
              >
                <View
                  style={[
                    styles.tableColumnHeader,
                    {
                      borderLeft: 1,
                      width: "60px !important",
                      height: "103px",
                      //height: props._actividad.length < 700 ? "200px !important" : "300px !important"
                    },
                  ]}
                >
                  <Text style={[styles.cellText, { width: "60px" }]}>
                    {props._grupo}
                  </Text>
                </View>
              </View>
              <View style={[{ display: "flex", flexDirection: "column", justifyContent: "center" }]}>
                <View
                  style={[
                    styles.tableColumnHeader,
                    { width: "60px !important" },
                  ]}
                >
                  <Text style={[styles.cellText, { width: "60px" }]}>
                    {props._subgrupo}
                  </Text>
                </View>
              </View>
              <View
                style={[
                  { display: "flex", flexDirection: "column", borderLeft: 1 },
                ]}
              >
                <View
                  wrap={false}
                  style={[
                    { width: "170px !important", padding: '6px 4px 4px' },
                  ]}
                >
                  <Text wrap={false} style={[
                    {
                      textAlign: "left",
                      width: "160px",
                      fontSize: 7,
                    }]}>
                    {props._actividad}
                  </Text>
                </View>
              </View>
              <View style={[{ display: "flex", flexDirection: "column" }]}>
                <View
                  style={[
                    styles.tableColumnHeader,
                    {
                      alignContent: "center !important",
                      borderLeft: 1,
                      width: "61px !important",
                    },
                  ]}
                >
                  <Text style={[styles.cellText, { width: "61px" }]}>
                    {props._listaEscalas[0].escala}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColumnHeader,
                    { borderLeft: 1, borderTop: 1, width: "61px !important" },
                  ]}
                >
                  <Text style={[styles.cellText, { width: "61px" }]}>
                    {props._listaEscalas[1].escala}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColumnHeader,
                    { borderLeft: 1, borderTop: 1, width: "61px !important" },
                  ]}
                >
                  <Text style={[styles.cellText, { width: "61px" }]}>
                    {props._listaEscalas[2].escala}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColumnHeader,
                    { borderLeft: 1, borderTop: 1, width: "61px !important" },
                  ]}
                >
                  <Text style={[styles.cellText,
                  {
                    width: "61px",
                    height: "20px",
                    //height: props._actividad.length < 700 ? "" : "150px !important"
                  }]}>
                    {props._listaEscalas[3].escala}
                  </Text>
                </View>
              </View>
              <View
                style={[
                  { display: "flex", flexDirection: "column", borderLeft: 1 },
                ]}
              >
                <View style={[styles.tableColumnHeader]}>
                  <Text style={[styles.cellText, { width: "73px", height: "11px" }]}>
                    {props._listaEscalas[0].areaMin}
                  </Text>
                </View>
                <View style={[styles.tableColumnHeader, { borderTop: 1 }]}>
                  <Text style={[styles.cellText, { width: "73px", height: "11px" }]}>
                    {props._listaEscalas[1].areaMin}
                  </Text>
                </View>
                <View style={[styles.tableColumnHeader, { borderTop: 1 }]}>
                  <Text style={[styles.cellText, { width: "73px", height: "11px" }]}>
                    {props._listaEscalas[2].areaMin}
                  </Text>
                </View>
                <View
                  style={[
                    { display: "flex", flexDirection: "column", borderTop: 1 },
                  ]}
                >
                  <View style={[styles.tableColumnHeader]}>
                    <Text style={[styles.cellText, { width: "73px" }]}>
                      {props._listaEscalas[3].areaMin}
                    </Text>
                  </View>
                </View>
              </View>
              <View
                style={[
                  { display: "flex", flexDirection: "column", borderLeft: 1 },
                ]}
              >
                <View style={[styles.tableColumnHeader]}>
                  <Text style={[styles.cellText, { width: "73px", height: "11px" }]}>
                    {props._listaEscalas[0].areaMax}
                  </Text>
                </View>
                <View style={[styles.tableColumnHeader, { borderTop: 1 }]}>
                  <Text style={[styles.cellText, { width: "73px", height: "11px" }]}>
                    {props._listaEscalas[1].areaMax}
                  </Text>
                </View>
                <View style={[styles.tableColumnHeader, { borderTop: 1 }]}>
                  <Text style={[styles.cellText, { width: "73px", height: "11px" }]}>
                    {props._listaEscalas[2].areaMax}
                  </Text>
                </View>
                <View style={[styles.tableColumnHeader, { borderTop: 1 }]}>
                  <Text style={[styles.cellText, { width: "73px" }]}>
                    {props._listaEscalas[3].areaMax}
                  </Text>
                </View>
              </View>
              <View
                style={[
                  {
                    display: "flex",
                    borderRight: 1,
                    flexDirection: "column",
                    borderLeft: 1,
                  },
                ]}
              >
                <View style={[styles.tableColumnHeader, { width: "60px !important" }]}>
                  <Text style={[styles.cellText, { width: "60px" }]}>
                    {props._listaEscalas[0].concepto}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColumnHeader,
                    { borderTop: 1, width: "60px !important" },
                  ]}
                >
                  <Text style={[styles.cellText, { width: "60px" }]}>
                    {props._listaEscalas[1].concepto}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColumnHeader,
                    { borderTop: 1, width: "60px !important" },
                  ]}
                >
                  <Text style={[styles.cellText, { width: "60px" }]}>
                    {props._listaEscalas[2].concepto}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColumnHeader,
                    { borderTop: 1, width: "60px !important" },
                  ]}
                >
                  <Text style={[styles.cellText, { width: "60px" }]}>
                    {props._listaEscalas[3].concepto}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.notes_p10}>
          <Text style={styles.texto10p0}>
            {/* En consecuencia la Oficina de Planeación Territorial se permite informar que, en el predio {props._predio.data._referencia},
            está(n) {`${props._estado}`.capitalize()}(S) las actividades de {`${props._actividad}`.capitalize()} */}
          </Text>
          <Text style={[styles.body2]}> </Text>
          <Text style={styles.texto10p0}>
            <Text style={{ fontWeight: "bold" }}>NOTA 1: </Text>
            Este reporte no constituye concepto del que versan los numerales 2 y
            3 del artículo 2.2.6.1.3.1 del Decreto 1077 de 2015. Para obtener el
            alguno de los conceptos de que trata la norma citada, deberá dirigir
            su solicitud a los curadores urbanos del Distrito Especial,
            Industrial y Portuario de Barranquilla, de conformidad con lo
            señalado en el parágrafo 4 del artículo 2.2.6.1.3.1 del Decreto 1077
            de 2015, adicionado por el artículo 30 del Decreto 1783 de 2021.
            Este reporte tampoco otorga derechos ni obligaciones a su
            peticionario ni modifica los derechos conferidos mediante licencias
            vigentes a la fecha de la emisión del reporte o que hayan sido
            ejecutadas. Este reporte no autoriza ningún tipo de obra o
            intervención, ni consolida situaciones particulares ni concretas.
          </Text>
          <Text style={[styles.body2]}> </Text>
          <Text style={styles.texto10p0}>
            NOTA 2: La presente información está sujeta a la vigencia del plan
            de ordenamiento territorial adoptado mediante Decreto 0212 de 2014.
          </Text>
          <Text style={[styles.body2]}> </Text>
          <Text break style={styles.texto10p0}>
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
            dirección o matrícula inmobiliaria
          </Text>
          <Text style={[styles.body2]}> </Text>
          <Text style={styles.texto10p0}>
            NOTA 4: Frente a las diferencias que pudieran existir entre lo estipulado
            en el presente documento y lo adoptado en el Decreto 0212 del 2014 (POT) y las
            demás normas que lo regulen y lo complementen, prevalecerá la información de
            éstos actos administrativos sobre lo consignado en el presente documento.
          </Text>
          <Text style={[styles.body2, { minHeight: 100 }]}> </Text>
          <View
            style={[
              styles.container,
              {
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: -90,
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
              <Text style={styles.texto8p25}>
                Oficina Planeación Territorial
              </Text>
            </View>
            <View
              style={[
                styles.tableCell1,
                { position: "relative", width: "98px", height: "93px" },
              ]}
            >
              <Image source={props._qr_base64} style={styles.brand} />
            </View>
          </View>
          <Text style={[styles.body2]}> </Text>
          <Text style={styles.texto6p25}>
            Nota: Para validar la autenticidad de este documento se debe
            consultar en la Oficina de Planeación Territorial de la Secretaria
            Distrital de Planeación y/o en la página web <br />
          </Text>
          <Text style={styles.texto6p25}>
            {HREF}
            /Validar/Documento
          </Text>
        </View>

        <View fixed style={[styles.footer]}>
          <Image source={LogoFooterImg} />
        </View>
      </Page>
    </Document>
  );
};

InvoiceUsosPDF.propTypes = {
  invoice: PropTypes.object.isRequired,
};
