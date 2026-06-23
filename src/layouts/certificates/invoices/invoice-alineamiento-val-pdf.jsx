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
import AlineamientoImg from "../../../../src/assets/images/logos/certificados/alineamiento.jpg";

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
});

export const InvoiceAlineamientoPDF = (props) => {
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
                        REPORTE ALINEAMIENTO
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
                            {props.fecha_creacion + "\n"}
                            {/* {moment().format('DD-MM-YYYY')} */}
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
                  {`${props.nombre}`.capitalize()}
                </Text>
              </View>
              <View style={[styles.tableCell1, { borderLeft: 0 }]}>
                <Text style={styles.textBold9}>Identificación</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>{props.identificacion}</Text>
              </View>
            </View>

            <View style={styles.tableRowp25}>
              <View style={styles.tableCell1}>
                <Text style={styles.textBold9}>Dirección del Solicitante</Text>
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
        {/* { </View> } */}

        <View style={styles.notes_p10}>
          <Text style={styles.texto10p25}>
            La Oficina de Planeación Territorial de la Secretaría Distrital de
            Planeación le informa que, de acuerdo con lo establecido en el plan
            de ordenamiento territorial del Distrito Especial, Industrial y
            Portuario de Barranquilla, adoptado mediante Decreto 0212 de 2014,
            en especial lo señalado en su artículo 509 y los planos No. U-01
            (Sub-Sistema Vial Urbano: Jerarquía), U-03 (Sub-Sistema Vial Urbano:
            Perfil) y el Anexo No. 6 perfiles Viales, así como con lo dispuesto
            en Decreto No. 0823 de 2015, y teniendo en cuenta la información
            geográfica de la base catastral del Distrito, al predio que se
            identifica a continuación le corresponde el siguiente ALINEAMIENTO:
          </Text>
          <Text style={[styles.body2]}> </Text>
        </View>
        <View style={styles.container}>
          {/*   {
            <View style={[styles.tableCell1, styles.map]}>
              <Image
                source={
                  props._salida_grafica_base64 ||
                  'https://t3.ftcdn.net/jpg/03/45/05/92/360_F_345059232_CPieT8RIWOUk4JqBkkWkIETYAkmz2b75.jpg'
                }
                style={styles.brand}
              />
            </View>
          } */}
          <View style={styles.tableThird}>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>
                    DIRECCIÓN PREDIO CONSULTADO
                  </Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>{props.nomenclatura}</Text>
                </View>
              </View>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>REFERENCIA CATASTRAL </Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>{props.refCatastral}</Text>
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
                  <Text style={styles.textBold9}>PIEZA URBANA</Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {`${props.nomPieza}`.capitalize()}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>ÁREA DE ACTIVIDAD</Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {`${props.curaduria}`.capitalize()}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>TRATAMIENTO URBANÍSTICO</Text>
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
        <Text style={[styles.body2, { marginTop: 5 }]}>
          {" "}
          Dimensión en metros lineales desde Línea de Bordillo (LB) a Línea de
          Construcción (LC){" "}
        </Text>

        <View style={[{ width: "100%" }]}>
          <View style={[{ width: "100%" }]}>
            <View style={styles.tableRow2}>
              <View style={[styles.tableCell4, { width: "100%" }]}>
                <View style={styles.tableRow2}>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderRight,
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>NOMBRE VÍA</Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderRight,
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>NOMBRE PERFIL </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderRight,
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>JERARQUÍA </Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>LB LC</Text>
                  </View>
                </View>

                {props.alineamientoData.map((row, index) => (
                  <>
                    <View style={styles.tableRow2} key={index}>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>{row[0]}</Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>{row[1]}</Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          styles.tableRowWithOutBorderTopRightColor,
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>-</Text>
                      </View>
                      <View
                        style={[
                          styles.tableColHeader,
                          { borderTop: 0, height: 20 },
                        ]}
                      >
                        <Text style={styles.tableCellHeader}>{row[2]}</Text>
                      </View>
                    </View>
                  </>
                ))}

                {/*   <View style={styles.tableRow2}>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props.nomVia || "-"}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props.nomPerfil || "-"}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      styles.tableRowWithOutBorderTopRightColor,
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props.jerarquia || "Local"}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.tableColHeader,
                      { borderTop: 0, height: 20 },
                    ]}
                  >
                    <Text style={styles.tableCellHeader}>
                      {props.lbLc || "-"}
                    </Text>
                  </View>
                </View>
                {props._alineamiento && props._alineamiento[1] && (
                  <View style={styles.tableRow2}>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>{ }</Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>{ }</Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>{ }</Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        { borderTop: 0, height: 20 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>{ }</Text>
                    </View>
                  </View>
                )}
                {props._alineamiento && props._alineamiento[2] && (
                  <View style={styles.tableRow2}>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>{ }</Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>{ }</Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        styles.tableRowWithOutBorderTopRightColor,
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>{ }</Text>
                    </View>
                    <View
                      style={[
                        styles.tableColHeader,
                        { borderTop: 0, height: 20 },
                      ]}
                    >
                      <Text style={styles.tableCellHeader}>{ }</Text>
                    </View>
                  </View>
                )} */}
              </View>
            </View>
          </View>
        </View>
        <View style={styles.imageLbLc}>
          <Image
            source={AlineamientoImg}
            style={[styles.brand, { position: "relative", left: 150 }]}
          />
        </View>

        <View style={styles.notes_p10}>
          <Text style={[styles.body2]}> </Text>
          <Text style={[styles.texto10p0, { marginTop: -20 }]}>
            <Text style={{}}>DEFINICIONES: </Text>
          </Text>
          <View
            style={[
              { display: "flex", flexDirection: "column" },
              styles.texto10p0,
            ]}
          >
            <Text>
              {" "}
              1. ALINEAMIENTO: Corresponde a la definición de la línea de máxima
              de construcción (LC) para los predios urbanos del Distrito{" "}
              <text break></text> de Barranquilla.
            </Text>
            <Text>
              {" "}
              2. ZONA DISTRITAL O ESPACIO PUBLICO: Corresponde al espacio entre
              línea de bordillo (LB) y línea de propiedad (LP) en el cual no se
              podrá desarrollar ningún tipo de actividad distinta al tránsito de
              peatones y bicicletas, cuando se autorice la delimitación de
              ciclo-ruta.{" "}
            </Text>
            <Text>
              {" "}
              3. ANTEJARDINES: Elemento constitutivo del espacio público (Art.
              5, Decreto 1504 de 1998) que es suelo de propiedad privada,
              definido como el espacio entre línea de propiedad (LP) y línea de
              construcción (LC), que hace parte integral del perfil vial.{" "}
            </Text>
            {props.alineamientoData.length > 2 && (
              <View style={{ height: "60px" }}></View>
            )}
            <Text>
              {" "}
              4. LINEA DE BORDILLO (LB): Es la línea que determina el borde
              final lateral de la calzada de las vías (vehiculares o peatonales
              de cualquier jerarquía) y la separa de la zona municipal o de
              espacio público.{" "}
            </Text>
            <Text>
              {" "}
              <break></break>5. LÍNEA DE PROPIEDAD (LP): Es aquella que separa
              la zona municipal o espacio público del límite de la propiedad
              privada y se ubica de manera intermedia entre la línea de bordillo
              y la línea de construcción, de conformidad con el Certificado de
              Tradición y Libertad o línea de Matrícula Inmobiliaria.
            </Text>
          </View>

          <Text style={[styles.body2]}> </Text>

          <View
            style={[
              { display: "flex", flexDirection: "column" },
              styles.texto10p0,
            ]}
          >
            <Text break style={{ marginTop: 2, fontSize: 8 }}>
              OBSERVACIONES:{" "}
            </Text>
            <Text>
              {" "}
              1. Este documento no constituye ni reemplaza cualquier documento
              de propiedad, licencia urbanística, concepto de uso del suelo,
              concepto de norma o similares, ni determina línea de propiedad,
              cabidas y/o linderos del predio. No otorga derechos ni
              obligaciones a su peticionario ni modifica los derechos conferidos
              mediante licencias que estén vigentes o hayan sido ejecutoriadas,
              ni autoriza ningún tipo de intervención. No consolida situaciones
              particulares o concretas
            </Text>
            <Text>
              {" "}
              2. Esta información únicamente aplica de acuerdo con las áreas o
              cabidas y linderos prediales señalados en la base de datos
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
            <Text>
              {" "}
              3. En el evento en que las franjas de jardín (LB-LP) y antejardín
              (LP-LC) sean superiores a las establecidas en relación con la
              dimensión en metros lineales de este certificado, prevalecerán las
              existentes en el sitio. De cualquier forma, se deberá mantener la
              línea de propiedad establecida en los instrumentos inscritos en el
              respectivo folio de matrícula inmobiliaria, en todo caso no se
              podrá ocupar o extender el dominio sobre las áreas más allá de lo
              que se establece en el título ni ocupar el espacio público.{" "}
            </Text>
            <Text>
              {" "}
              4. Se deberá mantener el antejardín con zonas verdes, blando,
              permeable y empradizado, permitiendo el endurecimiento únicamente
              de las zonas de acceso peatonal a las edificaciones y a los
              garajes o estacionamientos, con excepción de las zonas en las que
              específicamente se defina otra condición.
            </Text>
            <Text>
              {" "}
              5. En relación con las proyecciones de ampliación vial definidas
              en el plan de ordenamiento territorial, se mantendrán las líneas
              <text break></text> de construcción establecidas en el presente
              alineamiento, el artículo 6 del Decreto Distrital No. 0823de 2015,
              y, entre otros, los artículos 165 y 480 y s.s. del Decreto
              Distrital No. 0212 de 2014
            </Text>
            <Text>
              {" "}
              6. En todos los casos, quienes ocupen y/o realicen intervenciones
              en el espacio público sin contar con la debida licencia y/o en
              contravención a ella, deberán restituir los elementos que forman
              del espacio público, según los procedimientos establecidos por la
              Ley y en concordancia con lo señalado por la Constitución Política
              Nacional y las leyes y normas que reglamentan la materia.
            </Text>
            <Text>
              {" "}
              7. Este reporte electrónico expedido a través de ese servicio es
              meramente informativo, contiene información correspondiente al
              Plan de Ordenamiento Territorial, Decreto Distrital No. 0212 de
              2015 y el Decreto Reglamentario No. 0823 de 2015. Para validar la
              integridad de la información del certificado puede hacer uso del
              código de verificación que se encuentra en la parte superior del
              certificado.
            </Text>
            <Text>
              {" "}
              8. En caso de que el presente reporte presente diferencia con la
              cartografía oficial del plan de ordenamiento y sus decretos
              reglamentarios, prevalecerá lo estipulado en este último y sus
              actos reglamentarios.
            </Text>
            <Text>
              {" "}
              9. Frente a las diferencias que pudieran existir entre lo
              estipulado en el presente documento y lo adoptado en el Decreto
              0212 del 2014 (POT) y las demás normas que lo regulen y lo
              complementen, prevalecerá la información de éstos actos
              administrativos sobre lo consignado en el presente documento
            </Text>
            <Text>
              {" "}
              10. Para el caso de los predios con frente a vías proyectadas en
              el Decreto 0212 del 2014 (POT) o ampliaciones de vías señaladas en
              su Programa de Ejecución, así como aquellos predios con frente a
              vía canal, deberán cumplir con lo estipulado en el Decreto 0823
              del 2015 y las demás normas que lo regulen y lo complementen.
            </Text>
          </View>

          <Text style={[styles.body2, { minHeight: 100 }]}> </Text>
          <View
            style={[
              styles.container,
              {
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: -70,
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
          <Text style={styles.texto6p25}>{props.HREF}</Text>
        </View>

        <View fixed style={styles.footer}>
          <Image source={LogoFooterImg} />
        </View>
      </Page>
    </Document>
  );
};

InvoiceAlineamientoPDF.propTypes = {
  invoice: PropTypes.object.isRequired,
};
