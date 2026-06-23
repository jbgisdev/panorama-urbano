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

export const InvoiceAlineamientoOldPDF = (props) => {
  

  const tableData = [
    {
      via: props.nomVia,
      perfil: props.nomPerfil,
      jerarquia: props.jerarquia,
      lbLc: props.lbLc,
    },
    {
      via: props.nomVia_2,
      perfil: props.nomPerfil,
      jerarquia: props.jerarquia,
      lbLc: props.lbLc2,
    },
    {
      via: props.nomVia_3,
      perfil: props.nomPerfil,
      jerarquia: props.jerarquia,
      lbLc: props.lbLc3,
    },
    {
      via: props.nomVia_4,
      perfil: props.nomPerfil,
      jerarquia: props.jerarquia,
      lbLc: props.lbLc4,
    },
  ];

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
                        CERTIFICADO DE ALINEAMIENTO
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
                <Text style={[styles.textBold9]}>
                  08001{props.refCatastral}
                </Text>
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
            {/* Row 4 */}
            <View style={styles.tableRowp25}>
              <View style={styles.tableCell1}>
                <Text style={styles.textBold9}>Tratamiento Urbanistico</Text>
              </View>
              <View style={styles.tableCellN}>
                <Text style={[styles.textBold9]}>
                  {`${props.tratamiento}`.capitalize()}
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
            La Oficina de Planeación Desarrollo Territorial de la Secretaría
            Distrital de Planeación informa que teniendo en cuenta la
            localización suministrada para el predio de consulta y según lo
            establecido por el artículo 509 del Decreto No.0212 del 28 de
            Febrero de 2014, Plan de Ordenamiento Territorial del Distrito de
            Barranquilla, el Decreto Reglamentario No.0823 del 14 de diciembre
            de 2015 y lo contenido en los Mapas No. U-01 (Sub-Sistema Vial
            Urbano: Jerarquía), U-03 (Sub-Sistema Vial Urbano: Perfil) y el
            Anexo No. 6 Perfiles Viales, le corresponde el siguiente
            ALINEAMIENTO:
          </Text>
          <Text style={[styles.body2]}> </Text>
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
            <Text
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              DEFINICIONES
            </Text>
            <Text>
              1. ALINEAMIENTO: Corresponde a la definición de la línea de máxima
              de construcción (LC) para los predios urbanos del Distrito de
              Barranquilla.
            </Text>
            <Text>
              2. ZONA DISTRITAL O ESPACIO PUBLICO: Corresponde al espacio entre
              línea de bordillo (LB) y línea de propiedad (LP) en el cual no se
              podrá desarrollar ningún tipo de actividad distinta al tránsito de
              peatones y bicicletas, cuando se autorice la delimitación de
              ciclo-ruta.
            </Text>
            <Text>
              3. ANTEJARDINES: Elemento constitutivo del espacio público (Art.
              5, Decreto 1504 de 1998) que es suelo de propiedad privada,
              definido como el espacio entre línea de propiedad (LP) y línea de
              construcción (LC), que hace parte integral del perfil vial.
            </Text>
            <Text>
              4.LINEA DE BORDILLO (LB): Es la línea que determina el borde final
              lateral de la calzada de las vías (vehiculares o peatonales de
              cualquier jerarquía) y la separa de la zona municipal o de espacio
              público.
            </Text>
            <Text>
              5.LÍNEA DE PROPIEDAD (LP): Es aquella que separa la zona municipal
              o espacio público del límite de la propiedad privada y se ubica de
              manera intermedia entre la línea de bordillo y la línea de
              construcción, de conformidad con el Certificado de Tradición y
              Libertad o Matrícula Inmobiliaria.
            </Text>
          </View>
        </View>

        {/* Texto 2 */}
        <View style={styles.notes_p10}>
          <Text style={styles.texto10p25}>CLASIFICACIÓN DE LA VÍA</Text>
          <Text style={styles.texto10p25}>
            Dimensión en metros lineales desde Línea de Bordillo (LB) a Línea de
            Construcción (LC)
          </Text>
          <Text style={[styles.body2]}> </Text>
        </View>

        {/* Tabla datos */}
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

                {tableData.map((td, i) => {
                  if (!td.via) {
                    return <></>;
                  } else {
                    return (
                      <View key={i} style={styles.tableRow2}>
                        <View
                          style={[
                            styles.tableColHeader,
                            styles.tableRowWithOutBorderTopRightColor,
                          ]}
                        >
                          <Text style={styles.tableCellHeader}>{td.via}</Text>
                        </View>
                        <View
                          style={[
                            styles.tableColHeader,
                            styles.tableRowWithOutBorderTopRightColor,
                          ]}
                        >
                          <Text style={styles.tableCellHeader}>
                            {td.perfil}
                          </Text>
                        </View>
                        <View
                          style={[
                            styles.tableColHeader,
                            styles.tableRowWithOutBorderTopRightColor,
                          ]}
                        >
                          <Text style={styles.tableCellHeader}>
                            {td.jerarquia}
                          </Text>
                        </View>
                        <View
                          style={[
                            styles.tableColHeader,
                            { borderTop: 0, height: 20 },
                          ]}
                        >
                          <Text style={styles.tableCellHeader}>{td.lbLc}</Text>
                        </View>
                      </View>
                    );
                  }
                })}

                
              </View>
            </View>
          </View>
        </View>

        {/* Imagen alineamiento */}
        <View style={styles.imageLbLc}>
          <Image
            source={AlineamientoImg}
            style={[styles.brand, { position: "relative", left: 150 }]}
          />
        </View>

        {/* Observaciones */}
        <View style={styles.notes_p10} break>
          <Text style={[styles.body2]}> </Text>
          <View
            style={[
              { display: "flex", flexDirection: "column", marginTop: -15 },
              styles.texto10p0,
            ]}
          >
            <Text>OBSERVACIONES</Text>
            <Text style={{ fontSize: 7 }}>
              1. Este certificado informa al interesado la definición de línea
              de construcción o alineamiento en un predio o edificación que vaya
              a ser construido o intervenido. Se expide de conformidad con el
              Decreto Nacional No. 1469 de 2010, las normas urbanísticas del
              Plan de Ordenamiento Territorial y los instrumentos que lo
              desarrollen, en especial, en el numeral 3 del artículo 2.2.6.1.3.1
              del Decreto 1077 de 2015, sin perjuicio de la obligación de
              tramitar la respectiva licencia urbanística.
            </Text>
            <Text style={{ fontSize: 7 }}>
              2. Este certificado no constituye ni reemplaza cualquier documento
              de propiedad, Licencia de Construcción, Concepto de Uso del Suelo,
              Concepto de Norma o similares, ni determina línea de propiedad,
              cabidas y/o linderos del predio. No otorga derechos ni
              obligaciones a su peticionario y no modifica los derechos
              conferidos mediante licencias que estén vigentes o hayan sido
              ejecutoriadas, ni autoriza ningún tipo de intervención. No
              consolida situaciones particulares o concretas, ni libera a las
              personas naturales o jurídicas del cumplimiento de las normas
              legales vigentes.
            </Text>
            <Text style={{ fontSize: 7 }}>
              3. Este certificado únicamente aplica de acuerdo a los límites y
              linderos prediales señalados en la base alfanumérica y grafica
              sobre la información catastral del Distrito de Barranquilla que
              reposa en los archivos de la secretaria de Planeación según
              convenio de delegación 4392 de 2016 celebrado entre el IGAC y la
              Alcaldía Distrital. Cualquier Modificación en los límites y/o
              Linderos, subdivisión y/o englobe realizada en fecha posterior,
              modifica la normatividad aplicable en dicho predio, aun cuando
              conserve la misma nomenclatura, dirección y/o matricula
              inmobiliaria.{" "}
            </Text>
            <Text style={{ fontSize: 7 }}>
              4. En el evento en que las franjas de jardín (LB-LP) y antejardín
              (LP-LC) sean superiores a las establecidas en relación con la
              dimensión en metros lineales de este certificado, prevalecerán las
              existentes en el sitio. De cualquier forma, se deberá mantener la
              línea de propiedad establecida en el Certificado de Tradición y
              Libertad de Matrícula Inmobiliaria, expedido por la Oficina de
              Registro de Instrumentos Públicos de Barranquilla y no podrán
              ocupar o extender su dominio sobre las áreas más allá de lo que se
              establece en el título de propiedad ni ocupar el espacio público.{" "}
            </Text>
            <Text style={{ fontSize: 7 }}>
              5. En los casos en los que sea exigido, se deberá mantener el
              antejardín con zonas verdes, blando, permeable y empradizado,
              permitiendo el endurecimiento únicamente de las zonas de acceso
              peatonal a las edificaciones y a los garajes o estacionamientos,
              con excepción de las zonas en las que específicamente se defina
              otra condición.{" "}
            </Text>
            <Text style={{ fontSize: 7 }}>
              6. En relación con las proyecciones de ampliación vial definidas
              en el P.O.T., se mantendrá las líneas de construcción establecidas
              en el presente alineamiento, el artículo 6 del Decreto Distrital
              No. 0823 de 2015, y, entre otros, los artículos 165 y 480 y s.s.
              del Decreto Distrital No. 0212 de 2014.{" "}
            </Text>
            <Text style={{ fontSize: 7 }}>
              7. En todos los casos, quienes ocupen y/o realicen intervenciones
              en el espacio público sin contar con la debida licencia y/o en
              contravención a ella, serán sancionados sin perjuicio de la
              obligación de restitución de los elementos que forman del espacio
              público, según los procedimientos establecidos por la Ley y en
              concordancia con lo señalado por la Constitución Política Nacional
              y las leyes y normas que reglamentan la materia.{" "}
            </Text>
            <Text style={{ fontSize: 7 }}>
              8. Este certificado electrónico expedido a través de ese servicio
              es meramente informativo, contiene información correspondiente al
              Plan de Ordenamiento Territorial, Decreto Distrital No. 0212 de
              2015 y el Decreto Reglamentario No. 0823 de 2015. Para validar la
              integridad de la información del certificado puede hacer uso del
              código de verificación que se encuentra en la parte superior del
              certificado.
            </Text>
          </View>
        </View>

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
            <Text style={styles.texto8p25}>Oficina Planeación Territorial</Text>
          </View>
        </View>

        <View fixed style={styles.footer}>
          <Image source={LogoFooterImg} />
        </View>
      </Page>
    </Document>
  );
};
