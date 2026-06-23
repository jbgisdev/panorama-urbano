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
import { getNameByDomain, getNameByDomainByLayerUrl } from "../../../global/utils/getNameByDomain";
import { constans } from "../../../global";
import { formatearDireccion } from "../../../global/utils/formatDireccion";

const COL1_WIDTH = 40;
const COLN_WIDTH = (100 - COL1_WIDTH) / 2;
const BORDER_COLOR = "#000";
const BORDER_STYLE = "solid";
//const HREF = window.location.href;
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

export const InvoiceInundacionPDF = (props) => {


  return (
    /*    <div style={{ width: "100%", height: "99vh" }}>
         {" "}
         <PDFViewer height={"100%"} width={"100%"}> */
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
                        CERTIFICADO DE AMENAZA
                      </Text>
                      <Text style={styles.tableCellHeaderCenter}>
                        NATURAL POR INUNDACIÓN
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
                            {props._consecutivo_inundacion}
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
                            {/* {moment().format("DD-MM-YYYY hh:mm:ss")} */}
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
                  {/* {props._nombre.toUpperCase()} */}
                </Text>
              </View>
              <View style={[styles.tableCell1, { borderLeft: 0 }]}>
                <Text style={styles.textBold9}>Identificación</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>
                  {props._numeroIdentificacion}
                  {/* {props._numeroIdentificacion} */}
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
                <Text style={[styles.textBold9]}>{`${props._direccion}`.capitalize()}</Text>
              </View>
              <View style={[styles.tableCell1, { borderLeft: 0 }]}>
                <Text style={styles.textBold9}>Correo Electrónico</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>
                  {props._correo}
                  {/* {props.p_correo || "-" } */}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.notes_p10}>
          <Text style={styles.texto10p25}>
            La Oficina de Planeación Territorial de la Secretaría Distrital de Planeación, en ejercicio de la función señalada en el
            artículo 84 del Decreto Acordal 0801 de 2020, a saber, la de implementar la normativa urbanística del Plan de
            Ordenamiento Territorial y sus instrumentos de planificación, y en consideración de lo establecido en el Decreto  0893 
            de 2024, le informa que, conforme a la información gráfica y alfanumérica de la base de datos de nomenclaturas de
            la Secretaría Distrital de Planeación del Distrito de Barranquilla, y específicamente el Mapa U-11 “Amenaza natural
            por inundación”, que forma parte integral del mismo en el que se identifica las áreas geográficas expuestas a zonas
            de inundación, el predio que se identifica a continuación:
          </Text>
          <Text style={[styles.body2]}> </Text>
        </View>
        <View style={styles.container}>
          {/* <View style={[styles.tableCell1, styles.map]}>
                   <Image
                       //source={props._salida_grafica_base64}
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
                    {/* { props._referencia } */}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>DIRECCIÓN</Text>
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
                  <Text style={styles.textBold9}>BARRIO</Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {`${props._predio.data._barrio}`.capitalize()}
                    {/* { props._barrio } */}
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
                    {/* {(props.p_nom_pieza || "").toUpperCase()} */}
                  </Text>
                </View>
              </View>
              <Text
                style={[
                  styles.textBold10,
                  { padding: "15px 0px", textAlign: "center" },
                ]}
              >
                Se encuentra en:
              </Text>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>
                    ZONA DE AMENAZA POR INUNDACION
                  </Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {/* {props._predio.data._inundacion[0].attributes.Nivel_Amenaza} */}
                    {`${props.amenaza}`.capitalize()}
                    {/* {props._direccion.toUpperCase()} */}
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
              1. De conformidad con lo señalado en el artículo 17 del Acuerdo 033 de 1989, a todo predio
              se le asignará una identificación conformada por dos partes: la primera será el número
              de la vía sobre la cual se encuentra el predio; la segunda o número de la placa, contendrá dos
              guarismos separados por un guion. El primero será el número de la calle o carrera de menor
              numeración perpendicular a la vía donde está ubicado el predio. El segundo corresponderá a la
              distancia en metros entre la esquina que da sobre la vía de menor denominación y el acceso
              principal del predio.
            </Text>
            <Text>
              2. Este documento no constituye ni reemplaza cualquier documento de propiedad, licencia urbanística,
              concepto de uso del suelo, concepto de norma o similares, ni determina línea de propiedad, cabidas y/o
              linderos del predio. No otorga derechos ni obligaciones a su peticionario ni modifica los derechos conferidos
              mediante licencias que estén vigentes o hayan sido ejecutoriadas, ni autoriza ningún tipo de intervención.
              No consolida situaciones particulares o concretas.
            </Text>
            <Text>
              3. Esta información únicamente aplica de acuerdo con las áreas o cabidas y linderos prediales señalados
              en la base de datos alfanumérica  y gráfica que reposa en la base de datos de la Gerencia de Gestión Catastral,
              Gestor y autoridad Oficial de la información cartográfica y catastral del Distrito de Barranquilla, cumpliendo las
              especificaciones técnicas de referencia establecidas por el Instituto Geográfico Agustín Codazzi - IGAC, que tienen
              que considerar los productos de la cartografía básica oficial de Colombia, es decir, ortoimágenes, modelos digitales
              de terreno y bases de datos cartográficas. Cualquier modificación realizada en fecha posterior a la emisión de este reporte,
              puede variar la información aplicable, aún cuando conserve la misma nomenclatura, dirección o matrícula inmobiliaria.
            </Text>
            {props._predio.data._arcillaExpansiva.length > 0 && (
              <Text>
                4. De acuerdo con el informe unificado (anexo 1) del Decreto
                0893 de 2024, el predio mencionado se ubica en áreas con
                arcillas expansivas. Por esta razón, es fundamental seguir las
                recomendaciones establecidas por la normativa técnica vigente
              </Text>
            )}
            <Text>
              {props._predio.data._arcillaExpansiva.length > 0 ? "5" : "4"}{" "}
              Frente a las diferencias que pudieran existir entre lo estipulado
              en el presente documento y lo adoptado en el Decreto 0212 del 2014
              (POT) y las demás normas que lo regulen y lo complementen,
              prevalecerá la información de éstos actos administrativos sobre lo
              consignado en el presente documento.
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
                source={props._qr_base64_inundacion}
                style={styles.brand}
              />
            </View>
          </View>

          <Text style={[styles.body2]}> </Text>
          <Text style={styles.texto6p25}>
            Nota: Para validar la autenticidad de este documento se debe
            consultar en la Oficina de Planeación Territorial de la
            Secretaria Distrital de Planeación y/o en la página web <br />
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
    /* </PDFViewer>
  </div> */
  );
};

/* InvoiceRemocionPDF.propTypes = {
  invoice: PropTypes.object.isRequired,
};
 */
