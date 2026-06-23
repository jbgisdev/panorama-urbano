import { loadModules } from "esri-loader";
import { useState } from "react";
import { GlobalVars } from "../sharedMapFunctions/SharedMapFunctions";
import icon from "../../../assets/images/logos/location_on.png";

export const GoToComponent = () => {
  const [coords, setCoords] = useState({ lat: "", long: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setCoords({ ...coords, [e.target.name]: e.target.value });
    setError(""); // Limpiar errores al escribir
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let { lat, long } = coords;

  
    lat = parseFloat(lat);
    long = parseFloat(long);


    if (isNaN(lat) || isNaN(long)) {
      setError("Ingrese coordenadas válidas");
      return;
    }

    const [
      Graphic,
      Point,
      SimpleMarkerSymbol,
      SpatialReference,
      projection,
      GraphicsLayer,
    ] = await loadModules([
      "esri/Graphic",
      "esri/geometry/Point",
      "esri/symbols/SimpleMarkerSymbol",
      "esri/geometry/SpatialReference",
      "esri/geometry/operators/projectOperator",

      "esri/layers/GraphicsLayer",
    ]);
    let graphicsLayer = new GraphicsLayer({ id: "custom-graphics" });
    GlobalVars.viewMap.map.add(graphicsLayer);
    if (!projection.isLoaded()) {
      await projection.load();
    }

    GlobalVars.viewMap.graphicsLayer.removeAll();
    
    let point = new Point({
      longitude: parseFloat(long),
      latitude: parseFloat(lat),
    });

    if (!(lat >= -90 && lat <= 90 && long >= -180 && long <= 180)) {
      point = projection.execute(
        new Point({
          //x: -8244958.9597083805,
          //y: 524344.6721372764,
          x: long,
          y: lat,
          spatialReference: { wkid: 102100 },
        }),
        new SpatialReference({ wkid: 4326 })
      );

      if (!point) {
        setError("Error al convertir coordenadas.");
        return;
      }
    }

    const pointGraphic = new Graphic({
      geometry: point,

      symbol: new SimpleMarkerSymbol({
        color: [255, 0, 0, 1],
        size: 15,
        style: "diamond",
        outline: {
          color: [255, 255, 255, 1],
          width: 1,
        },
      }),
    });

    graphicsLayer = GlobalVars.viewMap.map.findLayerById("custom-graphics");

    if (graphicsLayer) {
      graphicsLayer.add(pointGraphic);
    } else {
      console.warn("GraphicsLayer no encontrado");
    }

    GlobalVars.viewMap.goTo({
      //center: [parseFloat(long), parseFloat(lat)],
      target: point,
      zoom: 16, // Ajusta el zoom según lo necesites
    });
  };

  return (
    <div
      id="coordinate-form"
      style={{ display: "", padding: "10px", width: "250px" }}
    >
      {/* <calcite-block heading='Ir a coordenadas' open> */}
      <calcite-form onSubmit={handleSubmit}>
        <calcite-label
          style={{
            "--calcite-label-text-color": "#aeaeae",
          }}
        >
          Ingresa la longitud y latitud de la ubicacion a la cual que deseas ir.
        </calcite-label>

        <calcite-label>
          Longitud:
          <calcite-input-number
            /*  min="-180"
            max="180" */
            status={error ? "invalid" : "valid"}
            number-button-type="none"
            name="long"
            value={coords.long}
            onInput={handleChange}
            placeholder="Ej: -74,80"
          />
        </calcite-label>

        <calcite-label>
          Latitud:
          <calcite-input-number
            number-button-type="none"
            status={error ? "invalid" : "valid"}
            /*  min="-90"
            max="90" */
            name="lat"
            value={coords.lat}
            onInput={handleChange}
            placeholder="Ej: 10,96"
          />
        </calcite-label>
        <calcite-label
          style={{
            "--calcite-label-text-color": "red",
          }}
        >
          {error}
        </calcite-label>

        <calcite-label
          style={{
            "--calcite-label-text-color": "#aeaeae",
          }}
        >
          Presiona &apos;Ir a coordenada&apos; para ubicar el punto en el mapa
        </calcite-label>

        {/*   <calcite-block-section text="Configuracion avanzada">
          <calcite-notice open>
            <div slot="message">Tipo de cordenadas</div>
          </calcite-notice>
        </calcite-block-section> */}

        <div style={{ display: "flex", flexDirection: "column", gap: "0.5em" }}>
          <calcite-button
            type="submit"
            width="full"
            appearance="solid"
            scale="m"
            icon-start="map-pin"
            onClick={handleSubmit}
          >
            Ir a coordenada
          </calcite-button>
      
          <calcite-button
            type="submit"
            width="full"
            appearance="outline-fill"
            scale="m"
            icon-start="trash"
            onClick={async () => {
              GlobalVars.viewMap.graphicsLayer.removeAll();
              setCoords({ lat: "", long: "" });
            }}
          >
            Limpiar
          </calcite-button>
        </div>
      </calcite-form>
      {/* </calcite-block> */}
    </div>
  );
};
