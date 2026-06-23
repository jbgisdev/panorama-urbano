import { useState } from "react";
import { loadModules } from "esri-loader";

import "./componentStyles.css";
import { GlobalVars } from "../../sharedMapFunctions/SharedMapFunctions";

export const LoadShapeFile = () => {
  const [loading, setLoading] = useState(false);

  const generateFeatureCollection = async (file, view) => {
    const url = "https://www.arcgis.com/sharing/rest/content/features/generate";

    const params = {
      name: file.name,
      targetSR: view?.spatialReference,
      maxRecordCount: 1000,
      enforceInputFileSizeLimit: true,
      enforceOutputJsonSizeLimit: true,
      generalize: true,
      maxAllowableOffset: 10,
      reducePrecision: true,
      numberOfDigitsAfterDecimal: 0,
    };

    const formData = new FormData();
    formData.append("filetype", "shapefile");
    formData.append("publishParameters", JSON.stringify(params));
    formData.append("f", "json");
    formData.append("file", file);

    try {
      const response = await fetch(url, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      addShapefileToMap(data.featureCollection, view, file.name.split(".")[0]);
    } catch (error) {
      console.error("Error al generar la FeatureCollection:", error);
    }
  };

  const addShapefileToMap = async (featureCollection, view, name) => {
    const [FeatureLayer, Field, Graphic] = await loadModules([
      "esri/layers/FeatureLayer",
      "esri/layers/support/Field",
      "esri/Graphic",
    ]);

    const layerId = "uploaded-shapefile";
    const existingLayers = view.map.layers.filter(
      (layer) => layer.id === layerId
    );

    // Eliminar capa previa si existe
    existingLayers.forEach((layer) => view.map.remove(layer));

    let sourceGraphics = [];

    const layers = featureCollection.layers.map((layer) => {
      const graphics = layer.featureSet.features.map((feature) => {
        return Graphic.fromJSON(feature);
      });
      sourceGraphics = sourceGraphics.concat(graphics);
      const featureLayer = new FeatureLayer({
        title: name,
        popupEnabled: true,
        id: layerId,
        objectIdField: "FID",
        source: graphics,
        fields: layer.layerDefinition.fields.map((field) => {
          return Field.fromJSON(field);
        }),
      });
      return featureLayer;
      // associate the feature with the popup on click to enable highlight and zoom to
    });

    view.popup.defaultPopupTemplateEnabled = true;

    view.map.addMany(layers);
    view.goTo(sourceGraphics).catch((error) => {
      if (error.name != "AbortError") {
        console.error(error);
      }
    });
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    //setLoading(true);
    await generateFeatureCollection(file, GlobalVars.viewMap);
    //setLoading(false);
  };

  const removeShapefileFromMap = (view) => {
    const layerId = "uploaded-shapefile"; // Usa el mismo ID con el que agregaste la capa
    const layer = view.map.findLayerById(layerId);
    if (layer) {
      view.map.remove(layer);
    }
  };

  const clearShapefile = () => {
    document.getElementById("inFile").value = ""; // Resetear input file
    removeShapefileFromMap(GlobalVars.viewMap); // Remover la capa del mapa
  };

  return (
    <>
      <div style={{ maxWidth: "250px" }}>
        <calcite-block open>
          <calcite-label>
            SHAPEFILE: Cargue un archivo de extensión zip debe contener los
            ficheros .shp, .shx, .dbf y .prj, el sistema de referencia debe ser
            WGS84 (EPSG 4326).
          </calcite-label>
        </calcite-block>
        <calcite-block open>
          {/* <label className="file-upload">
            <span>
              <strong>Cargar</strong>
            </span>
            <input
              type="file"
              name="file"
              id="inFile"
              accept=".zip"
              onChange={handleFileUpload}
              disabled={loading}
            />
          </label> */}

          <div
            style={{ display: "flex", flexDirection: "column", gap: ".4em" }}
          >
            <div>
              <calcite-button
                appearance="solid"
                kind="brand"
                scale="m"
                icon-start="upload"
                onClick={() => document.getElementById("inFile").click()}
                style={{ width: "100%" }}
              >
                Cargar Shapefile
              </calcite-button>
              <input
                type="file"
                id="inFile"
                accept=".zip"
                onChange={handleFileUpload}
                disabled={loading}
                style={{ display: "none" }}
              />
            </div>
            <div>
              <calcite-button
                type="submit"
                width="full"
                appearance="outline-fill"
                scale="m"
                icon-start="trash"
                kind="brand"
                onClick={clearShapefile}
                style={{ width: "100%" }}
              >
                Limpiar
              </calcite-button>
            </div>
          </div>
        </calcite-block>
      </div>
    </>
  );
};
