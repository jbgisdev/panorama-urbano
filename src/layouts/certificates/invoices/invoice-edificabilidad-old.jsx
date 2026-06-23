import PropTypes from "prop-types";
import {
  Document,
  Page,
  View,
  Text,
  Image,
  StyleSheet,
} from "@react-pdf/renderer";
import EdificabilidadImg from "../../../../src/assets/images/logos/certificados/Edificabilidad.png";
import NormasEdificabilidadImg from "../../../../src/assets/images/logos/certificados/Normas_Edificabilidad.png";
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
  normas: {
    marginTop: -10,
    width: "100%",
    display: "flex",
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
  },
});

export const InvoiceEdificabilidadOldPDF = (props) => {
  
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
                        CONCEPTO EDIFICABILIDAD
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
                <Text style={styles.textBold9}>Nombre</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>
                  {`${props.nombre}`.capitalize()}
                </Text>
              </View>
              <View style={[styles.tableCell1, { borderLeft: 0 }]}>
                <Text style={styles.textBold9}>Ref. Catastral</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>{props.refCatastral}</Text>
              </View>
            </View>
            {/* Row 2 */}
            <View style={styles.tableRowp25}>
              <View style={styles.tableCell1}>
                <Text style={styles.textBold9}>CC</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>
                  {`${props.identificacion}`.capitalize()}
                </Text>
              </View>
              <View style={[styles.tableCell1, { borderLeft: 0 }]}>
                <Text style={styles.textBold9}>Barrio</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>{props.nomBarrio || "-"}</Text>
              </View>
            </View>
            {/* Row 3 */}
            <View style={styles.tableRowp25}>
              <View style={styles.tableCell1}>
                <Text style={styles.textBold9}>Direccion</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>{`${props.direccion}`}</Text>
              </View>
              <View style={[styles.tableCell1, { borderLeft: 0 }]}>
                <Text style={styles.textBold9}>Pieza Urbana</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>{props.nomPieza || "-"}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Texto 1 */}
        <View style={styles.notes_p10}>
          <Text style={styles.texto10p25}>
            La Oficina de Planeación Territorial de la Secretaría Distrital de
            Planeación informa que de conformidad con la localización
            suministrada del predio en consulta y según lo establecido por el
            Decreto No.0212 del 28 de febrero de 2014, Plan de Ordenamiento
            Territorial del Distrito de Barranquilla, en especial, lo contenido
            en los Mapas No. U-13 (Tratamientos Urbanísticos), No. U-16
            (EdificabilidadDensidades Urbanísticas) y el Anexo Norma
            Edificabilidad POT le corresponde el siguiente CONCEPTO DE
            EDIFICABILIDAD, únicamente podrá accederse a los derechos de
            desarrollo aquí señalados mediante la obtención de la licencia
            urbanística correspondiente y cumpliendo el lleno de sus requisitos.
          </Text>
          <Text style={[styles.body2]}> </Text>
        </View>

        {/* Tabla de datos */}
        <View style={styles.tableHeader}>
          {/* Row 1 */}
          <View style={styles.tableRow}>
            <View style={[styles.tableCellN]}>
              <Text style={styles.textBold9}>TRATAMIENTO URBANÍSTICO </Text>
            </View>
            <View style={styles.tableCellN}>
              <Text style={styles.textBold9}>CONSOLIDACIÓN URBANÍSTICA</Text>
            </View>
          </View>
          {/* Row 2 */}
          <View style={styles.tableRow}>
            <View style={[styles.tableCellN]}>
              <Text style={[styles.textBold9]}>{`${props.tratamiento}`}</Text>
            </View>
            <View style={styles.tableCellN}>
              <Text style={[styles.textBold9]}>{`${props.nivel}`}</Text>
            </View>
          </View>
          {/* Row 3 */}
          <View style={styles.tableRow}>
            {/* <View style={[styles.tableCellN]}> */}
            <View style={[styles.tableCellN, { width: "100%" }]}>
              <Text style={[styles.textBold9, { textAlign: "center" }]}>
                NORMAS DE EDIFICABILIDAD
              </Text>
            </View>
          </View>
          {/* Row 4 */}
          <View style={styles.tableRow}>
            <View style={[styles.tableCellN, {width: '100%', padding: 0}] }>
              
              <View style={styles.normas}>
            <Image
              source={NormasEdificabilidadImg}
              style={{
                width: "1200px",
                height: "80%",
              }}
            />
          </View>
            </View>
          </View>
        </View>

        {/* Definiciones */}
        <View style={styles.notes_p10}>
          <Text style={[styles.body2]}> </Text>
          <View
            style={[
              { display: "flex", flexDirection: "column", marginTop: -15 },
              styles.texto10p0,
            ]}
          >
            <Text>DEFINICIONES</Text>
            <Text>
              Normas Urbanísticas Generales de Edificabilidad: Corresponde al
              potencial constructivo definido por el índice de construcción o la
              altura máxima expresada en pisos de conformidad con los
              tratamientos urbanísticos asignados a cada sector. La
              edificabilidad será la resultante del cumplimento de las
              condiciones volumétricas definidas en el Decreto 0212 de 2014 y
              los estándares de habitabilidad. Edificabilidad Básica:
              Corresponde a los metros cuadrados correspondientes al área que no
              es objeto de compensación ni cobro, deconformidad con lo señalado
              en el artículo 352 del decreto 0212/14.Edificabilidad Máxima:
              Corresponde al número de pisos a desarrollar en el proyecto
              específico expresado en metros cuadrados, deconformidad con lo
              señalado en las tablas de edificabilidad del tratamiento
              correspondiente. A la edificabilidad máxima podrá
              accedersemediante la compensación para suelo y construcción de
              espacio público y para infraestructura vial de la edificabilidad
              adicional, deconformidad con lo señalado en el artículo 352,
              decreto 0212/14.La Edificabilidad Básica, la Edificabilidad Máxima
              y la Edificabilidad Adicional se estima con base en las
              directrices para el cálculo de laedificabilidad señalada en el
              artículo 7 del decreto 0638 del 24 de septiembre de 2014,
              publicado en la Gaceta Distrital 400- 7 del 26 deseptiembre de
              2014.Densidad: Corresponde al número de unidades de vivienda que
              se puede desarrollar en un predio. Aplica para los proyectos
              dondeexista el uso residencial y se determina multiplicando la
              densidad señalada, de acuerdo al tratamiento, por el área total
              del predio, deconformidad con lo señalado en el artículo 353 del
              decreto 0212 de 2014.El proyecto deberá desarrollarse con el
              cumplimiento de las normas urbanísticas y de edificación adoptadas
              en el Plan de
            </Text>
          </View>
          {/* Imagen edificabilidad */}
          <View style={styles.normas}>
            <Image
              source={EdificabilidadImg}
              style={{
                width: "1200px",
                height: "80%",
              }}
            />
          </View>
        </View>

        {/* Notas */}
        <View style={styles.notes_p10} break>
          <Text style={[styles.body2]}> </Text>
          <View
            style={[
              { display: "flex", flexDirection: "column", marginTop: -15 },
              styles.texto10p0,
            ]}
          >
            <Text>OBSERVACIONES GENERALES: </Text>
            <Text>
              (1) El área destinada a uso de estacionamiento no será
              contabilizada dentro del Área Total Construida (ATC).
            </Text>
            <Text>
              (2) En caso dado de que se proponga patio de ventilación, la
              dimensión mínima de uno de sus lados debe tener el aislamiento
              lateral mínimo exigido de la altura de la edificación.
            </Text>
            <Text>
              (3) En cuanto a las fracciones decimales se deberá aproximar por
              exceso o por defecto según sea el caso al número entero anterior o
              posterior.
            </Text>
            <Text>
              (4) La ocupación máxima permitida será la resultante de aplicar
              los aislamientos requeridos de acuerdo a la altura permitida en el
              predio, a excepción de los tratamientos y modalidades en las que
              se señale en forma específica.
            </Text>
            <Text>
              (5) La densidad aplica para los proyectos donde exista el uso
              residencial y se determina multiplicando la densidad permitida, de
              acuerdo con el tratamiento, por el área total del predio. El valor
              resultante corresponde al número de unidades habitacionales
              máximas que se pueden desarrollar.
            </Text>
            
            <Text>
              (6) Si no se requiere utilizar la altura máxima permitida según el
              nivel de tratamiento en el que se encuentre el predio, podrá
              utilizar altura inferior junto con los aislamientos y patios que
              le correspondan a dicha altura, en forma proporcional.
            </Text>
            <Text>
              (7) En todos los casos se seguirán las reglas de adosamiento y
              paramento señaladas en el Estatuto Urbanístico, en especial, el
              artículo 505 del decreto 0212 de 2014.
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
