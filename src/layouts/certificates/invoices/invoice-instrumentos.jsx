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
  company: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 32,
  },
  items: {
    marginTop: 3,
  },
  notes_p10: {
    marginTop: 10,
  },
  map: {
    height: "223px",
    maxHeight: "223px",
    width: "60%",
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
  tableCell1: {
    padding: 6,
    width: "40%",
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
  tableCol1: {
    width: COL1_WIDTH + "%",
    borderStyle: BORDER_STYLE,
    borderColor: BORDER_COLOR,
    borderWidth: 1,
  },
  tableCells: {
    padding: 6,
    width: "60%",
    borderWidth: 1,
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

export const InvoiceInstrumentosPDF = (props) => {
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
                          { paddingTop: 2 },
                        ]}
                      >
                        REPORTE DE
                      </Text>
                      <Text style={[styles.tableCellHeaderCenter]}>
                        INSTRUMENTOS DE
                      </Text>
                      <Text style={[styles.tableCellHeaderCenter]}>
                        PLANIFICACIÓN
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
                            {props._consecutivo_instrumentos}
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
        {/* </View> */}

        <View style={styles.notes_p10}>
          <Text style={styles.texto10p25}>
            La Oficina de Planeación Territorial de la Secretaría Distrital de
            Planeación informa que, en consideración de la localización del
            predio objeto de la consulta y según lo establecido en el título IV
            “Instrumentos del modelo de ordenamiento”, Capítulo 1 “Instrumentos
            de planificación” del Decreto 0212 del 2014, por el cual se adopta
            el plan de ordenamiento territorial del Distrito Especial,
            Industrial y Portuario de Barranquilla y su cartografía temática,
            especialmente el mapa G-09 - Instrumentos de planificación del
            suelo, y teniendo en cuenta la información geográfica de la base
            catastral del Distrito, el predio objeto de la consulta se localiza
            dentro de área sujeta a los parámetros establecidos en el (los)
            siguiente (s) instrumento (s) de planificación:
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
                    {formatearDireccion(`${props._predio.data._direccion}`.capitalize())}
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
                  <Text style={styles.textBold9}>
                    CLASIFICACIÓN DE SUELO POT
                  </Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {props._predio.data._clasificacion.length > 0
                      ? `${props._predio.data._clasificacion[0].attributes.clasificac}` /* `${props._predio.data._clasificacion[0].attributes[`${constans.Instrumentos_clasificacionPop}`]}`.capitalize() */
                      : "-"}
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
                    {`${props._predio.data._nivelTratamiento}`.capitalize() ||
                      "-"}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>
                    INSTRUMENTO DE PLANIFICACIÓN
                  </Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {`${props._predio.data._instrumentos[0].attributes.tipo}`.capitalize()}
                    {props._predio.data._planesParciales.length > 0 &&
                      `, ${props._predio.data._planesParciales[0].attributes.USO_PRINCI}`}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>
                    NOMBRE DEL INSTRUMENTO DE PLANIFICACIÓN
                  </Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {`${props._predio.data._instrumentos[0].attributes.nombre}`}

                    {props._predio.data._planesParciales.length > 0 &&
                      `, ${props._predio.data._planesParciales[0].attributes.NAME_PLAN}`}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.tableHeader}>
              <View style={styles.tableRow}>
                <View style={[styles.tableCells]}>
                  <Text style={styles.textBold9}>
                    ACTO ADMINISTRATIVO QUE LO ADOPTA
                  </Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {props._predio.data._instrumentos[0].attributes.decre_adop}
                    {props._predio.data._planesParciales.length > 0 &&
                      `, ${props._predio.data._planesParciales[0].attributes.Acto_Admin.split(
                        "D"
                      )
                        .splice(1)
                        .map((p) => `D${p}`.trim())
                        .join(", ")
                        .capitalize()}`}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.notes_p10}>
          <Text style={[styles.body2]}> </Text>
          <Text style={styles.texto10p0}>
            <Text> DEFINICIONES: </Text>
          </Text>
          <View
            style={[
              { display: "flex", flexDirection: "column" },
              styles.texto10p0,
            ]}
          >
            <Text>
              {" "}
              1. INSTRUMENTO DE PLANIFICACIÓN: Son herramientas que permiten
              concretar y materializar la planeación del desarrollo territorial
              y su ordenamiento, la preservación ambiental en las distintas
              escalas territoriales y las políticas de aprovechamiento y
              protección del uso del suelo del territorio ya sea urbano o rural.
            </Text>
            <Text>
              {" "}
              2. PLAN PARCIAL: Es el instrumento mediante el cual se desarrollan
              y complementan las disposiciones de los planes de ordenamiento
              territorial, para áreas determinadas del suelo urbano y para las
              áreas incluidas en el suelo de expansión urbana, además de las que
              deban desarrollarse mediante unidades de actuación urbanística,
              macroproyectos u otras operaciones urbanas especiales, de acuerdo
              con las autorizaciones emanadas de las normas urbanísticas
              generales, en los términos previstos en la Ley 388 de 1997.
              Mediante el plan parcial se establecerá el aprovechamiento de los
              espacios privados, con la asignación de sus usos específicos,
              intensidades de uso y edificabilidad, así como las obligaciones de
              cesión y construcción y dotación de equipamientos, espacios y
              servicios públicos, que permitirán la ejecución asociada de los
              proyectos específicos de urbanización y construcción de los
              terrenos incluidos en su ámbito de planificación, ya sea en suelo
              urbano o en suelo de expansión.
            </Text>
            <Text>
              {" "}
              3. MACROPROYECTOS: se encuentran definidos como el conjunto de
              acciones técnicamente definidas y evaluadas, orientadas a la
              ejecución de una operación urbana de gran escala, con capacidad de
              generar impactos en el conjunto de la estructura espacial urbana
              de orientar el crecimiento general de La ciudad.{" "}
            </Text>
            <Text>
              {" "}
              4. MACROPROYECTOS DE INTERÉS SOCIAL NACIONAL: Los macroproyectos
              son entendidos como el conjunto de decisiones administrativas y de
              actuaciones urbanísticas, definidas de común acuerdo entre el
              Gobierno Nacional y las administraciones municipales y distritales
              en el ámbito de sus respectivas competencias, para la ejecución de
              operaciones urbanas integrales de impacto municipal, metropolitano
              o regional que garanticen la habilitación de suelo para la
              construcción de vivienda y otros usos asociados a la vivienda y la
              correspondiente infraestructura de soporte para el sistema vial,
              de transporte, de servicios públicos, espacios públicos y
              equipamientos colectivos.{" "}
            </Text>
            <Text>
              {" "}
              5. OPERACIÓN ESTRATÉGICA: La Operación Estratégica es el conjunto
              de intervenciones, actuaciones urbanísticas e instrumentos de
              gestión urbana, que se consideran necesarias para fortalecer la
              estrategia de ordenamiento, en aras de alcanzar una transformación
              urbanística estructural, mejora social y desarrollo ambiental de
              una porción del territorio. Permiten la participación de los
              sectores privado y público, bajo la coordinación, orientación y
              regulación del ente público, mediante acciones simultáneas y
              articuladas de carácter urbanístico, social y económico.
            </Text>
            <Text>
              {" "}
              6. PLAN ZONAL: Son instrumentos que establecen criterios,
              lineamientos y condiciones urbanísticas y de gestión del suelo de
              áreas estratégicas de la ciudad, tales como: zonas objeto de
              operaciones estratégicas, actuaciones urbanas integrales, áreas de
              renovación urbana y/o en tratamiento de desarrollo.
            </Text>
            <Text>
              {" "}
              7. PEMP (antes PEP): Es el instrumento de gestión del patrimonio
              cultural por medio del cual se establecen las acciones necesarias
              para garantizar la protección y sostenibilidad en el tiempo de un
              bien declarado de interés cultural.
            </Text>
          </View>

          <Text style={[styles.body2]}> </Text>

          <View
            style={[
              { display: "flex", flexDirection: "column" },
              styles.texto10p0,
            ]}
          >
            <Text break style={{ fontWeight: "bold", fontSize: 8 }}>
              OBSERVACIONES:{" "}
            </Text>
            <Text>
              {" "}
              1. Esta información específica al interesado la localización del
              predio con respecto a los distintos instrumentos adoptados en el
              Distrito de Barranquilla.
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
              3. Esta información únicamente aplica de acuerdo con los límites y
              linderos prediales señalados en la base alfanumérica y grafica
              sobre la información catastral del Distrito de Barranquilla que
              reposa en la base de datos de la Gerencia de Gestión Catastral.
              Cualquier Modificación en el área o linderos que se efectúe en
              fecha posterior a la de expedición de este reporte podrá variar la
              normatividad aplicable aun cuando el predio conserve la misma
              nomenclatura, dirección o matricula inmobiliaria.
            </Text>
            <Text>
              {" "}
              4. En caso de que el presente certificado presente diferencia con
              la cartografía oficial del plan de ordenamiento y sus decretos
              reglamentarios, prevalecerá lo estipulado en este último y sus
              actos reglamentarios.
            </Text>
            <Text>
              {" "}
              5. La información suministrada en este documento está sujeta a la
              vigencia del plan de ordenamiento territorial adoptado mediante
              Decreto 0212 de 2014 o su revisión.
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
              <Image
                source={props._qr_base64_instrumentos}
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

        <View fixed style={styles.footer}>
          <Image source={LogoFooterImg} />
        </View>
      </Page>
    </Document>
  );
};

InvoiceInstrumentosPDF.propTypes = {
  invoice: PropTypes.object.isRequired,
};
