import { act, useEffect, useRef } from "react";
import {
  AlineamientoItem,
  EdificabilidadItem,
  EstratificacionItem,
  InstrumentosItem,
  NomenclaturaItem,
  RiesgoInundacionItem,
  AmenazaRemocionItem,
  RiesgoRemocionItem,
} from "./index";

export const AccordionItem = (props) => {
  const contentEl = useRef();
  const {
    handleToggle,
    active,
    faq,
    datosPredio,
    listaEdificabilidadBasica,
    listaEdificabilidadMaxima,
    listaEdificabilidades,
    handleOpenAlertError,
    handleSetFormulario,
    setAlineamientoData
  } = props;
  const { header, id, text } = faq;

  return (
    <div className="rc-accordion-card" style={{ width: "100%" }}>
      <div className="rc-accordion-header">
        <div
          className={`rc-accordion-toggle p-3 ${active === id ? "active" : ""}`}
          onClick={() => handleToggle(id)}
        >
          <h5 className="rc-accordion-title">{header}</h5>
          <i className="fa fa-chevron-down rc-accordion-icon"></i>
        </div>
      </div>
      <div
        ref={contentEl}
        className={`rc-collapse ${active === id ? "show" : ""}`}
        style={{
          transition: "all 1s ease",
          height: active === id ? "fit-content" : "0px",
          WebkitTransition: "all 1s ease",
          msTransition: "all 1s ease",

          MozAnimation: "all 1s ease",

          /*  contentEl.current != undefined
                    ? contentEl.current.scrollHeight
                    : "0px", */
        }}
      >
        <div className="rc-accordion-body">
          {text == "Estrato" ? (
            <EstratificacionItem
              datos={datosPredio.data._estratificacion}
              handleOpenAlertError={handleOpenAlertError}
              handleSetFormulario={handleSetFormulario}
            />
          ) : text == "Nomenclatura" ? (
            <NomenclaturaItem
              datos={datosPredio.data._nomenclatura}
              handleOpenAlertError={handleOpenAlertError}
              handleSetFormulario={handleSetFormulario}
            />
          ) : text == "Instrumentos" ? (
            <InstrumentosItem
              datos={{ipt: datosPredio.data._instrumentos, pp: datosPredio.data._planesParciales}}
              handleOpenAlertError={handleOpenAlertError}
              handleSetFormulario={handleSetFormulario}
            />
          ) : text == "Alineamiento" ? (
            <AlineamientoItem
              datos={datosPredio.data._alineamiento}
              handleOpenAlertError={handleOpenAlertError}
                    handleSetFormulario={handleSetFormulario}
                    setAlineamientoData={setAlineamientoData}
            />
          ) : text == "Edificabilidad" ? (
            <EdificabilidadItem
              datos={{...datosPredio}}
              listaEdificabilidadBasica={listaEdificabilidadBasica}
              listaEdificabilidadMaxima={listaEdificabilidadMaxima}
              listaEdificabilidades={listaEdificabilidades}
              handleOpenAlertError={handleOpenAlertError}
              handleSetFormulario={handleSetFormulario}
            />
          ) : text == "Inundacion" ? (
            <RiesgoInundacionItem
              datos={datosPredio.data._inundacion}
              handleOpenAlertError={handleOpenAlertError}
              handleSetFormulario={handleSetFormulario}
            />
          ) : text == "Remocion" ? (
            <AmenazaRemocionItem
              datos={datosPredio.data._remocion}
              handleOpenAlertError={handleOpenAlertError}
              handleSetFormulario={handleSetFormulario}
            />
          ) : text == "Riesgo" ? (
            <RiesgoRemocionItem
              datos={datosPredio.data._riesgoRemocion}
              handleOpenAlertError={handleOpenAlertError}
              handleSetFormulario={handleSetFormulario}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
};
