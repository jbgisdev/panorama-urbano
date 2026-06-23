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
    height: "158px",
    maxHeight: "158px",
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
  imageLbLc: {
    marginTop: 10,
    width: "50%",
  },
  tableCell4: {
    padding: 2,
    width: `40%`,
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
    //borderBottom: 0,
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
    width: `60%`,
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
  tableCells: {
    padding: 6,
    width: "60%",
    borderWidth: 1,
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
    height: 20,
  },
  tableRowWithOutBorderRight: {
    borderRight: 0,
    padding: "0px 10px",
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
    width: `40%`,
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
});

export const InvoiceUsosOldPDF = (props) => {
 

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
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
                        Oficina Planeación Territorial
                      </Text>
                    </View>
                  </View>
                  <View style={styles.divider}></View>
                  <View style={styles.tableCellHeaderCenter}>
                    <Text
                      style={{
                        fontSize: 7,
                      }}
                    >
                      SECRETARÍA DISTRITAL DE PLANEACIÓN
                    </Text>
                    <View style={{ height: 10 }}></View>
                    <Text style={{ fontSize: 7 }}>
                      Oficina Planeación Territorial
                    </Text>
                  </View>
                  <View style={styles.divider}></View>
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
                          { paddingTop: 0 },
                        ]}
                      >
                        CONCEPTO DE USO DEL SUELO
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
                            {props.consecutivo}
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.tableHeader}>
                      <View style={styles.tableRow1}>
                        <View style={[styles.tableCell60, { height: "35px" }]}>
                          <Text style={styles.textBold9}>Versión</Text>
                        </View>
                        <View
                          style={[
                            styles.tableCellN,
                            { height: "35px", borderBottom: 0 },
                          ]}
                        >
                          <Text style={[styles.textBold9]}>2.0</Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.tableHeader}>
                      <View style={styles.tableRow1}>
                        <View style={styles.tableCell60}>
                          <Text style={styles.textBold9}>Fecha</Text>
                        </View>
                        <View style={[styles.tableCellN, { borderBottom: 0 }]}>
                          <Text style={[styles.textBold9]}>
                            {/* {moment().format("DD-MM-YYYY hh:mm:ss")} */}
                            {props.fechaCreacion + "\n"}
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

        {/* tabla de datos usuario */}
        <View style={styles.tableSecond}>
          <View style={styles.tableHeader}>
            {/* Row 1 */}
            <View style={styles.tableRowp25}>
              <View style={styles.tableCell1}>
                <Text style={styles.textBold9}>Nombre del establecimiento</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>
                  {`${props.nombrel}`.capitalize()}
                </Text>
              </View>
              <View style={[styles.tableCell1, { borderLeft: 0 }]}>
                <Text style={styles.textBold9}>Ref. Catastral</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>
                  {props.refcatastral}
                </Text>
              </View>
            </View>
            {/* Row 2 */}
            <View style={styles.tableRowp25}>
              <View style={styles.tableCell1}>
                <Text style={styles.textBold9}>Dirección</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>
                  {`${props.direcc}`.capitalize()}
                </Text>
              </View>
              <View style={[styles.tableCell1, { borderLeft: 0 }]}>
                <Text style={styles.textBold9}>Barrio</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>{props.barrio || "-"}</Text>
              </View>
            </View>
            {/* Row 3 */}
            <View style={styles.tableRowp25}>
              <View style={styles.tableCell1}>
                <Text style={styles.textBold9}>Nombre del Solicitante</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>{`${props.nombre}`}</Text>
              </View>
              <View style={[styles.tableCell1, { borderLeft: 0 }]}>
                <Text style={styles.textBold9}>Pieza Urbana</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>{props.pieza || "-"}</Text>
              </View>
            </View>
            {/* Row 4 */}
            <View style={styles.tableRowp25}>
              <View style={styles.tableCell1}>
                <Text style={styles.textBold9}>NIT</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>
                  {`${props.identificacion}`.capitalize()}
                </Text>
              </View>
              <View style={[styles.tableCell1, { borderLeft: 0 }]}>
                <Text style={styles.textBold9}>Poligono normativo</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>{props.poligono || "-"}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Texto 1 */}
        <View style={styles.notes_p10}>
          <Text style={styles.texto10p25}>
            La Oficina de Planeación Territorial de la Secretaría Distrital de
            Planeación informa que teniendo en cuenta la localización del predio
            anteriormente señalado y según lo establecido por el Decreto No.0212
            del 28 de febrero de 2014, Plan de Ordenamiento Territorial del
            Distrito de Barranquilla, en especial, lo contenido en el Mapa No.
            U-19, Piezas Urbanas, Mapa No. U-15, Polígonos Normativos, anexo No.
            2 clasificación de Usos y la Tabla Normativa de Usos, la actividad
            consultada presenta el siguiente concepto de uso del suelo:
          </Text>
          <Text style={[styles.body2]}> </Text>
        </View>

        {/* Tabla de datos */}
        <View style={styles.section}>
          <View style={styles.contentTable}>
            {/* ROW 1 */}
            <View
              style={[
                styles.contentTableRow,
                { borderBottom: 1, height: "25px" },
              ]}
            >
              <View
                style={[
                  styles.tableColumnHeader,
                  {
                    borderTop: 1,
                    borderRight: 1,
                    borderLeft: 1,

                    height: "auto",
                    width: "61px !important",
                  },
                ]}
              >
                <Text style={styles.cellText}>GRUPO</Text>
              </View>
              <View
                style={[
                  styles.tableColumnHeader,
                  { borderTop: 1, width: "61px !important" },
                ]}
              >
                <Text style={styles.cellText}>SUBGRUPO</Text>
              </View>
              <View
                style={[
                  styles.tableColumnHeader,
                  {
                    borderTop: 1,
                    borderRight: 1,
                    borderLeft: 1,
                    width: "172px",
                  },
                ]}
              >
                <Text style={styles.cellText}>
                  DESCRIPCIÓN DE LA ACTIVIDAD ECONÓMICA
                </Text>
              </View>
              <View
                style={[
                  styles.tableColumnHeader,
                  { borderTop: 1, width: "60px !important" },
                ]}
              >
                <Text style={styles.cellText}>ESCALA</Text>
              </View>
              <View
                style={[
                  styles.tableColumnHeader,
                  {
                    borderTop: 1,
                    borderRight: 1,
                    borderLeft: 1,
                    width: "75px !important",
                    height: "auto",
                  },
                ]}
              >
                <Text style={styles.cellText}>ÁREA MÍNIMA DE CONSTRUCCIÓN</Text>
              </View>
              <View
                style={[
                  styles.tableColumnHeader,
                  {
                    borderTop: 1,
                    borderRight: 1,
                    width: "75px !important",
                    height: "auto",
                  },
                ]}
              >
                <Text style={styles.cellText}>ÁREA MÁXIMA DE CONSTRUCCIÓN</Text>
              </View>
              <View
                style={[
                  styles.tableColumnHeader,
                  {
                    borderTop: 1,
                    borderRight: 1,
                    width: "61px !important",
                    height: "auto",
                  },
                ]}
              >
                <Text style={styles.cellText}>CONCEPTO</Text>
              </View>
            </View>
            {/* ROW 2 */}
            <View
              style={[
                { display: "flex", flexDirection: "row", borderBottom: 1 },
              ]}
            >
              {/*  */}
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
                      //height: props._descripcionActividad.length < 700 ? "200px !important" : "300px !important"
                    },
                  ]}
                >
                  <Text style={[styles.cellText, { width: "60px" }]}>
                    {props.nomActividad}
                  </Text>
                </View>
              </View>
              {/*  */}
              <View
                style={[
                  {
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  },
                ]}
              >
                <View
                  style={[
                    styles.tableColumnHeader,
                    { width: "60px !important" },
                  ]}
                >
                  <Text style={[styles.cellText, { width: "60px" }]}>
                    {`${props.grupo}`.capitalize()}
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
                    { width: "170px !important", padding: "6px 4px 4px" },
                  ]}
                >
                  <Text
                    wrap={false}
                    style={[
                      {
                        textAlign: "left",
                        width: "160px",
                        fontSize: 7,
                      },
                    ]}
                  >
                    {props.nomActEconomica}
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
                    LOCAL {/* props._listaEscalas[0].escala */}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColumnHeader,
                    { borderLeft: 1, borderTop: 1, width: "61px !important" },
                  ]}
                >
                  <Text style={[styles.cellText, { width: "61px" }]}>
                    ZONAL {/* props._listaEscalas[1].escala */}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColumnHeader,
                    { borderLeft: 1, borderTop: 1, width: "61px !important" },
                  ]}
                >
                  <Text style={[styles.cellText, { width: "61px" }]}>
                    DISTRITAL{/* props._listaEscalas[2].escala */}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColumnHeader,
                    { borderLeft: 1, borderTop: 1, width: "61px !important" },
                  ]}
                >
                  <Text
                    style={[
                      styles.cellText,
                      {
                        width: "61px",
                        height: "20px",
                        //height: props._descripcionActividad.length < 700 ? "" : "150px !important"
                      },
                    ]}
                  >
                    METROPOLITANA{/* props._listaEscalas[3].escala */}
                  </Text>
                </View>
              </View>
              <View
                style={[
                  { display: "flex", flexDirection: "column", borderLeft: 1 },
                ]}
              >
                <View style={[styles.tableColumnHeader]}>
                  <Text
                    style={[styles.cellText, { width: "73px", height: "11px" }]}
                  >
                    {props.localmi}
                  </Text>
                </View>
                <View style={[styles.tableColumnHeader, { borderTop: 1 }]}>
                  <Text
                    style={[styles.cellText, { width: "73px", height: "11px" }]}
                  >
                    {props.zonami}
                  </Text>
                </View>
                <View style={[styles.tableColumnHeader, { borderTop: 1 }]}>
                  <Text
                    style={[styles.cellText, { width: "73px", height: "11px" }]}
                  >
                    {props.distritalmi}
                  </Text>
                </View>
                <View
                  style={[
                    { display: "flex", flexDirection: "column", borderTop: 1 },
                  ]}
                >
                  <View style={[styles.tableColumnHeader]}>
                    <Text style={[styles.cellText, { width: "73px" }]}>
                      {props.metropolitanami}
                    </Text>
                  </View>
                </View>
              </View>
              {/* Area maxima */}
              <View
                style={[
                  { display: "flex", flexDirection: "column", borderLeft: 1 },
                ]}
              >
                <View style={[styles.tableColumnHeader]}>
                  <Text
                    style={[styles.cellText, { width: "73px", height: "11px" }]}
                  >
                    {props.localma}
                  </Text>
                </View>
                <View style={[styles.tableColumnHeader, { borderTop: 1 }]}>
                  <Text
                    style={[styles.cellText, { width: "73px", height: "11px" }]}
                  >
                    {props.zonama}
                  </Text>
                </View>
                <View style={[styles.tableColumnHeader, { borderTop: 1 }]}>
                  <Text
                    style={[styles.cellText, { width: "73px", height: "11px" }]}
                  >
                    {props.distritalma}
                  </Text>
                </View>
                <View style={[styles.tableColumnHeader, { borderTop: 1 }]}>
                  <Text style={[styles.cellText, { width: "73px" }]}>
                    {props.metropolitanama}
                  </Text>
                </View>
              </View>
              {/* Concepto */}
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
                <View
                  style={[
                    styles.tableColumnHeader,
                    { width: "60px !important" },
                  ]}
                >
                  <Text
                    style={[styles.cellText, { width: "60px", height: "11px" }]}
                  >
                    {props.local}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColumnHeader,
                    { borderTop: 1, width: "60px !important" },
                  ]}
                >
                  <Text
                    style={[styles.cellText, { width: "60px", height: "11px" }]}
                  >
                    {props.zona}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColumnHeader,
                    { borderTop: 1, width: "60px !important" },
                  ]}
                >
                  <Text
                    style={[styles.cellText, { width: "60px", height: "11px" }]}
                  >
                    {props.distrital}
                  </Text>
                </View>
                <View
                  style={[
                    styles.tableColumnHeader,
                    { borderTop: 1, width: "60px !important" },
                  ]}
                >
                  <Text
                    style={[styles.cellText, { width: "60px", height: "11px" }]}
                  >
                    {props.metropolitana}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Notas */}
        <View style={styles.notes_p10}>
          <Text style={[styles.body2]}> </Text>
          <View
            style={[
              { display: "flex", flexDirection: "column", marginTop: -15 },
              styles.texto10p0,
            ]}
          >
            <Text>NOTAS: </Text>
            <Text>
              1. Este concepto de uso del suelo se expide en términos del Art.
              28 de la ley 1437 de 2011 (C.C.P.A.C.A) y de conformidad con el
              numeral l 3 del artículo2.2.6.1.3.1 del Decreto 1077 de 2015 y no
              otorga derechos ni obligaciones a su peticionario y no modifica
              los derechos conferidos mediante licencias que estén vigentes o
              hayan sido ejecutoriadas, ni autoriza ningún tipo de intervención
              diferente a lo conceptuado en el presente documento. No consolida
              situaciones particulares o concretas, ni libera a las personas
              naturales o jurídicas del cumplimiento de las normas legales
              vigentes.
            </Text>
            <Text>
              2. El presente concepto está sujeto a la vigencia del Plan de
              Ordenamiento Territorial, Decreto 0212 de 2014 y se encuentra
              supeditado al cumplimiento de la totalidad de las normas de la
              actividad que desarrolle, so pena de las sanciones a que haya
              lugar por las autoridades competentes.
            </Text>
            <Text>
              3. Este concepto únicamente aplica de acuerdo con los límites y
              linderos prediales señalados en la base de datos alfanumérica y
              gráfica sobre la información catastral del Distrito de
              Barranquilla que reposa en los archivos de la Secretaría de
              Planeación, según convenio de delegación 4692 de 2016
            </Text>

            <Text style={[styles.texto10p25, { fontSize: 6 }]}>
              Nota: Para validar la autenticidad de este documento se debe
              consultar en la página web {HREF}
            </Text>

            {/* Creditos */}
            <View
              style={[
                styles.container,
                {
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: 15,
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
                  Secretaria Distrital de Planeación
                </Text>
                <Text style={styles.texto8p25}>
                  Oficina Planeación Territorial
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View fixed style={[styles.footer]}>
          <Image source={LogoFooterImg} />
        </View>
      </Page>
    </Document>
  );
};
