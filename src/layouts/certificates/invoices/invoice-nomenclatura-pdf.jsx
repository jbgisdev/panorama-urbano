import PropTypes from "prop-types";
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
import { constans } from "../../../global";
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
  textBold10: {
    fontSize: 10,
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
    height: "138px",
    maxHeight: "138px",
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
  tableCellHeader: {
    fontSize: 8,
    fontWeight: "bold",
    textAlign: "center",
    paddingTop: 5,
  },
  tableCell: {
    margin: 5,
    fontSize: 8,
    textAlign: "center",
  },
  tableCells: {
    padding: 6,
    width: "60%",
    borderWidth: 1,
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

export const InvoiceNomenclaturaPDF = (props) => {
  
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
                        CERTIFICADO DE NOMENCLATURA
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
                            {props._consecutivo_nomenclatura}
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
            La Oficina de Planeación Territorial de la Secretaría Distrital de Planeación, en ejercicio
            de la función señalada en el artículo 84 del Decreto Acordal 0801 de 2020, a saber, la de
            dirigir los procesos de asignación y actualización de la nomenclatura de la ciudad, en
            concordancia con el artículo 39 del Acuerdo 006 del 2024, le informa que, conforme a la
            información gráfica y alfanumérica de la base de datos de nomenclaturas de la Secretaría
            Distrital de Planeación del Distrito de Barranquilla, y teniendo en cuenta la información
            geográfica de la base catastral del Distrito, al predio que se identifica a continuación:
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
              <Text
                style={[
                  styles.textBold10,
                  { padding: "15px 0px", textAlign: "center" },
                ]}
              >
                Le corresponde la siguiente nomenclatura domiciliaria:
              </Text>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>NOMENCLATURA</Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {
                      formatearDireccion(props._predio.data._nomenclatura[0].attributes[`${constans.Nomenclatura_nomenclatura}`])
                    }
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        <Text style={[styles.body2]}> </Text>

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
              1. El presente certificado tiene asidero jurídico por el numeral 7 del artículo 2.3.2.2.3.95. del
              Decreto 1077 del 2015 (Por medio del cual se expide el Decreto Único Reglamentario del Sector
              Vivienda, Ciudad y Territorio), el cual establece lo siguiente: “Obligaciones de los municipios
              y distritos. Los municipios y distritos en ejercicios de sus funciones deberán: … 7. Establecer en
              el municipio o distrito una nomenclatura alfanumérica precisa, que permita individualizar cada predio…”
              {" "}
            </Text>
            <Text>
              {" "}
              2. Teniendo en cuenta lo establecido en el artículo 39 del Acuerdo 006 de 2024 (por el cual se
              adopta el Plan de Desarrollo Territorial Barranquilla a Otro Nivel 2024-2027), el Concejo Distrital
              de Barranquilla otorgó a la Oficina de Planeación Territorial, adscrita a la Secretaría Distrital de
              la Alcaldía de Barranquilla, la facultad de determinar y reglamentar todos los procesos de asignación,
              revisión adición y corrección de la nomenclatura vial y domiciliaria de la ciudad.
            </Text>
            <Text>
              3. De no contar el predio objeto de solicitud con una nomenclatura domiciliaría formal o con la estructura
              establecida por el manual de nomenclatura domiciliaria adoptado por la Resolución 202 del 11 de diciembre
              de 2024, deberá proceder a solicitar la asignación de la nomenclatura domiciliaria a la Secretaría Distrital
              de Planeación.
            </Text>
            <Text>
              4. Este documento no constituye ni reemplaza cualquier documento de propiedad, licencia urbanística,
              concepto de uso del suelo, concepto de norma o similares, ni determina línea de propiedad, cabidas y/o
              linderos del predio. No otorga derechos ni obligaciones a su peticionario ni modifica los derechos
              conferidos mediante licencias que estén vigentes o hayan sido ejecutoriadas, ni autoriza ningún tipo
              de intervención. No consolida situaciones particulares o concretas.
            </Text>
            <Text>
              5. Esta información únicamente aplica de acuerdo con las áreas o cabidas y linderos prediales señalados
              en la base de datos alfanumérica y gráfica que reposa en la base de datos de la Gerencia de Gestión
              Catastral, Gestor y autoridad Oficial de la información cartográfica y catastral del Distrito de
              Barranquilla, cumpliendo las especificaciones técnicas de referencia establecidas por el Instituto
              Geográfico Agustín Codazzi - IGAC, que tienen que considerar los productos de la cartografía básica
              oficial de Colombia, es decir, ortoimágenes, modelos digitales de terreno y bases de datos cartográficas.
              Cualquier modificación realizada en fecha posterior a la emisión de este reporte, puede variar la información
              aplicable, aun cuando conserve la misma nomenclatura, dirección o matrícula inmobiliaria.
            </Text>
          </View>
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
              <Image
                source={props._qr_base64_nomenclatura}
                style={styles.brand}
              />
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

InvoiceNomenclaturaPDF.propTypes = {
  invoice: PropTypes.object.isRequired,
};
