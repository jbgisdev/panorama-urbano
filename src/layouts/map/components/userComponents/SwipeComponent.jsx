import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { loadModules } from "esri-loader";
import { GlobalVars } from "../../sharedMapFunctions/SharedMapFunctions";

const SwipeComponent = ({ enabled }) => {
  const swipeRef = useRef(null);

  useEffect(() => {
    let swipeWidget;

    if (enabled) {
      // Lazy load Swipe si es necesario

      const loadSwipe = async () => {
        let layerTest, layerTest2;

        function findLayers(layers) {
          layers.forEach((layer) => {
            //console.log({ t: layer.title, u: layer.url });
            if (layer.title == "TRATAMIENTOS URBANISTICOS") {
              layerTest = layer;
            }
            if (layer.title == "ACTIVIDAD USOS URBANOS _ Tipo Poligono") {
              layerTest2 = layer;
            }

            if (layer.layers) {
              findLayers(layer.layers);
            }
          });
        }
        // Busca las capas en el WebMap
        findLayers(GlobalVars.viewMap.map.layers);

        // Verifica que se hayan encontrado las capas
        if (!layerTest || !layerTest2) {
          console.error(
            "No se encontraron las capas en el WebMap",
            layerTest,
            layerTest2
          );
          return;
        }

        // Espera a que se carguen
        await Promise.all([layerTest.load(), layerTest2.load()]);


        //Crear componente
        const [Swipe] = await loadModules(["esri/widgets/Swipe"]);
        swipeWidget = new Swipe({
          view: GlobalVars.viewMap,
          direction: "horizontal",
          position: 50,
          leadingLayers: [layerTest],
          trailingLayers: [layerTest2],
        });

        // Añadir el widget al mapa
        GlobalVars.viewMap.ui.add(swipeWidget);
        swipeRef.current = swipeWidget;
      };
      loadSwipe();
    }

    // Cleanup
    return () => {
      if (swipeRef.current && GlobalVars.viewMap) {
        GlobalVars.viewMap.ui.remove(swipeRef.current);
      //  swipeRef.current.destroy();
        swipeRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  return null; // No renderiza nada en el DOM de React
};

SwipeComponent.propTypes = {
  enabled: PropTypes.bool.isRequired,
 
};

export default SwipeComponent;
