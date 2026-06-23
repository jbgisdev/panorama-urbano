import { Modal, Box, Typography, Button, TextField } from "@mui/material";
import { pdf } from "@react-pdf/renderer";
import { saveAs } from "file-saver";
import PlanoPdf from "./pdfs/planoPdf";
import { useEffect, useRef, useState } from "react";
import { loadModules } from "esri-loader";
import { GlobalVars } from "../map";
import PropTypes, { object } from "prop-types";
import { TireRepair } from "@mui/icons-material";

const style = {
  position: "absolute",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",

  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  maxWidth: "lg",
  maxHeight: "lg",
  height: { lg: "80%", xs: "90%" },
  width: { lg: "80%", xs: "90%" },
  /* width: "82%",
  height: "90%", */
  bgcolor: "background.paper",
  borderRadius: "1em",
  boxShadow: 24,
  padding: "2em",
  overflowX: "auto",
};

const PrintComponent = ({ open, handleClose, geometry, dataPredio }) => {
  const excepciones = [
    "Predio Urbano",
    "Dirección",
    "LIM_Barrio",
    "LIM_Localidad",
    "Nomenclatura Víal",
  ];

  const [loading, setLoading] = useState(false);
  const [nombrePdf, setNombrePdf] = useState("");
  const [nodes, setNodes] = useState([]);

  const viewRef = useRef(null);
  const area = useRef(0);
  const layerList = useRef([]);
  const viewObjRef = useRef(null);

  useEffect(() => {
    if (open) {
      setLoading(true);
      const originalView = GlobalVars.viewMap;

      loadModules([
        "esri/WebMap",
        "esri/views/MapView",
        "esri/geometry/operators/geodeticAreaOperator",
        "esri/widgets/ScaleBar",
        "esri/widgets/Compass",
      ])
        .then(
          async ([
            WebMap,
            MapView,
            geodeticAreaOperator,
            ScaleBar,
            Compass,
          ]) => {
            if (!geodeticAreaOperator.isLoaded()) {
              await geodeticAreaOperator.load();
            }

            /**
             * Se clona el webmap original
             */
            area.current = geodeticAreaOperator.execute(geometry); //"square-meters");

            const webmapJson = originalView.map.toJSON();
            const newWebMap = WebMap.fromJSON(webmapJson);

            viewObjRef.current = new MapView({
              container: viewRef.current,
              map: newWebMap,
              //zoom: 15,
              //extent: originalView.extent,
              //extent: geometry.extent,
            });

            /** Se añaden widgets extras */
            const scaleBar = new ScaleBar({
              view: viewObjRef.current,
              style: "ruler",
            });

            const compass = new Compass({
              view: viewObjRef.current,
            });

            viewObjRef.current.when(async () => {
              /**Al cargar el mapa se mueve la vista del usuario a 1.8 el expand de las geometrias del predio seleccionado */
              try {
                viewObjRef.current.ui.remove("zoom");

                const originalExtent = geometry.extent.clone();
                const expandedExtent = originalExtent.expand(1.8);

                await viewObjRef.current.goTo({ target: expandedExtent });
                7;
                //viewObjRef.current.scale = 2000;


                /**Se añaden botones a la vista */
                viewObjRef.current.ui.add(scaleBar, {
                  position: "bottom-left",
                });
                viewObjRef.current.ui.add(compass, {
                  position: "top-left",
                });

                viewObjRef.current.graphics = originalView.graphics;

                /*   viewObjRef.current.constraints = {
                minZoom: viewObjRef.current.zoom,
                maxZoom: viewObjRef.current.zoom,
              }; */

                
                /* Se desactivan los eventos del mouse */
                viewObjRef.current.on("drag", (event) => {
                  event.stopPropagation();
                });
                viewObjRef.current.on("mouse-wheel", (event) => {
                  event.stopPropagation();
                });
                viewObjRef.current.on("double-click", (event) => {
                  event.stopPropagation();
                });
                viewObjRef.current.on("key-down", (event) => {
                  event.stopPropagation();
                });

                /* 
              //clonedViewRef.current.drag.enabled = false;
              viewObjRef.current.zoomWheelEnabled = false;
              //clonedViewRef.current.keyboard.enabled = false;
              viewObjRef.current.popupEnabled = false;
              viewObjRef.current.navigation.mouseWheelZoomEnabled = false;
              viewObjRef.current.navigation.browserTouchPanEnabled = false; */

                /*   // Espera de 2 segundos
                await new Promise((resolve) => {
                  setTimeout(resolve, 1000);
                }); */


                /* Se consumen las leyendas del mapa para agregarlas a  */
                layerList.current = await createLayerlist();

                let layerListAtributes = [];

                for (const layer of layerList.current) {
                  if (layer.url) {
                    const obj = {};
                    obj.layerTitle = layer.title;

                    obj.attributes = await getRendererAttribute(layer);

                    const resp = await getLegendImageFromFeatureLayer(
                      layer,
                      viewObjRef.current
                    );
                    //      console.log(resp);
                    if (resp) {
                      obj.legend = resp;
                      //viewRef.current.appendChild(resp);
                    }

                    layerListAtributes.push(obj);
                  }
                }

                console.log(layerListAtributes);
                const legends = getFinalLegends(layerListAtributes);

                console.log("legends", legends);
                for (const l of legends) {
                  if (l && l.legend) {
                    if (l.legend.length > 0) {
                      for (const le of l.legend) {
                        if (le.preview) {
                          const svgElement = le.preview.querySelector("svg");
                          const base64Img = await convertSvgToBase64Png(
                            svgElement
                          );
                          le.image = base64Img;
                        }
                      }
                    } else {
                      const svgElement = l.legend.preview.querySelector("svg");
                      const base64Img = await convertSvgToBase64Png(svgElement);
                      l.legend.image = base64Img;
                    }
                  }
                }

                layerList.current = legends;

                setLoading(false);
              } catch (error) {
                console.error(error);
              }
            });
          }
        )
        .catch((e) => console.error(e));

      return () => {
        if (viewObjRef.current) {
          //viewObjRef.current.destroy();
          viewObjRef.current = null;
        } 
      };
    }
  }, [open]);

  function convertSvgToBase64Png(svgElement, width = 50, height = 50) {
    return new Promise((resolve, reject) => {
      const svgString = new XMLSerializer().serializeToString(svgElement);
      const svgBlob = new Blob([svgString], {
        type: "image/svg+xml;charset=utf-8",
      });
      const url = URL.createObjectURL(svgBlob);

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const base64 = canvas.toDataURL("image/png");
        URL.revokeObjectURL(url);
        resolve(base64);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Error cargando la imagen SVG."));
      };
      img.src = url;
    });
  }

  const getFinalLegends = (layerListAtributes) => {
    return layerListAtributes.map((la) => {
      if (!la.attributes.attribute) {
        if (la.legend && la.legend.length == 1) {
          return { layerTitle: la.layerTitle, legend: la.legend[0] };
        }
      } else {
        if (la.legend && la.legend.length > 1) {
          const cases = la.attributes.features.map(
            (f) => f.attributes[la.attributes.attribute]
          );

          return {
            layerTitle: la.layerTitle,
            legend: la.legend.filter(
              (le) => le?.value && cases.includes(le.value)
            ),
          };
        } else {
          return { layerTitle: la.layerTitle };
        }
      }
      return { layerTitle: la.layerTitle };
    });
  };

  const getRendererAttribute = async (layer) => {
    const attribute = layer.renderer.field;

    const [Query] = await loadModules(["esri/rest/support/Query"]);

    const query = new Query({
      geometry: viewObjRef.current.extent,
      spatialRelationship: "intersects",
      outFields: ["*"],
      returnGeometry: false,
    });

    let features = [];
    if (layer.type === "feature") {
      const { features: featuresList } = await layer.queryFeatures(query);
      features = featuresList;

      if (attribute) {
        const attrFeatures = features.map((f) => {
          return { attributes: { [attribute]: f.attributes[attribute] } };
        });

        features = attrFeatures;
      } else {
        const attrFeatures = features.map((f) => ({
          attributes: f.attributes,
        }));
        features = attrFeatures;
      }
    }

    return { attribute: attribute, features: features };
  };

  const getLegendImageFromFeatureLayer = async (layer, view) => {
    const [Legend, reactiveUtils] = await loadModules([
      "esri/widgets/Legend",
      "esri/core/reactiveUtils",
    ]);

    const legend = new Legend({
      view,
      layerInfos: [{ layer }],
    });

    await legend.when();

    const layerInfo = legend.activeLayerInfos.find((info) => {
      return info.layer.id == layer.id;
    });

    if (!layerInfo) return null;

    const legendPromise = new Promise((resolve) => {
      reactiveUtils.when(
        () => layerInfo.legendElements.length > 0,
        () => {
          const infos = layerInfo.legendElements[0]?.infos;
          //const previewSrc = infos?.[0]?.preview?.src || null;
          //          const previewSrc = infos[0].preview;

          //console.log(infos);
          resolve(infos);
        }
      );
    });

    const legendImg = await legendPromise;

    return legendImg;
  };

  async function createLayerlist() {
    const lista = [...viewObjRef.current.map.layers];

    const visibleLayers = [];

    const getAllLayers = async (layers) => {
      for (const l of layers) {
        if (l.layers) {
          await getAllLayers(l.layers);
        }
        const isVisible = await isLayerVisibleInView(l);

        if (
          isVisible &&
          !excepciones.includes(l.title) /* ||
          l.title == "Dirección" ||
          l.title == "Nomenclatura Víal" */
        ) {
          visibleLayers.push(l);
        }
      }
    };

    await getAllLayers(lista);

    return visibleLayers;
  }

  async function isLayerVisibleInView(layer) {
    const view = viewObjRef.current;

    if (layer.visible) {
      const [Query] = await loadModules(["esri/rest/support/Query"]);

      const query = new Query({
        geometry: view.extent,
        spatialRelationship: "intersects",
        returnGeometry: false,
        where: null, // trae cualquier feature
      });

      try {
        if (layer.type == "feature") {
          //await layer.when();

          const count = await layer.queryFeatureCount(query);

          return count > 0;
        }
      } catch (err) {
        console.error("Error al consultar la capa:", err);
        return false;
      }
    } else {
      return false;
    }
    /* 
    await layer.when();


    if (layer.fullExtent) {
      if (
        !layer.fullExtent.spatialReference ||
        !layer.fullExtent.spatialReference.wkid
      ) {
        layer.fullExtent.spatialReference = view.extent.spatialReference;
      }
    }
 */
    /* 
    const [projectOperator] = await loadModules(
      ["esri/geometry/operators/projectOperator"], // módulos
      { css: false } // sin CSS extra
    );

    if (!projectOperator.isLoaded()) {
      await projectOperator.load();
    }

    let extent = await getLayerExtent(layer);
    //let extent = layer.fullExtent;

    if (!extent) return false;

    if (!extent.spatialReference?.wkid) {
      console.warn("fullExtent sin wkid, estableciendo 3115 manualmente");
      extent.spatialReference = { wkid: 3857 }; // ajusta al SR real de tu capa
    }

    extent = projectOperator.execute(extent, view.extent.spatialReference);

    const inExtent = view.extent.intersects(extent);

    const inScale =
      (layer.minScale === 0 || view.scale <= layer.minScale) &&
      (layer.maxScale === 0 || view.scale >= layer.maxScale);

    return layer.visible && inExtent && inScale; */

    /*  return (
      layer.visible &&
      view.extent &&
      layer.fullExtent &&
      view.extent.intersects(layer.fullExtent)  &&
      (layer.minScale === 0 || view.scale <= layer.minScale) &&
      (layer.maxScale === 0 || view.scale >= layer.maxScale) 
    ); */
  }

  async function calcularEscalaVisual(view) {
    const [geometryEngine] = await loadModules([
      "esri/geometry/geometryEngine",
    ]);

    // Puntos en pantalla separados horizontalmente (100 píxeles)
    const screenPoint1 = { x: 100, y: view.height - 50 };
    const screenPoint2 = { x: 200, y: view.height - 50 };

    // Convertir puntos de pantalla a coordenadas del mapa
    const mapPoint1 = view.toMap(screenPoint1);
    const mapPoint2 = view.toMap(screenPoint2);

    // Calcular distancia en metros
    const distancia = geometryEngine.distance(mapPoint1, mapPoint2, "meters");

    return distancia; // Resultado en metros para 100px horizontales
  }

  const printPDF = async () => {
    try {
      const data = {};

      const props = {
        Direccion: dataPredio._direccion,
        Barrio: dataPredio._barrio,
        Localidad: dataPredio._localidad,
        Referencia: dataPredio._referencia,
        "Area Terreno": `${area.current.toFixed(2)} m²`,
        Capas: layerList.current,
      };

      const image = await viewObjRef.current.takeScreenshot({ format: "jpg" });

      props._image = image.dataUrl;

      const distancia = await calcularEscalaVisual(viewObjRef.current);

      let etiqueta = "";
      if (distancia > 1000) {
        etiqueta = `${(distancia / 1000).toFixed(1)} km`;
      } else {
        etiqueta = `${Math.round(distancia)} m`;
      }

      const [long, unity] = etiqueta.split(" ");

      const escala = viewObjRef.current.scale;
      const escalaFormateada = `${
        Math.round(escala / 1000).toLocaleString() * 1000
      }`;

      props.escala = escalaFormateada;
      props.medida = long;
      props.unidad = unity;

      setLoading(true);

      data.props = props;

      console.log(data);

      const blobPdf = await pdf(PlanoPdf(data));
      blobPdf.updateContainer(PlanoPdf(data));
      const result = await blobPdf.toBlob();
      saveAs(result, nombrePdf ? `${nombrePdf}` : "Plano predial catastral");

      // Escala: 1:25,000

      await setTimeout(() => {
        setLoading(false);
      }, 900);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  return (
    <div>
      <Modal open={open} onClose={handleClose} maxWidth={"lg"}>
        <Box sx={style}>
          <Typography id="modal-title" variant="h6" component="h2">
            Vista previa de la imagen
          </Typography>

          <div>
            <Typography sx={{}}>Ingrese un nombre para el plano:</Typography>

            <TextField
              label="Nombre del plano"
              variant="outlined"
              fullWidth
              value={nombrePdf}
              onChange={(e) => setNombrePdf(e.target.value)}
            />
          </div>

          <div style={{ paddingTop: ".5em", height: "100%" }}>
            <div style={{ height: "100%" }} id="mapContainer" ref={viewRef} />
          </div>

          <Typography id="modal-description" sx={{ mt: 2 }}></Typography>

          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "flex-end",
              position: "relative",
              gap: ".3em",
            }}
          >
            <Button
              onClick={printPDF}
              sx={{ mt: 2 }}
              variant="contained"
              disabled={loading}
            >
              Imprimir
            </Button>
            <Button onClick={handleClose} sx={{ mt: 2 }} variant="outlined">
              Cerrar
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
};

PrintComponent.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  geometry: PropTypes.object,
  dataPredio: PropTypes.object.isRequired,
};

export default PrintComponent;
