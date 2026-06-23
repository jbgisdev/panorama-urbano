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
import { formatearDireccion } from "../../../global/utils/formatDireccion";

const COL1_WIDTH = 40;
const COLN_WIDTH = (100 - COL1_WIDTH) / 2;
const BORDER_COLOR = "#000";
const BORDER_STYLE = "solid";

const HREF = window.location.href;

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#ffffff",
    padding: "20px 20px 75px",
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
    bottom: 0,
    //top: "95%",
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

const styles2 = StyleSheet.create({
  table: {
    display: "table",
    width: "100%",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "#000",
  },
  row: {
    flexDirection: "row",
    //  borderBottomWidth: 1,
    borderTopWidth: 1,
    borderColor: "#000",
  },
  cell: {
    flex: 1,
    padding: 5,
    //fontSize: 10,
    textAlign: "center",
  },
  titleRow: {
    backgroundColor: "#ddd",
    width: "100%",
    padding: 5,
    textAlign: "center",
    fontSize: 11,
    fontWeight: "bold",
  },
});

export const InvoiceActividadesPDF = (propss) => {
  const { props } = propss;
  

  const POTActividades = ({ poligono, actividades, i }) => {
    actividades.sort((a, b) => (a.GRUPO || "").localeCompare(b.GRUPO || ""));

    return (
      <>
        {/* <Text style={[styles.body2]}> </Text> */}

        <View
          /* break={i > 0} */
          key={poligono}
          style={[styles2.table, { marginTop: 10 }]}
        >
          {/* Título del polígono */}
          <View style={styles2.titleRow}>
            <Text>Poligono: {poligono}  ({props._predio.data._nombrePoligonos[poligono]})</Text>
          </View>

          {/* Encabezado de la tabla */}
          <View style={[styles.textBold9, styles2.row]}>
            {/* <Text style={styles2.cell}>ID Actividad</Text> */}
            <Text
              style={[
                styles.textBold9,
                styles2.cell,
                { textAlign: "left", flex: 2 },
              ]}
            >
              NOMBRE ACTIVIDAD
            </Text>
            <Text style={[styles.textBold9, styles2.cell]}>GRUPO</Text>
            <Text style={[styles.textBold9, styles2.cell]}>ESCALAS</Text>
          </View>

          {/* Renderizar cada actividad */}
          {actividades.map((actividad) => (
            <View
              key={actividad.ID_ACT_ECO}
              style={[styles.textBold9, styles2.row]}
            >
              {/* <Text style={styles2.cell}>{actividad.ID_ACT_ECO}</Text> */}
              <Text
                style={[
                  styles.textBold9,
                  styles2.cell,
                  { textAlign: "left", flex: 2 },
                ]}
              >
                {actividad.NOM_ACT_ECONOMICA}
              </Text>
              <Text style={[styles.textBold9, styles2.cell]}>
                {actividad.GRUPO}
              </Text>
              <Text style={[styles.textBold9, styles2.cell]}>
                {actividad.ESCALAS.map((escala) =>
                  escala.replace("Escala", "")
                ).join(", ")}
              </Text>
            </View>
          ))}
        </View>
      </>
    );
  };

  const PEPActividades = ({ poligono, actividades, i }) => {
    actividades.sort((a, b) =>
      (a.p_uso_suelo || "").localeCompare(b.p_uso_suelo || "")
    );

    return (
      <>
        <Text style={[styles.body2]}> </Text>
        <View break={i > 0} key={poligono} style={[styles2.table]}>
          {/* Título del polígono */}
          <View style={styles2.titleRow}>
            <Text>Poligono: {poligono}   ({props._predio.data._nombrePoligonos[poligono]})</Text>
          </View>

          {/* Encabezado de la tabla */}
          <View style={[styles.textBold9, styles2.row]}>
            {/* <Text style={styles2.cell}>ID Actividad</Text> */}
            <Text
              style={[
                styles.textBold9,
                styles2.cell,
                { textAlign: "left", flex: 2 },
              ]}
            >
              NOMBRE ACTIVIDAD
            </Text>
            <Text style={[styles.textBold9, styles2.cell]}>USO SUELO</Text>
          </View>

          {/* Renderizar cada actividad */}
          {actividades.map((actividad) => (
            <View
              key={actividad.p_pac_id}
              style={[styles.textBold9, styles2.row]}
            >
              {/* <Text style={styles2.cell}>{actividad.ID_ACT_ECO}</Text> */}
              <Text
                style={[
                  styles.textBold9,
                  styles2.cell,
                  { textAlign: "left", flex: 2 },
                ]}
              >
                {actividad.p_desc_actividad}
              </Text>
              <Text style={[styles.textBold9, styles2.cell]}>
                {actividad.p_uso_suelo}
              </Text>
            </View>
          ))}
        </View>
      </>
    );
  };

  const PEMPActividades = ({ poligono, actividades, i }) => {
    actividades.sort((a, b) =>
      (a.p_grupo || "").localeCompare(b.p_grupo || "")
    );

    const tieneMetro = [...actividades].some((v) => v.p_metropolitana != "-");

    return (
      <>
        
        <Text style={[styles.body2]}> </Text>
        <View break={i > 0} key={poligono} style={[styles2.table]}>
          {/* Título del polígono */}
          <View style={styles2.titleRow}>
            <Text>Poligono: {poligono}  ({props._predio.data._nombrePoligonos[poligono]})</Text>
          </View>

          {/* Encabezado de la tabla */}
          <View style={[styles.textBold9, styles2.row]}>
            {/* <Text style={styles2.cell}>ID Actividad</Text> */}
            <Text
              style={[
                styles.textBold9,
                styles2.cell,
                { textAlign: "left", flex: 2 },
              ]}
            >
              NOMBRE ACTIVIDAD
            </Text>
            <Text style={[styles.textBold9, styles2.cell]}>GRUPO</Text>
            <Text style={[styles.textBold9, styles2.cell]}>ESCALA LOCAL</Text>
            <Text style={[styles.textBold9, styles2.cell]}>ESCALAS ZONAL</Text>
            <Text style={[styles.textBold9, styles2.cell]}>
              ESCALA DISTRITAL
            </Text>
            {tieneMetro && (
              <Text style={[styles.textBold9, styles2.cell]}>
                ESCALA METROPOLITANA
              </Text>
            )}
          </View>

          {/* Renderizar cada actividad */}
          {actividades.map((actividad) => (
            <View key={actividad.p_id} style={[styles.textBold9, styles2.row]}>
              {/* <Text style={styles2.cell}>{actividad.ID_ACT_ECO}</Text> */}
              <Text
                style={[
                  styles.textBold9,
                  styles2.cell,
                  { textAlign: "left", flex: 2 },
                ]}
              >
                {actividad.p_actividad_economica}
              </Text>
              <Text style={[styles.textBold9, styles2.cell]}>
                {actividad.p_grupo}
              </Text>
              <Text style={[styles.textBold9, styles2.cell]}>
                {actividad.p_local}
              </Text>
              <Text style={[styles.textBold9, styles2.cell]}>
                {actividad.p_zonal}
              </Text>
              <Text style={[styles.textBold9, styles2.cell]}>
                {actividad.p_distrital}
              </Text>
              {tieneMetro && (
                <Text style={[styles.textBold9, styles2.cell]}>
                  {actividad.p_metropolitana}
                </Text>
              )}
            </View>
          ))}
        </View>
      </>
    );
  };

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
                        LISTADO DE ACTIVIDADES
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
                            {props._consecutivo_actividades}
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
                <Text style={[styles.textBold9]}>{props._nombre}</Text>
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
                <Text style={[styles.textBold9]}>{props._direccion}</Text>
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
        <View style={{ height: "5em" }}></View>
        <View style={{ ...styles.container }}>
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
                    {props._predio.data._poligono.join(', ')}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        <View style={{ marginTop: 1, paddingTop: 10 }}>
          <Text style={[styles.texto10p0]}>
            La Oficina de Planeación Territorial de la Secretaría Distrital de
            Planeación informa que, en consideración de la localización del
            predio objeto de su solicitud y según lo establecido en el Decreto
            0212 del 28 de febrero de 2014, por el cual se adoptó el plan de
            ordenamiento territorial del Distrito Especial, Industrial y
            Portuario de Barranquilla, en especial lo contenido en los Mapas
            U-19 - Piezas Urbanas, U-15 - Polígonos Normativos, así como en el
            Anexo 2 - Clasificación de Usos y la Tabla Normativa de Usos, los
            cuales forman parte integral del plan, son permitidas en el presente
            polígono las siguientes actividades a sus respectiva escalas:
          </Text>
        </View>

        {/* TABLA CUSTOM */}
        {/*  <View style={styles2.table}>
          
          <View style={styles2.titleRow}>
            <Text>Nom Poligono</Text>
          </View>

          
          <View style={styles2.row}>
            <Text style={styles2.cell}>ID Actividad</Text>
            <Text style={styles2.cell}>Nombre actividad</Text>
            <Text style={styles2.cell}>Grupo</Text>
            <Text style={styles2.cell}>Escalas</Text>
          </View>

                  
          <View style={styles2.row}>
            <Text style={styles2.cell}>-</Text>
            <Text style={styles2.cell}>-</Text>
            <Text style={styles2.cell}>-</Text>
            <Text style={styles2.cell}>-</Text>
          </View>
        </View> */}

        {Object.entries(props.actividades).map(([poligono, actividades], i) => (
          <>
            {props._predio.data._tipoUso == "POT" ? (
              <POTActividades
                poligono={poligono}
                actividades={actividades}
                i={i}
              />
            ) : props._predio.data._tipoUso == "PEP" ? (
              <PEPActividades
                poligono={poligono}
                actividades={actividades}
                i={i}
              />
            ) : props._predio.data._tipoUso == "PEMP" ? (
              <PEMPActividades
                poligono={poligono}
                actividades={actividades}
                i={i}
              />
            ) : (
              <></>
            )}
          </>
        ))}

        
        <Text style={[styles.body2]}> </Text>
        <Text style={[styles.body2]}> </Text>

        <View
          style={[
            { display: "flex", flexDirection: "column", marginTop: -15 },
            styles.texto10p0,
          ]}
        >
          <Text>NOTAS: </Text>
          <Text>
            NOTA 1: Este reporte de uso del suelo se expide en términos del Art.
            28 de la ley 1437 de 2011 (C.C.P.A.C.A) y de conformidad con el
            numeral l 3 del artículo2.2.6.1.3.1 del Decreto 1077 de 2015 y no
            otorga derechos ni obligaciones a su peticionario y no modifica los
            derechos conferidos mediante licencias que estén vigentes o hayan
            sido ejecutoriadas, ni autoriza ningún tipo de intervención
            diferente a lo conceptuado en el presente documento. No consolida
            situaciones particulares o concretas, ni libera a las personas
            naturales o jurídicas del cumplimiento de las normas legales
            vigentes.
          </Text>
          <Text>
            NOTA 2: El presente reporte está sujeto a la vigencia del Plan de
            Ordenamiento Territorial, Decreto 0212 de 2014 y se encuentra
            supeditado al cumplimiento de la totalidad de las normas de la
            actividad que desarrolle, so pena de las sanciones a que haya lugar
            por las autoridades competentes.
          </Text>
          <Text>
            NOTA 3: Este reporte únicamente aplica de acuerdo con los límites y
            linderos prediales señalados en la base de datos alfanumérica y
            gráfica sobre la información catastral del Distrito de Barranquilla
            que reposa en los archivos de la Secretaría de Planeación, según
            convenio de delegación 4692 de 2016
          </Text>
        </View>

        <View
          style={[
            styles.container,
            {
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 10,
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
            <Text style={styles.texto8p25}>Oficina Planeación Territorial</Text>
          </View>
          <View
            style={[
              styles.tableCell1,
              { position: "relative", width: "98px", height: "93px" },
            ]}
          >
            <Image source={props._qr_base64_actividades} style={styles.brand} />
          </View>
        </View>
        <Text style={[styles.body2]}> </Text>
        <Text style={styles.texto6p25}>
          Nota: Para validar la autenticidad de este documento se debe consultar
          en la Oficina de Planeación Territorial de la Secretaria Distrital de
          Planeación y/o en la página web <br />
        </Text>
        <Text style={styles.texto6p25}>
          {HREF}
          /Validar/Documento
        </Text>

        <View fixed style={[styles.footer]}>
          <Image source={LogoFooterImg} />
        </View>
      </Page>
    </Document>
  );
};
