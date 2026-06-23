/// USAGE:

import { GlobalVars } from "../../layouts/map"; 
import { loadModules } from "esri-loader";

/// ('2', attributes ,layerName )
export const getNameByDomain = (code, fieldName, layerTitle) => {
    
    const capa = GlobalVars.viewMap.map.allLayers.items.filter(l => l.title == layerTitle)[0];
    let name = '';
    const field = capa.fields.filter(f => f.name === fieldName)[0];
    field.domain.codedValues.forEach(val => {
      if (val.code == code) {
        name = val.name;
      }
    });
    
    return name;
}
  
export const getNameByDomainByLayerUrl = async (code, fieldName, layerUrl) => {
  const [FeatureLayer] = await loadModules(["esri/layers/FeatureLayer"]);
  let capa = new FeatureLayer({ url: layerUrl })
  capa = await capa.load();
  
  let name = '';
  const field = capa.fields.filter(f => f.name === fieldName)[0];
  field.domain.codedValues.forEach(val => {
    if (val.code == code) {
      name = val.name;
    }
  });
  
  
  return name;
}