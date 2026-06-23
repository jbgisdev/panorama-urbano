import React, { useState } from "react";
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
import { constans } from "../../../global/constants/constants";
import { useEffect } from "react";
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
  text11: {
    fontSize: 11,
    fontWeight: 600,
    lineHeight: 1.6,
  },
  textBold9: {
    fontSize: 8,
    fontWeight: "bold",
  },
  textBold10: {
    fontSize: 10,
    fontWeight: "bold",
  },
  subtitle2: {
    fontSize: 10,
    fontWeight: 500,
    lineHeight: 1.57,
  },
  body2: {
    fontSize: 10,
    paddingLeft: 40,
    paddingRight: 40,
    lineHeight: 1.43,
    textAlign: "justify",
  },
  gutterBottom: {
    marginBottom: 4,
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
  references: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 32,
  },
  billing: {
    marginTop: 32,
  },
  items: {
    marginTop: 16,
  },
  container: {
    display: "flex",
    justifyContent: "space-evenly",
    flexDirection: "row",
  },
  containerFooter: {
    display: "flex",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  notes: {
    marginTop: 32,
  },
  notes_p10: {
    marginTop: 10,
  },
  map: {
    height: "135px",
    maxHeight: "135px",
    width: "60%",
  },
  table: {
    display: "flex",
    width: "auto",
    height: "100px",
  },
  tableThird: {
    display: "flex",
    marginBottom: 10,
    width: "290%",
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
    flexDirection: "row",
  },
  tableCell1: {
    padding: 6,
    width: "40%",
    borderWidth: 1,
  },
  tableCell3: {
    padding: 2,
    width: `50%`,
    borderWidth: 0,
  },
  tableCell4: {
    padding: 2,
    width: `40%`,
    borderWidth: 0,
  },
  tableCell5: {
    padding: 2,
    width: `60%`,
    borderWidth: 0,
  },
  tableCellN: {
    padding: 6,
    width: `60%`,
    marginLeft: -1,
    borderWidth: 1,
  },
  alignRight: {
    textAlign: "right",
    paddingRight: 40,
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
    paddingLeft: 25,
    paddingRight: 25,
    fontSize: 10,
    lineHeight: 1.2,
    textAlign: "justify",
    width: 602,
    marginTop: -8,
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
    marginTop: 15,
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
  tableCol1Header: {
    width: COL1_WIDTH + "%",
    borderStyle: BORDER_STYLE,
    borderColor: BORDER_COLOR,
    borderBottomColor: "#000",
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
  },
  tableCol: {
    width: COLN_WIDTH + "%",
    borderStyle: BORDER_STYLE,
    borderColor: BORDER_COLOR,
    borderWidth: 0,
    borderLeft: 1,
    borderRight: 1,
  },
  tableCellHeader: {
    fontSize: 8,
    fontWeight: "bold",
    textAlign: "center",
    paddingTop: 5,
  },
  tableCellRow: {
    margin: 2,
    fontSize: 8,
    textAlign: "center",
  },
  tableCell: {
    margin: 5,
    fontSize: 8,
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
  tableCellHeaderCenter1: {
    padding: 2,
    width: `100%`,
    borderWidth: 1,
  },
  divider: {
    borderBottom: 1,
  },
  tableCell2: {
    padding: 0,
    width: "40%",
    borderWidth: 1,
  },
  tableWithOutX: {
    padding: 0,
    width: "40%",
    borderTop: 1,
    borderBottom: 1,
  },
  tableRow1: {
    borderWidth: 0,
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
  section: {
    borderWidth: 0,
    marginTop: "5px",
  },
  contentTable: {
    display: "table",
    width: "100%",
  },
  contentTableRow: {
    alignItems: "flex-end",
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
  },
  tableColumnHeader: {
    width: "90px",
    borderBottom: 0,
    border: 1,
    borderTop: 0,
    borderRight: 0,
    alignItems: "center",
    justifyContent: "center",
    height: "auto",
    minHeight: "50px",
    padding: 6,
  },
  tableColumnConditions: {
    borderBottom: 1,
    borderTop: 1,
    borderRight: 1,
    width: "191px",
  },
  tableRowConditions: {
    borderRight: 1,
    height: "87px",
    width: "190px",
  },
  tableHeightRow: {
    width: "90px",
    borderBottom: 0,
    border: 1,
    borderTop: 0,
    borderRight: 0,
    alignItems: "center",
    justifyContent: "center",
    padding: 6,
  },
  tableColumn: {
    width: "20%",
    minHeight: "50px",
    height: "auto",
    borderStyle: "solid",
    borderBottomColor: "#000",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  cellText: {
    color: "#000",
    fontSize: 7,
    height: "auto",
    textAlign: "left",
    padding: "2px",
  },
  test: {
    position: "relative",
    top: -48,
    minHeight: "120px",
    height: "auto",
  },
  test2: {
    position: "relative",
    top: -95,
    minHeight: "120px",
    height: "auto",
  },
});

export const InvoicePempPDF = (props) => {
  // let tableHeight = 130;
  // let marginTopFooter = 300;
  // let tableColumnHeight = 195;
  // let tableConcept = 390;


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
                      { borderBottom: 0, height: "46px" },
                    ]}
                  >
                    <View style={styles.tableCellHeaderCenter}>
                      <Text style={styles.tableCellHeaderCenter}>
                        REPORTE SECTOR NORMATIVO
                      </Text>
                      <Text style={styles.tableCellHeaderCenter}>
                        PEMP PRADO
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
                        <View style={[styles.tableCell60, { height: "37px" }]}>
                          <Text style={styles.textBold9}>Versión</Text>
                        </View>
                        <View
                          style={[
                            styles.tableCellN,
                            { height: "37px", borderBottom: 0 },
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

        <View style={[styles.notes_p10]}>
          <Text
            style={[
              styles.texto10p25,
              { right: 25, position: "relative", marginBottom: 5 },
            ]}
          >
            La Oficina de Planeación Territorial de la Secretaría Distrital de
            Planeación informa que, según lo establecido en Resolución 0068 del
            24 de marzo del 2021 expedida por el Ministerio de Cultura, por la
            cual se aprobó el Plan Especial de Manejo y Protección (PEMP) del
            sector comprendido por los barrios Prado, Bellavista y una parte de
            Altos del Prado de Barranquilla y su área de influencia, y teniendo
            en cuenta la información geográfica de la base catastral del
            Distrito, el predio objeto de su solicitud tiene asignado el nivel
            de intervención y se localiza en el sector normativo que se muestra
            a continuación:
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
                  <Text style={styles.textBold9}>NIVEL DE INTERVENCIÓN</Text>
                </View>
                <View style={styles.tableCellN}>
                  <Text style={[styles.textBold9]}>
                    {`${props._predio.data._nivelTratamiento}`.capitalize()}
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
                    {[...props._predio.data._poligono].join(', ')}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
        <View style={[styles.texto10p25, { paddingLeft: 0, marginTop: 2 }]}>
          <Text>
            En este sector normativo la actividad consultada está sujeta a los
            siguientes parámetros:
          </Text>
        </View>

        <View style={styles.section}>
          <View style={styles.contentTable}>
            <View style={styles.contentTableRow}>
              <View style={[styles.tableColumnHeader, { borderTop: 1 }]}>
                <Text style={styles.cellText}>DESCRIPCIÓN DE LA</Text>
                <Text style={styles.cellText}>ACTIVIDAD ECONÓMICA</Text>
              </View>
              <View style={[styles.tableColumnHeader, { borderTop: 1 }]}>
                <Text style={styles.cellText}>CONCEPTO</Text>
                <Text style={styles.cellText}>(Tipo)</Text>
              </View>
              <View style={[styles.tableColumnHeader, { borderTop: 1 }]}>
                <Text style={styles.cellText}>ESCALA</Text>
              </View>
              <View style={[styles.tableColumnHeader, { borderTop: 1, width: '100px' }]}>
                <Text style={styles.cellText}>ÁREA MÁXIMA</Text>
                <Text style={styles.cellText}>DE CONSTRUCCIÓN</Text>
              </View>
              <View
                style={[styles.tableColumnHeader, styles.tableColumnConditions]}
              >
                <Text style={styles.cellText}>CONDICIONES</Text>
              </View>
            </View>
            <View style={[{ display: "flex", flexDirection: "row" }]}>
              <View style={[{ display: "flex", flexDirection: "column" }]}>
                <View style={[styles.tableColumnHeader, { height: "174px" }]}>
                  <Text style={styles.cellText}>{`${props._descripcionActividad}`.capitalize()}</Text>
                </View>
                <View style={[styles.tableColumnHeader, { height: `174px` }]}>
                  <Text style={styles.cellText}>{`${props._grupo}`.capitalize()}</Text>
                </View>
              </View>
              <View style={[{ display: "flex", flexDirection: "column" }]}>
                <View style={[styles.tableColumnHeader, { height: "348px" }]}>
                  <Text style={styles.cellText}>{`${props._subgrupo}`.capitalize()}</Text>
                </View>
              </View>
              <View style={[{ display: "flex", flexDirection: "column" }]}>
                <View style={[styles.tableHeightRow, { height: "87px" }]}>
                  <Text style={styles.cellText}>
                    {props._listaEscalas[0].escala}
                  </Text>
                </View>
                <View style={[styles.tableHeightRow, { height: "87px" }]}>
                  <Text style={styles.cellText}>
                    {props._listaEscalas[1].escala}
                  </Text>
                </View>
                <View style={[{ display: "flex", flexDirection: "column" }]}>
                  <View style={[styles.tableHeightRow, { height: "87px" }]}>
                    <Text style={styles.cellText}>
                      {props._listaEscalas[2].escala}
                    </Text>
                  </View>
                  <View style={[{ display: "flex", flexDirection: "column" }]}>
                    <View style={[styles.tableHeightRow, { height: "87px" }]}>
                      <Text style={styles.cellText}>
                        {props._listaEscalas[3].escala}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
              <View style={[{ display: "flex", flexDirection: "column" }]}>
                <View style={[styles.tableHeightRow, { height: "87px", width: '100px' }]}>
                  <Text style={styles.cellText}>
                    {props._listaEscalas[0].areaMax}
                  </Text>
                </View>
                <View style={[styles.tableHeightRow, { height: "87px", width: '100px' }]}>
                  <Text style={styles.cellText}>
                    {props._listaEscalas[1].areaMax}
                  </Text>
                </View>
                <View style={[{ display: "flex", flexDirection: "column" }]}>
                  <View style={[styles.tableHeightRow, { height: "87px", width: '100px' }]}>
                    <Text style={styles.cellText}>
                      {props._listaEscalas[2].areaMax}
                    </Text>
                  </View>
                </View>
                <View style={[styles.tableHeightRow, { height: "87px", width: '100px' }]}>
                  <Text style={styles.cellText}>
                    {props._listaEscalas[3].areaMax}
                  </Text>
                </View>
              </View>
              <View style={[{ display: "flex", flexDirection: "column" }]}>
                <View
                  style={[styles.tableHeightRow, styles.tableRowConditions]}
                >
                  <Text style={styles.cellText}>
                    {props._listaEscalas[0].concepto}
                  </Text>
                </View>
                <View style={[{ display: "flex", flexDirection: "column" }]}>
                  <View
                    style={[styles.tableHeightRow, styles.tableRowConditions]}
                  >
                    <Text style={styles.cellText}>
                      {props._listaEscalas[1].concepto}
                    </Text>
                  </View>
                  <View
                    style={[styles.tableHeightRow, styles.tableRowConditions]}
                  >
                    <Text style={styles.cellText}>
                      {props._listaEscalas[2].concepto}
                    </Text>
                  </View>
                  <View
                    style={[styles.tableHeightRow, styles.tableRowConditions]}
                  >
                    <Text style={styles.cellText}>
                      {props._listaEscalas[3].concepto}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        <View>
          <Text style={[styles.texto10p0]} break>
            NOTA 1: Este reporte no constituye concepto de uso de suelo del cual
            versa el numeral 3 del artículo 2.2.6.1.3.1 del Decreto 1077 de
            2015. Para obtener el concepto de uso del suelo de que trata la
            norma citada, deberá dirigir su solicitud a los curadores urbanos
            del Distrito Especial, Industrial y Portuario de Barranquilla, de
            conformidad con lo señalado en el parágrafo 4 del artículo
            2.2.6.1.3.1 del Decreto 1077 de 2015, adicionado por el artículo 30
            del Decreto 1783 de 2021. Este reporte tampoco otorga derechos ni
            obligaciones a su peticionario ni modifica los derechos conferidos
            mediante licencias vigentes a la fecha de la emisión del reporte o
            que hayan sido ejecutadas. Este reporte no autoriza ningún tipo de
            obra o intervención; no consolida situaciones particulares ni
            concretas.
          </Text>
          <Text style={[styles.body2]}> </Text>
          <Text style={styles.texto10p0}>
            NOTA 2: La presente información está sujeta a la vigencia de la
            Resolución DM 0068 del 24 de marzo del 2021 del Ministerio de
            Cultura.
          </Text>
          <Text style={[styles.body2]}> </Text>
          <Text style={styles.texto10p0}>
            NOTA 3: Esta información únicamente aplica de acuerdo con las áreas
            o cabidas y linderos prediales señalados en la base de datos
            alfanumérica y gráfica que reposa en la base de datos de la Gerencia
            de Gestión Catastral, Gestor y autoridad Oficial de la información
            cartográfica y catastral del Distrito de Barranquilla, cumpliendo
            las especificaciones técnicas de referencia establecidas por el
            Instituto Geográfico Agustín Codazzi - IGAC, que tienen que
            considerar los productos de la cartografía básica oficial de
            Colombia, es decir, ortoimágenes, modelos digitales de terreno y
            bases de datos cartográficas. Cualquier modificación realizada en
            fecha posterior a la emisión de este reporte, puede variar la
            información aplicable, aún cuando conserve la misma nomenclatura,
            dirección o matrícula inmobiliaria.
          </Text>
          <Text style={[styles.body2]}> </Text>
          <Text style={styles.texto10p0}>
            NOTA 4: El artículo 201 de la Resolución DM 0068 del 24 de marzo del
            2021 establece que: “Los usos que se desarrollan en el área afectada
            y la zona de influencia que se encuentren como prohibidos en el
            presente PEMP y que no cuenten con licencia urbanística que permita
            ese uso, tienen un plazo de 2 años a partir de la entrada en
            vigencia de la presente resolución para adecuarse al uso permitido,
            so pena de las sanciones administrativas y policivas que
            correspondan por su permanencia más allá del plazo otorgado. Los
            usos prohibidos que se estén desarrollando con fundamento en
            licencias urbanísticas debidamente ejecutadas antes de la entrada en
            vigencia de la presente resolución podrán permanecer por el término
            máximo de cinco (5) años, sujeto a la aprobación de un plan de
            mitigación por parte del Distrito de Barranquilla dentro de los dos
            primeros años, en el que se establezcan las condiciones para su
            permanencia.”
          </Text>
          <Text style={[styles.body2]}> </Text>
          <View style={[styles.container, styles.containerFooter]}>
            <View
              style={{
                flexDirection: "column",
                position: "relative",
                right: 25,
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
                { position: "relative", width: "90px", height: "86px" },
              ]}
            >
              <Image source={props._qr_base64} style={styles.brand} />
            </View>
          </View>
          <Text style={[styles.body2]}>{""}</Text>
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

InvoicePempPDF.propTypes = {
  invoice: PropTypes.object.isRequired,
};
