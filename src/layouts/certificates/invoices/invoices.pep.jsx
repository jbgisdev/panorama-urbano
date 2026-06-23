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
  notes: {
    marginTop: 2,
  },
  notes_p10: {
    marginTop: 10,
  },
  notesFooter: {
    marginTop: 15,
  },
  map: {
    height: "128px",
    maxHeight: "128px",
    width: "60%",
  },
  table: {
    display: "flex",
    width: "auto",
    height: "100px",
  },
  tableCells: {
    padding: 6,
    width: "60%",
    borderWidth: 1,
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
    width: `40%`,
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
  tableTypeCategory: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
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
    alignItems: "center",
    justifyContent: "center",
    paddingLeft: 5,
    width: "230px",
    fontSize: "8",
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

export const InvoicePepPDF = (props) => {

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
                      <Text style={styles.tableCellHeaderCenter}>
                        REPORTE SECTOR PEP CENTRO
                      </Text>
                      <Text style={styles.tableCellHeaderCenter}>
                        HISTÓRICO - USOS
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
                        <View style={[styles.tableCell60, { height: "35px" }]}>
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
                        <View style={[styles.tableCellN, { borderBottom: 0 }]}>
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

        <View style={styles.notes_p10}>
          <Text style={styles.texto10p25}>
            La Oficina de Planeación Territorial de la Secretaría Distrital de
            Planeación le informa que, según lo establecido en la Resolución
            0746 de 2005 del Ministerio de Cultura, por la cual se adopta el
            Plan Especial de Protección del Centro Histórico del Distrito
            Especial, Industrial y Portuario de Barranquilla, y el Acta de
            Concertación suscrita entre la Ministra de Cultura y el Alcalde
            Distrital de Barranquilla el 29 de julio de 2005, y teniendo en
            cuenta la información geográfica de la base catastral del Distrito,
            el predio objeto de su solicitud se localiza en el sector normativo
            que se indica a continuación:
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
                  <Text style={styles.textBold9}>SECTOR NORMATIVO:</Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {props.poligonoUsos}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        <Text style={[styles.body2]}> </Text>
        <Text style={[styles.texto10p25, { marginBottom: "10px" }]}>
          En este sector la actividad consultada está sujeta a los siguientes
          parámetros:
        </Text>
        <View style={styles.items}>
          <View style={styles.table}>
            <View style={styles.tableRow2}>
              <View style={[styles.firstColumn, { height: "95%" }]}>
                <Text> DESCRIPCIÓN DE LA ACTIVIDAD CONSULTADA</Text>
                <Text>(Tabla Clasificación de Usos)</Text>
              </View>
              <View style={[styles.tableColHeader, { borderRight: 0 }]}>
                <View>
                  <Text style={styles.tableCellHeader}>
                    TIPO DE USO DEL SUELO
                  </Text>
                </View>
              </View>
              <View style={[styles.tableColHeader, { width: "30%" }]}>
                <Text style={styles.tableCellHeader}>CATEGORÍA</Text>
              </View>
            </View>
            <View style={styles.tableRow2}>
              <View
                style={[
                  styles.tableCol1,
                  {
                    width: "230px",
                    height: props._actividad.length < 425 ? "80px" : "100px"
                  },
                ]}
              >
                <Text style={styles.tableCell}>{`${props._actividad}`.capitalize()}</Text>
              </View>
              <View
                style={[styles.tableCol,
                {
                  height: props._actividad.length < 425 ? "80px" : "100px",
                  width: "165px",
                },
                styles.tableTypeCategory
                ]}
              >
                <Text style={styles.tableCell}>{`${props._grupo}`.capitalize()}</Text>
              </View>
              <View
                style={[
                  styles.tableCol,
                  {
                    height: props._actividad.length < 425 ? "80px" : "100px",
                    width: "29.8%"
                  },
                  styles.tableTypeCategory
                ]}
              >
                <Text style={styles.tableCell}>{`${props._subgrupo}`.capitalize()}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.notesFooter}>
          <Text style={[styles.body2]}> </Text>
          <View
            style={[
              { display: "flex", flexDirection: "column", marginTop: -10 },
              styles.texto10p0,
            ]}
          >
            <Text style={[styles.notes]}>
              NOTA 1: Este reporte no constituye concepto de los que versan los
              numerales 2 y 3 del artículo 2.2.6.1.3.1 del Decreto 1077 de 2015.
              Para obtener el respectivo concepto, deberá dirigir su solicitud a
              los curadores urbanos del Distrito Especial, Industrial y
              Portuario de Barranquilla, de conformidad con lo señalado en el
              parágrafo 4 del artículo 2.2.6.1.3.1 del Decreto 1077 de 2015,
              adicionado por el artículo 30 del Decreto 1783 de 2021. Este
              reporte tampoco otorga derechos ni obligaciones a su peticionario
              ni modifica los derechos conferidos mediante licencias vigentes a
              la fecha de la emisión del reporte o que hayan sido ejecutadas.
              Este reporte no autoriza ningún tipo de obra o intervención, ni
              consolida situaciones particulares ni concretas.
            </Text>
            <Text style={[styles.notes]}>
              NOTA 2: La presente información está sujeta a la vigencia de la
              Resolución 0746 de 2005 del Ministerio de Cultura.
            </Text>
            <Text style={[styles.notes]}>
              NOTA 3: Esta información únicamente aplica de acuerdo con las
              áreas o cabidas y linderos prediales señalados en la base de datos
              alfanumérica y gráfica que reposa en la base de datos de la
              Gerencia de Gestión Catastral, Gestor y autoridad Oficial de la
              información cartográfica y catastral del Distrito de Barranquilla,
              cumpliendo las especificaciones técnicas de referencia
              establecidas por el Instituto Geográfico Agustín Codazzi - IGAC,
              que tienen que considerar los productos de la cartografía básica
              oficial de Colombia, es decir, ortoimágenes, modelos digitales de
              terreno y bases de datos cartográficas. Cualquier modificación
              realizada en fecha posterior a la emisión de este reporte, puede
              variar la información aplicable, aún cuando conserve la misma
              nomenclatura, dirección o matrícula inmobiliaria.
            </Text>
          </View>

          <View
            style={[
              styles.container,
              {
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: 5,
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
    </Document >
  );
};

InvoicePepPDF.propTypes = {
  invoice: PropTypes.object.isRequired,
};
