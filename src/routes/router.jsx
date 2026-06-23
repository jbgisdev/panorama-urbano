import { Fragment, lazy } from "react";
import {
  Route,
  Routes,
  //BrowserRouter as Roouter,
  HashRouter,
  Navigate,
} from "react-router-dom";
import { Loadable } from "../layouts/full/shared/loadable/Loadable";
import { FullLayout } from "../layouts/full/FullLayout";
import { Validar } from "../views/index";

import { PDFViewer } from "@react-pdf/renderer";

import { NotFound } from "../layouts/notFound/NotFound";
import PlanoPdf from "../layouts/print/pdfs/planoPdf";
import { InvoiceNomenclaturaOldPDF } from "../layouts/certificates/invoices/invoice-nomenclatura-old";
import { InvoiceUsosOldPDF } from "../layouts/certificates/invoices/invoice-usos-old";
import { InvoiceAlineamientoOldPDF } from "../layouts/certificates/invoices/invoice-alineamiento-old";
import { InvoiceEdificabilidadOldPDF } from "../layouts/certificates/invoices/invoice-edificabilidad-old";

const BlankLayout = Loadable(
  lazy(() => import("../layouts/blank/BlankLayout"))
);

export const Router = () => {
  return (
    <HashRouter basename="/">
      <Fragment>
        <Routes>
          <Route element={<Navigate to="/PanoramaUrbano" />} path="/">
            {/* <Route path="/" /> */}
          </Route>

          <Route element={<FullLayout />} path="/PanoramaUrbano">
            <Route path="/PanoramaUrbano" />
            {/*  <Route path="/PanoramaUrbano/ref" exact /> */}
          </Route>

          {/* <Route element={<FullLayout />} path="/VUCE/PanoramaUrbano">
            <Route path="/VUCE/PanoramaUrbano" />
          </Route> */}

          <Route element={<FullLayout />} path="/:entidad/PanoramaUrbano/">
            <Route path="/:entidad/PanoramaUrbano/" />
          </Route>
          <Route element={<FullLayout />} path="/VUI/PanoramaUrbano/:cedula">
            <Route path="/VUI/PanoramaUrbano/:cedula" />
          </Route>

          <Route element={<BlankLayout />} path="/PanoramaUrbano/Validar">
            <Route
              path="/PanoramaUrbano/Validar/Documento"
              element={<Validar />}
            />
            <Route
              path="/PanoramaUrbano/Validar/Documento/:tipoCertificadoParam/:consecutivoParam"
              element={<Validar />} // Puedes usar el mismo componente
            />
            <Route path="/PanoramaUrbano/Validar/test" element={<Testing />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Fragment>
    </HashRouter>
  );
};

const Testing = () => {
  const image =
    "data:image/png; base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAXDIBKE0DHxgljNBAAO9TXL0Y4OHwAAAABJRU5ErkJggg==";

  return (
    /* constans.IMG_DEFAULT */
    <>
      <div style={{ width: "100%", height: "99vh" }}>
        <PDFViewer height={"100%"} width={"100%"}>
          {/* <InvoiceUsosOldPDF */}
          <PlanoPdf
            props={{
              _nombre: "XXXXXXXXXX",
              _numeroIdentificacion: "XXXXXXXXXX",
              _direccion: "XXXXXXXXXX",
              _correo: "XXXXXXXXXX",
              _image: image,
              _qr_base64_actividades: image,
              consecutivo: "41664",
              refCatastral: "010103160002000",
              nomBarrio: "BOSTON",
              nomPieza: "PRADO NORTE",
              poligono: "CAE-2",
              tratamiento: "Consolidacion",
              nivel: "Consolidacion",
              nomenclatura: "K 46 65 22 ",
              nombre: "CONSULTA",
              tpidentificacion: "CC",
              identificacion: "123456",
              idTratamiento: "11\n",
              fhingreso: "2022-12-16T16:21:59.000Z",
              curaduria: "NO",
              archivo: null,
              correo: null,
              infoaltura: null,
              direccion: "K 46 65 22",
              fechaCreacion: "2024-12-11T04:19:42.289Z",
              Capas: [],
              _predio: {
                data: {
                  _tipoUso: "PEMP",
                  _direccion: "-",
                  _referencia: "-",
                  _barrio: "-",
                  _piezaUrbana: "-",
                  _poligono: ["PR-2", "PR-3"],
                },
              },
            }}
          />
        </PDFViewer>
      </div>
    </>
  );
};

/* 
const Router = [
  {
    path: "/",
    element: `${(<FullLayout />)}`,
    // children: [{ path: "/" }],
  },
  {
    path: "/PanoramaUrbano", //jbuelvas
    element: FullLayout,
    children: [
      { path: "/PanoramaUrbano" },
      { path: "/PanoramaUrbano/ref", exact: true },
    ],
  },
];

export default Router; */
