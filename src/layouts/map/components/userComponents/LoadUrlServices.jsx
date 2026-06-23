import { loadModules } from "esri-loader";
import { useCallback, useEffect, useRef, useState } from "react";

import { GlobalVars } from "../../sharedMapFunctions/SharedMapFunctions";

export const LoadURLServices = () => {
  const view = GlobalVars.viewMap;

  const [serviceType, setServiceType] = useState("");
  const [serviceUrl, setServiceUrl] = useState("");
  const [error, setError] = useState("");
  const selectRef = useRef();
  const currentLayerRef = useRef(null);

  const onChangeServiceType = useCallback((e) => {
    setServiceType(e);

    setError(""); // Limpiar error si estaba
  }, []);

  useEffect(() => {
    const selectElement = selectRef.current;

    const handleChange = (event) => {
      const value = event.target.value;
      onChangeServiceType(value);
    };

    if (selectElement) {
      selectElement.addEventListener("calciteSelectChange", handleChange);
    }

    return () => {
      if (selectElement) {
        selectElement.removeEventListener("calciteSelectChange", handleChange);
      }
    };
  }, [onChangeServiceType]);

  const serviceTypes = [
    { value: "feature", label: "Feature Layer" },
    { value: "wms", label: "WMS Layer" },
    { value: "wfs", label: "WFS Layer" },
  ];

  const onChangeUrlFormControl = (e) => {
    setServiceUrl(e.target.value);
    setError("");
  };

  const addLayer = async () => {
    if (!serviceUrl.trim() || !serviceType) {
      setError("Debes seleccionar un tipo de servicio y proporcionar una URL.");
      return;
    }

    try {
      // Elimina la capa anterior si hay una
      if (currentLayerRef.current) {
        view.map.remove(currentLayerRef.current);
        currentLayerRef.current = null;
      }

      let layer;

      switch (serviceType) {
        case "feature": {
          const [FeatureLayer] = await loadModules([
            "esri/layers/FeatureLayer",
          ]);
          layer = new FeatureLayer({ popupEnabled: true, url: serviceUrl });
          break;
        }
        case "wms": {
          const [WMSLayer] = await loadModules(["esri/layers/WMSLayer"]);
          layer = new WMSLayer({ popupEnabled: true, url: serviceUrl });
          break;
        }
        case "wfs": {
          const [WFSLayer] = await loadModules(["esri/layers/WFSLayer"]);
          layer = new WFSLayer({ popupEnabled: true, url: serviceUrl });
          break;
        }
        default:
          setError("Tipo de servicio no soportado.");
          return;
      }
      view.popup.defaultPopupTemplateEnabled = true;

      await layer.load();
      view.map.add(layer);
      currentLayerRef.current = layer;

      layer.when(() => {
        /* if (layer.fullExtent) {
          view
            .goTo(layer.fullExtent).then(() => console.log('zoom'))
            .catch((err) => console.warn("Error al hacer zoom:", err));
        } */
        layer
          .queryExtent({
            outSR: 4326,
            outSpatialReference: { wkid: 4326 },
            where: "1=1",
          })
          .then((response) => {
            console.log(response);

            view
              .goTo(response.extent)
              .catch((err) => console.warn("Error al hacer zoom:", err));
          });
        setError(""); // Limpia errores si todo va bien
      });
    } catch (err) {
      console.error("Error al agregar la capa:", err);
      setError(
        "❌ No se pudo agregar la capa. Verifica la URL o el tipo de servicio."
      );
    }
  };

  const clearServices = () => {
    if (currentLayerRef.current) {
      view.map.remove(currentLayerRef.current);
      currentLayerRef.current = null;
    }
  };
  return (
    <calcite-block heading="Agregar servicio por URL" open>
      <calcite-label>
        Seleccione un tipo de servicio:
        <calcite-select
          label="Seleccione un tipo de servicio"
          id="control-service_type"
          ref={selectRef}
        >
          <calcite-option label="-- Seleccione --" value="" />
          {serviceTypes.map((type) => (
            <calcite-option
              key={type.value}
              value={type.value}
              label={type.label}
            />
          ))}
        </calcite-select>
      </calcite-label>

      <calcite-label>
        Dirección URL:
        <calcite-text-area
          placeholder="Digite la URL"
          clearable
          onCalciteInputInput={onChangeUrlFormControl}
          onInput={onChangeUrlFormControl}
        />
      </calcite-label>

      {error && (
        <div
          style={{
            color: "red",
            marginTop: "0.5rem",
            maxWidth: "15em",
            fontSize: "0.9rem",
          }}
        >
          {error}
        </div>
      )}

      <div
        style={{
          marginTop: "1rem",
          gap: "1em",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <calcite-button
          width="full"
          onClick={addLayer}
          appearance="solid"
          icon-start="plus"
          style={{ width: "100%" }}
        >
          Agregar capa al mapa
        </calcite-button>

        <calcite-button
          type="submit"
          width="full"
          appearance="outline-fill"
          scale="m"
          icon-start="trash"
          kind="brand"
          onClick={clearServices}
          style={{ width: "100%" }}
        >
          Limpiar
        </calcite-button>
      </div>
    </calcite-block>
  );
};
