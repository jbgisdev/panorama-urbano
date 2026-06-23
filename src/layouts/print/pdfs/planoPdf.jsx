import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image,
  Font,
} from "@react-pdf/renderer";

let href = window.location.href;

// Registrar la fuente con peso normal y bold
Font.register({
  family: "Roboto",
  fonts: [
    {
      src: `${href.split("#")[0]}fonts/Roboto-Regular.ttf`,
    },
    {
      src: `${href.split("#")[0]}fonts/Roboto-Bold.ttf`,
      fontWeight: "bold",
    },
    {
      src: `${href.split("#")[0]}fonts/Roboto-Italic.ttf`,
      fontWeight: "normal",
      fontStyle: "italic",
    },
    {
      src: `${href.split("#")[0]}fonts/Roboto-BoldItalic.ttf`,
      fontWeight: "bold",
      fontStyle: "italic",
    },
  ],
});

import NorteImg from "../../../../src/assets/images/logos/compass-north.png";
import LogoHeaderImg from "../../../../src/assets/images/logos/certificados/logo-header-certificado.png";
import LogoIcontecImg from "../../../../src/assets/images/logos/icontec.png";
import LogoPanoramaImg from "../../../../src/assets/images/logos/logo-panorama-1.png";

// Create styles
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    alignItems: "center",
    padding: 20,
  },
  heading: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "auto",
  },
  header: {
    width: "100%",
  },
  espacio: {
    marginTop: 5,
  },
  dataName: {
    fontSize: 10,
    fontFamily: "Roboto",
    fontWeight: "bold",
    borderWidth: 0,
    lineHeight: 1.3,
  },
  dataName2: {
    fontSize: 10,
    borderWidth: 0,
    lineHeight: 1.3,
    fontFamily: "Roboto",
  },
});

// Create Document Component
const PlanoPdf = ({ props }) => {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0"); // los meses van de 0 a 11
  const year = today.getFullYear();

  const data = {
    /*  Direccion: "Casa",
    Barrio: "",
    Localidad: "",

    Referencia: "80",
    "Area Terreno": "80", */

    Referencia: props.Referencia,
    Direccion: props.Direccion,

    Barrio: props.Barrio,
    Localidad: props.Localidad,
    "Area Terreno": props["Area Terreno"],
  };

  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        <View
          fixed
          style={[
            styles.header,
            {
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
            },
          ]}
        >
          <Image
            style={{ width: "25%", height: "auto", objectFit: "contain" }}
            source={LogoHeaderImg}
          />
          <Image
            style={{ width: "10%", height: "auto", objectFit: "contain" }}
            source={LogoIcontecImg}
          />
        </View>

        <View
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Text style={{ fontWeight: "bold", fontFamily: "Roboto" }}>
            LOCALIZACIÓN GEOGRÁFICA DEL PREDIO
          </Text>

          <Text style={{ marginTop: 5 }}></Text>
          <View
            style={[
              {
                width: "95%",
                height: "360em",
                border: "1px solid black",
                display: "flex",
                flexDirection: "row",
                gap: 1,
              },
            ]}
          >
            <View style={{ width: "100%", height: "100%" }}>
              {/**Imagen del predio */}
              <Image
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                src={props._image}
                //         src='https://www.svgrepo.com/show/508699/landscape-placeholder.svg'
              />
              <Image
                src={NorteImg}
                style={{
                  width: 25,
                  height: 25,
                  position: "absolute",
                  top: 5,
                  right: 5,
                  borderRadius: "50%",
                  padding: 4,
                  //backgroundColor: "#FFF",
                }}
              />
            </View>

            <View
              style={{
                border: "1px solid black",
                width: "20%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <View style={{ padding: "4 2" }}>
                <Text
                  style={{
                    fontFamily: "Roboto",
                    fontWeight: "bold",
                    fontSize: 15,
                  }}
                >
                  Capas
                </Text>
              </View>
              <View style={{ border: "0.5px dotted orange", flex: 18 }}>
                {props.Capas.map((capa, i) => {
                  const isLast = i === props.Capas.length - 1;

                  return (
                    <View
                      key={i}
                      style={{
                        borderBottom: isLast ? "1px solid #DDD" : "none",
                        borderTop: "1px solid #DDD",
                        //border: "1px dotted #0FE",
                        width: "100%",
                        height: capa?.legend?.length ? "20%" : "5%",
                        display: "flex",
                        flexDirection: capa?.legend?.length ? "column" : "row",

                        justifyContent: capa?.legend?.length
                          ? "start"
                          : "space-between",
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 6,
                          borderWidth: 0,
                          lineHeight: 1.3,
                          flex: capa?.legend?.length ? 1 : 4,
                          fontFamily: "Roboto",
                        }}
                      >
                        {capa.layerTitle}
                      </Text>
                      <View
                        style={{
                          flex: capa?.legend?.length ? 5 : 2,

                          height: capa?.legend?.length ? "100%" : 20,
                          width: "100%",
                          // border: "1px solid red",
                        }}
                      >
                        {capa.legend ? (
                          //? Si tiene varias leyendas
                          capa?.legend?.length ? (
                            <View
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                height: "100%",
                                gap: 2,
                              }}
                            >
                              {capa.legend.map((leg, i) => {
                                return (
                                  <View
                                    key={i}
                                    style={{
                                      width: "100%",
                                      //height: 35,

                                      boxSizing: "border-box",
                                    }}
                                  >
                                    <Image
                                      src={leg.image}
                                      style={{
                                        width: 20,
                                        height: 20,
                                        // objectFit: "fill",
                                      }}
                                    />
                                    <View
                                      style={{
                                        position: "absolute",
                                        left: 25,

                                        //backgroundColor: "#aaaaaa33",
                                        justifyContent: "center",
                                        alignItems: "center",
                                      }}
                                    >
                                      <Text
                                        style={{
                                          fontSize: 4,
                                          color: "#000",
                                          fontFamily: "Roboto",
                                        }}
                                      >
                                        {leg.label}
                                      </Text>
                                    </View>
                                  </View>
                                );
                              })}
                            </View>
                          ) : (
                            //? Si tiene una sola leyenda
                            <>
                              <Image
                                src={capa.legend.image}
                                style={{
                                  width: "100%",
                                  height: 15,
                                  objectFit: "fill",
                                }}
                              ></Image>
                            </>
                          )
                        ) : null}
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          </View>
        </View>

        <View style={{ height: 10 }}></View>

        {/*//? Tabla de datos */}
        <View
          style={{
            height: "70em",
            width: "95%",
            display: "flex",
            flexDirection: "row",
          }}
        >
          <View
            style={{
              height: "100%",
              width: "100%",
              border: "1px solid black",
              display: "flex",
              flexDirection: "row",
              paddingLeft: 5,
              //justifyContent: 'center',
              flex: "2",
            }}
          >
            <View style={{ flex: "1" }}>
              <b>
                <Text style={styles.dataName}>Referencia Catastral:</Text>
              </b>
              <Text style={styles.dataName}>Direccion Predial:</Text>
              <Text style={styles.dataName}>Barrio:</Text>
              <Text style={styles.dataName}>Localidad:</Text>
            </View>
            <View style={{ flex: "2" }}>
              <Text style={styles.dataName2}>{data.Referencia}</Text>
              <Text style={styles.dataName2}>{data.Direccion}</Text>
              <Text style={styles.dataName2}>{data.Barrio}</Text>
              <Text style={styles.dataName2}>{data.Localidad}</Text>
            </View>
          </View>
          <View
            style={{
              height: "100%",
              width: "100%",
              border: "1px solid black",
              flex: "1",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <View
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "80%",
              }}
            >
              <Text style={styles.dataName}>Escala: 1:{props.escala}</Text>
              <Text style={{ height: 5 }}></Text>
              <View
                style={{
                  width: "90%",
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Text style={{ fontSize: 8 }}>0</Text>
                <Text style={{ fontSize: 8 }}>{props.medida}</Text>
              </View>
              <View
                style={{
                  border: "1px solid block",
                  width: "80%",
                  display: "flex",
                  flexDirection: "row",
                  height: 8,
                }}
              >
                {[0, 0, 0].map((it, i) => (
                  <>
                    <View
                      style={{
                        backgroundColor: "black",
                        width: "100%",
                      }}
                    ></View>
                    <View
                      style={{
                        backgroundColor: "white",
                        width: "100%",
                      }}
                    ></View>
                  </>
                ))}
              </View>
              <Text
                style={{
                  fontSize: 8,
                  position: "absolute",
                  right: 0,
                  bottom: 0,
                }}
              >
                {props.unidad == "m"
                  ? "Mts"
                  : props.unidad == "km"
                  ? "Kmts"
                  : ""}
              </Text>
            </View>
          </View>
          <View
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              border: "1px solid black",
              flex: "1",
            }}
          >
            <Image
              style={{ width: "60%", height: "auto", objectFit: "contain" }}
              source={LogoPanoramaImg}
            />
            <Text
              style={{
                fontSize: 8,
                position: "absolute",
                bottom: 2,
                fontFamily: "Roboto",
              }}
            >
              Fecha de generación: {day}/{month}/{year}
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};

import PropTypes from "prop-types";

PlanoPdf.propTypes = {
  props: PropTypes.shape({
    Referencia: PropTypes.string.isRequired,
    Direccion: PropTypes.string.isRequired,
    Barrio: PropTypes.string.isRequired,
    Localidad: PropTypes.string.isRequired,
    "Area Terreno": PropTypes.string,
    _image: PropTypes.string.isRequired,
    escala: PropTypes.number.isRequired,
    medida: PropTypes.number.isRequired,
    unidad: PropTypes.string.isRequired,
  }).isRequired,
};

export default PlanoPdf;
