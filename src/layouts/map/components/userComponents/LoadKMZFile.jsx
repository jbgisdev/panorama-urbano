import JSZip from 'jszip';
import { loadModules } from 'esri-loader';
import { GlobalVars } from '../../sharedMapFunctions/SharedMapFunctions';
import { useEffect, useRef } from 'react';

const KmzLoader = () => {

  const view = GlobalVars.viewMap;

  const kmzLayersRef = useRef(null);

  const originalExtentRef = useRef();

  useEffect(() => {
    if (view && !originalExtentRef.current) {
      originalExtentRef.current = view.extent.clone();
    }
  }, [view]);

  const handleKmzFile = async (file) => {
    try {
      const zip = await JSZip.loadAsync(file);
      const kmlFile = Object.values(zip.files).find((f) => f.name.endsWith('.kml'));

      if (!kmlFile) {
        alert('El archivo KMZ no contiene un .kml válido');
        return;
      }

      const kmlText = await kmlFile.async('text');
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(kmlText, 'application/xml');

      const placemarks = xmlDoc.getElementsByTagName('Placemark');

      const [
        Graphic,
        GraphicsLayer,
        Point,
        Polygon,
        Polyline,
      ] = await loadModules([
        'esri/Graphic',
        'esri/layers/GraphicsLayer',
        'esri/geometry/Point',
        'esri/geometry/Polygon',
        'esri/geometry/Polyline',
      ]);

      const graphics = [];

      for (let placemark of placemarks) {
        const name = placemark.getElementsByTagName('name')[0]?.textContent;
        const coords = placemark
          .getElementsByTagName('coordinates')[0]
          ?.textContent?.trim();

        if (!coords) continue;

        const coordList = coords.split(/\s+/).map((c) => {
          const [lon, lat] = c.split(',').map(Number);
          return [lon, lat];
        });

        let geometry;

        if (coordList.length === 1) {
          geometry = new Point({ longitude: coordList[0][0], latitude: coordList[0][1] });
        } else if (
          coordList[0][0] === coordList.at(-1)[0] &&
          coordList[0][1] === coordList.at(-1)[1]
        ) {
          geometry = new Polygon({ rings: [coordList] });
        } else {
          geometry = new Polyline({ paths: [coordList] });
        }

        const graphic = new Graphic({
          geometry,
          attributes: { name },
          symbol: getDefaultSymbol(geometry.type),
        });

        graphics.push(graphic);
      }

      const layer = new GraphicsLayer({
        title: 'KMZ Layer',
        graphics,
      });

      if (kmzLayersRef.current) {


        view.map.remove(kmzLayersRef.current);

        kmzLayersRef.current = null;
      }


      view.map.add(layer);
      kmzLayersRef.current = layer;

      const extent = await forceGetGraphicsLayerExtent(layer);
      if (extent) {
        view.goTo(extent.expand(1.2));
      } else {
        console.warn("No se pudo calcular el extent");
      }


    } catch (error) {
      console.error('Error procesando KMZ:', error);
      alert('Error al cargar el archivo KMZ.');
    }
  };

  const forceGetGraphicsLayerExtent = async (graphicsLayer) => {
    const [Extent, SpatialReference] = await loadModules([
      'esri/geometry/Extent',
      'esri/geometry/SpatialReference',
    ]);

    const coords = [];

    graphicsLayer.graphics.forEach((graphic) => {
      const geom = graphic.geometry;
      if (!geom) return;

      // Soportar Polygon, Polyline y Point
      if (geom.type === 'point') {
        coords.push([geom.longitude, geom.latitude]);
      } else if (geom.type === 'polygon') {
        geom.rings?.flat().forEach(([x, y]) => coords.push([x, y]));
      } else if (geom.type === 'polyline') {
        geom.paths?.flat().forEach(([x, y]) => coords.push([x, y]));
      }
    });

    if (!coords.length) return null;

    const xs = coords.map(([x]) => x);
    const ys = coords.map(([, y]) => y);

    const extent = new Extent({
      xmin: Math.min(...xs),
      xmax: Math.max(...xs),
      ymin: Math.min(...ys),
      ymax: Math.max(...ys),
      spatialReference: graphicsLayer.spatialReference || new SpatialReference({ wkid: 4326 }),
    });

    return extent;
  };

  const handleClearKmzLayers = () => {
    document.getElementById("inFile").value = ""; // Resetear input file

    view.map.remove(kmzLayersRef.current);

    view.goTo(originalExtentRef.current);

    kmzLayersRef.current = null;
  };

  const getDefaultSymbol = (type) => {
    switch (type) {
      case 'point':
        return {
          type: 'simple-marker',
          color: 'red',
          size: 6,
        };
      case 'polyline':
        return {
          type: 'simple-line',
          color: 'blue',
          width: 1,
        };
      case 'polygon':
        return {
          type: 'simple-fill',
          color: [255, 0, 0, 0.2],
          outline: { color: 'black', width: 0.5 },
        };
      default:
        return null;
    }
  };

  return (
    <div >
      <calcite-block open  >
        <calcite-label>
          Cargar archivo KMZ:
        </calcite-label>
        <br />
        <calcite-button
          appearance="solid"
          kind="brand"
          scale="m"
          icon-start="upload"
          onClick={() => document.getElementById("inFile").click()}
          style={{ width: "100%" }}
        >
          Cargar KMZ
        </calcite-button>
        <input
          type="file"
          accept=".kmz"
          id="inFile"
          style={{ display: "none" }}
          onChange={(e) => {
            const file = e.target.files[0];
            if (file) {
              handleKmzFile(file);
            }
          }}
        />

        <calcite-button
          style={{ marginTop: '.5em' }}
          type="submit"
          width="full"
          appearance="outline-fill"
          scale="m"
          icon-start="trash"
          kind="brand"
          onClick={handleClearKmzLayers}
        >
          Limpiar KMZ
        </calcite-button>

      </calcite-block>
    </div>
  );
};

export default KmzLoader;
