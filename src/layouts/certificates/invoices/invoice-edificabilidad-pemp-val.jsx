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
  PDFViewer,
} from "@react-pdf/renderer";
import LogoHeaderImg from "../../../../src/assets/images/logos/certificados/logo-header-certificado.png";
import LogoFooterImg from "../../../../src/assets/images/logos/certificados/footer2024.png";
import EdificabilidadImg from "../../../../src/assets/images/logos/certificados/edificabilidad_pemp.png";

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
  tableThird: {
    display: "flex",
    width: "290%",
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
  normas: {
    marginTop: -35,
    width: "100%",
    display: "flex",
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
  },
  notes_p10: {
    marginTop: 5,
  },
  notes: {
    marginTop: -5,
  },
  map: {
    height: "114px",
    maxHeight: "114px",
    width: "60%",
  },
  table: {
    display: "flex",
    width: "auto",
    height: "100px",
  },
  tableSecond: {
    position: "relative",
    left: -25,
    width: 605,
    marginTop: -10,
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
    marginTop: "-5px",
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
  },
  tableCol: {
    width: COLN_WIDTH + "%",
    borderStyle: BORDER_STYLE,
    borderColor: BORDER_COLOR,
    borderBottom: 1,
    borderRight: 1,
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
    height: "99%",
  },
  tableCell: {
    margin: 5,
    fontSize: 8,
    textAlign: "center",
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
  tableCells: {
    padding: 6,
    width: "60%",
    borderWidth: 1,
  },
});

export const InvoiceEdificabilidadPempPDF = (props) => {
  

  {/* <div style={{ width: "100%", height: "99vh" }}>
    <PDFViewer height={"100%"} width={"100%"}> */}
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
                          { borderBottom: 1, height: "48px" },
                        ]}
                      >
                        <View style={styles.tableCellHeaderCenter}>
                          <Text style={styles.tableCellHeaderCenter}>
                            REPORTE EDIFICABILIDAD PEMP
                          </Text>
                          <Text style={styles.tableCellHeaderCenter}>
                            PRADO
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
                            <View
                              style={[styles.tableCellN, { borderBottom: 0 }]}
                            >
                              <Text style={[styles.textBold9]}>
                                {props.consecutivo}
                              </Text>
                            </View>
                          </View>
                        </View>
                        <View style={styles.tableHeader}>
                          <View style={styles.tableRow1}>
                            <View
                              style={[styles.tableCell60, { height: "35px" }]}
                            >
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
                              style={[styles.tableCellN, { borderBottom: 0 }]}
                            >
                              <Text style={[styles.textBold9]}>
                                {/*  {moment().format("DD-MM-YYYY")} */}
                                {props.fecha_creacion}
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
                    <Text style={[styles.textBold9]}>{`${props.nombre}`.capitalize()}</Text>
                  </View>
                  <View style={[styles.tableCell1, { borderLeft: 0 }]}>
                    <Text style={styles.textBold9}>Identificación</Text>
                  </View>
                  <View style={styles.tableCellN}>
                    <Text style={[styles.textBold9]}>
                      {props.identificacion}
                    </Text>
                  </View>
                </View>
                <View style={styles.tableRowp25}>
                  <View style={styles.tableCell1}>
                    <Text style={styles.textBold9}>
                      Dirección del Solicitante
                    </Text>
                  </View>
                  <View style={styles.tableCellN}>
                    <Text style={[styles.textBold9]}>
                      {`${props.direccion}`.capitalize()}
                    </Text>
                  </View>
                  <View style={[styles.tableCell1, { borderLeft: 0 }]}>
                    <Text style={styles.textBold9}>Correo Electrónico</Text>
                  </View>
                  <View style={styles.tableCellN}>
                    <Text style={[styles.textBold9]}>{props.correo}</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.notes_p10}>
              <Text style={styles.texto10p25}>
                La Oficina de Planeación Territorial de la Secretaría Distrital
                de Planeación informa que, en consideración de la localización
                del predio objeto de su solicitud y según lo establecido en
                Resolución 0068 del 24 de marzo del 2021 expedida por el
                Ministerio de Cultura, por el cual se aprobó el Plan Especial de
                Manejo y Protección (PEMP) del sector comprendido por los
                barrios Prado, Bellavista y una parte de Altos del Prado de
                Barranquilla y su área de influencia, declarado bien cultural
                del ámbito nacional, la actividad consultada está sujeta a los
                siguientes parámetros normativos respecto a la regulación de
                edificabilidad vigente:
              </Text>
              <Text style={[styles.body2]}> </Text>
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
                      <Text style={styles.textBold9}>NOMENCLATURA PREDIO</Text>
                    </View>
                    <View style={styles.tableCellN}>
                      <Text style={[styles.textBold9]}>
                        {props.nomenclatura}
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
                        {props.refCatastral}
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
                        {`${props.nomBarrio}`.capitalize()}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={styles.tableHeader}>
                  <View style={styles.tableRow}>
                    <View style={[styles.tableCells]}>
                      <Text style={styles.textBold9}>
                        NIVEL DE INTERVENCIÓN
                      </Text>
                    </View>
                    <View style={styles.tableCellN}>
                      <Text style={[styles.textBold9]}>
                        {`${props.tratamiento}`.capitalize()}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>

            <Text style={[styles.body2]}> </Text>
            <View style={[{ width: "100%" }]}>
              <View style={styles.items}>
                <View style={styles.table}>
                  <View style={styles.tableRow2}>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderRight,
                        { width: "20%", borderBottom: 0, borderRight: 0 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        SECTOR NORMATIVO
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderRight,
                        { width: "20%", borderBottom: 0, borderRight: 0 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>ALTURA MÁXIMA </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderRight,
                        { width: "60%", borderBottom: 0},
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        CONDICIÓN DE ALTURA{" "}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.tableRow2}>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderRight,
                        { width: "20%",  borderRight: 0 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        {props.nivel}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                        { width: "20%", borderRight: 0 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        {`${props.infoaltura.p_altura_maxima}`.capitalize()}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                        { width: "60%" },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>
                        {`${props.infoaltura.p_texto_condicion_altura}`.capitalize()}
                      </Text>
                    </View>
                  </View>

                
                </View>
              </View>
            </View>

            <View style={styles.normas}>
              <Image
                source={EdificabilidadImg}
                style={{ width: "1500px", height: "80%" }}
              />
            </View>
            <View style={styles.notes}>
              <Text style={[styles.texto10p0, { marginBottom: "5px" }]}>
                <Text>NOTA 1: </Text> Este reporte no constituye concepto de
                norma urbanística del cual versa el numeral 3 del artículo
                2.2.6.1.3.1 del Decreto 1077 de 2015. Para obtener el concepto
                de uso del suelo de que trata la norma citada, deberá dirigir su
                solicitud a los curadores urbanos del Distrito Especial,
                Industrial y Portuario de Barranquilla, de conformidad con lo
                señalado en el parágrafo 4 del artículo 2.2.6.1.3.1 del Decreto
                1077 de 2015, adicionado por el artículo 30 del Decreto 1783 de
                2021. Este reporte tampoco otorga derechos ni obligaciones a su
                peticionario ni modifica los derechos conferidos mediante
                licencias vigentes a la fecha de la emisión del reporte o que
                hayan sido ejecutadas. Este reporte no autoriza ningún tipo de
                obra o intervención; no consolida situaciones particulares ni
                concretas.
              </Text>
              <Text style={[styles.texto10p0, { marginBottom: "5px" }]}>
                <Text>NOTA 2: </Text> La presente información está sujeta a la
                vigencia del Resolución DM 0068 del 24 de marzo del 2021 del
                Ministerio de Cultura.
              </Text>
              <Text style={[styles.texto10p0, { marginBottom: "5px" }]}>
                <Text>NOTA 3: </Text> Esta información únicamente aplica de
                acuerdo con los límites y linderos prediales señalados en la
                base de datos alfanumérica y gráfica de la base catastral del
                Distrito de Barranquilla. Cualquier modificación en los límites
                y/o linderos, subdivisión y/o englobe realizada en fecha
                posterior a la emisión de este reporte puede variar la
                información aplicable, aun cuando conserve la misma
                nomenclatura, dirección o matrícula inmobiliaria.
              </Text>

              <View
                style={[
                  styles.container,
                  {
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: -10,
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
                <View
                  style={[
                    styles.tableCell1,
                    {
                      position: "relative",
                      width: "98px",
                      height: "93px",
                    },
                  ]}
                >
                  <Image source={props._qr_base64} style={styles.brand} />
                </View>
              </View>

              <Text style={[styles.body2]}> </Text>
              <Text style={styles.texto6p25}>
                Nota: Para validar la autenticidad de este documento se debe
                consultar en la Oficina de Planeación Territorial de la
                Secretaria Distrital de Planeación y/o en la página web <br />
              </Text>
              <Text style={styles.texto6p25}>
                {props.HREF}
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
/* </PDFViewer>
</div> */

InvoiceEdificabilidadPempPDF.propTypes = {
  invoice: PropTypes.object.isRequired,
};
