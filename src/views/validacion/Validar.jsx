import React, { useState, useEffect, useRef } from "react";
import {
  Grid,
  Box,
  Card,
  Typography,
  Stack,
  Button,
  TextField,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Slide,
  Backdrop,
} from "@mui/material";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { Link, useFetcher } from "react-router-dom";
import ReactLoading from "react-loading";

import PageContainer from "../../../src/components/container/PageContainer";
import Logo from "../../../src/layouts/full/shared/logo/Logo";
import axios from "axios";

import colorRed from "@mui/material/colors/red";
import colorGrey from "@mui/material/colors/grey";
import ErrorIcon from "@mui/icons-material/Error";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import { InvoiceUsosPDF } from "./../../layouts/certificates/invoices/invoice-usos-val-pdf";
import { InvoicePempPDF } from "./../../layouts/certificates/invoices/invoices.pemp val";
import { InvoicePepPDF } from "./../../layouts/certificates/invoices/invoices.pep val";
import { InvoiceEdificabilidadPDF } from "./../../layouts/certificates/invoices/invoice-edificabilidad-pdf-val";
import { InvoiceAlineamientoPDF } from "./../../layouts/certificates/invoices/invoice-alineamiento-val-pdf";
import { InvoiceEstratificacionPDF } from "./../../layouts/certificates/invoices/invoice-estratificacion-val-pdf";
import { InvoiceNomenclaturaPDF } from "./../../layouts/certificates/invoices/invoice-nomenclatura-val-pdf";
import { InvoiceInstrumentosPDF } from "./../../layouts/certificates/invoices/invoice-instrumentos-val-pdf";
import { InvoiceInundacionPDF } from "../../layouts/certificates/invoices/invoice-inundacion-val-pdf";
import { InvoiceRemocionPDF } from "../../layouts/certificates/invoices/invoice-remocion-val-pdf";
import { InvoiceProteccionPDF } from "../../layouts/certificates/invoices/invoice-proteccion-pdf-val";
import { InvoiceEdificabilidadPempPDF } from "../../layouts/certificates/invoices/invoice-edificabilidad-pemp-val";
import { InvoiceClasificacionPDF } from "../../layouts/certificates/invoices/invoice-clasificacion-pdf-val";
import { InvoiceActividadesPDF } from "../../layouts/certificates/invoices/invoices-actividades-pdf-val";

import { pdf } from "@react-pdf/renderer";
import { saveAs } from "file-saver";
import apiResponseData from "./apiData/apiDataParsing";
import { Transition } from "../../global/utils/Transition";
import { constans } from "../../global";
import bg from "../../assets/images/backgrounds/galeria-barranquilla-10.jpeg";
import { formatHour } from "../../global/utils/formatHour";
import { InvoiceRiesgoPDF } from "../../layouts/certificates/invoices/invoice-riesgo-pdf-val";
import { InvoiceEspacioPDF } from "../../layouts/certificates/invoices/invoice-espacio-pdf-val";

import { generateQRCode } from "../../global/utils/generateQr";
import { InvoiceNomenclaturaOldPDF } from "../../layouts/certificates/invoices/invoice-nomenclatura-old";
import { InvoiceUsosOldPDF } from "../../layouts/certificates/invoices/invoice-usos-old";
import { InvoiceAlineamientoOldPDF } from "../../layouts/certificates/invoices/invoice-alineamiento-old";
import { InvoiceEdificabilidadOldPDF } from "../../layouts/certificates/invoices/invoice-edificabilidad-old";

import { useParams } from "react-router-dom";

import tipos_certificados from '../../global/utils/tipoCertificados.js';

var dataPdf = {
  _consecutivo: "000000",
  _qr_base64: constans.IMG_QR,
  _nombre: "",
  _numeroIdentificacion: "",
  _direccion: "",
  _correo: "",
  _referencia: "",
  _barrio: "",
  _piezaUrbana: "",
  _estrato: "",
  _nomenclatura: "",
};

export const Validar = () => {
  const params = useParams();

  const [valorTipoCertificado, setValorTipoCertificado] = useState("");
  const [tipoCertificado, setTipoCertificado] = useState("");
  const [codigoCertificado, setCodigoCertificado] = useState("");
  const [openAlert, setOpenAlert] = useState(false);
  const [colorAlert, setColorAlert] = useState(colorGrey[50]);
  const [msgAlert, setMsgAlert] = useState("");
  const [visibleInformacion, setVisibleInformacion] = useState(false);

  const [codigoVerificacion, setCodigoVerificacion] = useState("-");
  const [direccion, setDireccion] = useState("-");
  const [barrio, setBarrio] = useState("-");
  const [referencia, setReferencia] = useState("-");
  const [oldVersion, setOldVersion] = useState(false);
  const [loading, setLoading] = useState(false);
  const { tipoCertificadoParam, consecutivoParam } = params;

  var qrCode = "";

  useEffect(() => {
    console.log(tipoCertificadoParam, consecutivoParam);

    if (tipoCertificadoParam && consecutivoParam) {
      validateDocumentByParams().then((data) => {

        setMsgAlert(
          "El documento consultado SI es válido con la siguiente información:"
        );

        setCodigoVerificacion(data.consecutivo);
        setBarrio(data.nomBarrio);

        const valueCert = tipos_certificados.find(
          (c) => c.tipo == tipoCertificadoParam
        ).value;

        setValorTipoCertificado(valueCert);
        setTipoCertificado(valueCert);

        if (valueCert == "Estratificacion") {
          setDireccion(data.direccionPredio);
        } else if (valueCert == "Instrumentos") {
          setDireccion(data.direccionIga);
        } else {
          setDireccion(data.nomenclatura);
        }

        setReferencia(data.refCatastral);

        dataPdf = apiResponseData(valueCert, data);

        const fechaISO = dataPdf.fecha_creacion;

        dataPdf.fecha_creacion = formatHour(fechaISO);

        setColorAlert(colorGrey[50]);
        setVisibleInformacion(true);
        setOpenAlert(true);
      });
    }
  }, []);

  const validateDocumentByParams = async () => {
    const url_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
      }/consulta/validar/${tipoCertificadoParam}/${consecutivoParam}/`;

    try {
      const res = await axios.get(url_web_service);
      return res.data;
    } catch (error) {
      console.log(error);
    }
  };

  const handleChangeOldVersion = (event) => {
    setOldVersion(event.target.checked);
  };

  const handleChangeTipoCertificado = (event) => {
    setValorTipoCertificado(event.target.value);
  };

  const handleChangeCodigoVerificacion = (event) => {
    setCodigoCertificado(event.target.value);
  };

  const handleCloseAlert = () => {
    setOpenAlert(false);
  };

  const validarDocumento = async () => {
    let url_web_service = "";
    let old_web_service = "";

    if (valorTipoCertificado == "") {
      setMsgAlert("Seleccione el Tipo de Certificado");
      setCodigoVerificacion("-");
      setReferencia("-");
      setDireccion("-");
      setBarrio("-");

      setColorAlert(colorGrey[50]);
      setVisibleInformacion(false);
      setOpenAlert(true);
      return;
    }
    if (codigoCertificado == "") {
      setMsgAlert("Digite el Código de Verificación");
      setCodigoVerificacion("-");
      setReferencia("-");
      setDireccion("-");
      setBarrio("-");

      setColorAlert(colorGrey[50]);
      setVisibleInformacion(false);
      setOpenAlert(true);
      return;
    }

    switch (valorTipoCertificado) {
      case "Usos":
        setTipoCertificado("Reporte de Usos de Suelos");
        /**URL DE CONSULTA CERTIFICADOS ACTUALES */
        url_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/validar/usoDeSuelos/${codigoCertificado}/`;

        /**URL DE CONSULTA CERTIFICADOS ANTIGUOS */
        old_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/validar/old/usoDeSuelos/${codigoCertificado}/`;
        break;
      case "Edificabilidad":
        setTipoCertificado("Reporte de Edificabilidad");
        url_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          //}/consulta/certificado/edificabilidad/${codigoCertificado}`;
          }/consulta/validar/edificabilidad/${codigoCertificado}`;

        old_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/validar/old/edificabilidad/${codigoCertificado}/`;
        break;
      case "Alineamiento":
        setTipoCertificado("Reporte de Alineamiento");
        url_web_service = `${
          //import.meta.env.VITE_REACT_APP_API_URL
          import.meta.env.VITE_REACT_APP_API_URL_ALT
          //}/consulta/certificado/alineamiento/${codigoCertificado}`;
          }/consulta/validar/alineamiento/${codigoCertificado}`;
        old_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/validar/old/alineamiento/${codigoCertificado}/`;

        break;
      case "Estratificacion":
        setTipoCertificado("Certificado de Estratificación");
        url_web_service = `${
          //import.meta.env.VITE_REACT_APP_API_URL
          import.meta.env.VITE_REACT_APP_API_URL_ALT
          //}/consulta/certificado/estratificacion/${codigoCertificado}`;
          }/consulta/validar/estratificacion/${codigoCertificado}`;

        break;
      case "Nomenclatura":
        setTipoCertificado("Certificado de Nomenclatura");
        url_web_service = `${
          //import.meta.env.VITE_REACT_APP_API_URL
          import.meta.env.VITE_REACT_APP_API_URL_ALT
          //}/consulta/certificado/nomenclatura/${codigoCertificado}`;
          }/consulta/validar/nomenclatura/${codigoCertificado}`;

        old_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/validar/old/nomenclatura/${codigoCertificado}/`;
        break;
      case "Instrumentos":
        setTipoCertificado("Reporte de Instrumentos de Planificación");
        url_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          //}/consulta/certificado/planificacion/${codigoCertificado}`;
          }/consulta/validar/instrumentos/${codigoCertificado}`;
        break;

      case "Inundacion":
        setTipoCertificado("Certificado de Amenaza de Inundacion");
        url_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/validar/inundacion/${codigoCertificado}`;
        break;

      case "Remocion":
        setTipoCertificado("Certificado de Amenaza de Remoción en Masa");
        url_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/validar/remocion/${codigoCertificado}`;
        break;
      case "SuelosProt":
        setTipoCertificado("Certificado de Suelos de Protección");
        url_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/validar/suelosProteccion/${codigoCertificado}`;
        break;
      case "RiesgoRe":
        setTipoCertificado("Certificado de Riesgo de Remoción en Masa");
        url_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/validar/riesgoRemocion/${codigoCertificado}`;
        break;

      case "Espacio":
        setTipoCertificado("Certificado de Espacio Público");
        url_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/validar/espacioPublico/${codigoCertificado}`;
        break;

      case "Actividades":
        setTipoCertificado("Listado de Actividades de Uso");
        url_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/validar/actividades/${codigoCertificado}`;
        break;
      case "Clasificacion":
        setTipoCertificado("Certificado de Clasificacion de Usos");
        url_web_service = `${import.meta.env.VITE_REACT_APP_API_URL_ALT
          }/consulta/validar/clasificacion/${codigoCertificado}`;
        break;

      default:
    }

    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: url_web_service,
      headers: {},
    };

    if (valorTipoCertificado == "Test") {
      setVisibleInformacion(true);
      setOpenAlert(true);
      return;
    }

    /**
     * Caso para certificados viejos
     */
    if (oldVersion) {
      //
      if (old_web_service == "") {
        setOpenAlert(true);
        setMsgAlert("El documento consultado NO es válido");
        setCodigoVerificacion("-");
        setReferencia("-");
        setDireccion("-");
        setBarrio("-");

        setColorAlert(colorRed[100]);
        setVisibleInformacion(false);

        return;
      }

      try {
        setLoading(true);
        let response = await axios.get(old_web_service);
        setLoading(false);

        if (response.status === 200) {
          setMsgAlert(
            "El documento consultado SI es válido con la siguiente información:"
          );

          setCodigoVerificacion(response.data.consecutivo);
          setBarrio(response.data.nomBarrio ?? response.data.barrio);

          setDireccion(response.data.direcc ?? response.data.direccion);

          setReferencia(
            response.data.refCatastral ?? response.data.refcatastral
          );

          dataPdf = response.data;
          const fechaISO = dataPdf.fechaCreacion;
          dataPdf.fechaCreacion = formatHour(fechaISO);

          setColorAlert(colorGrey[50]);
          setVisibleInformacion(true);
        } else {
          setVisibleInformacion(false);
          setMsgAlert("El documento consultado NO es válido");
          setCodigoVerificacion("-");
          setReferencia("-");
          setDireccion("-");
          setBarrio("-");

          setColorAlert(colorRed[100]);
        }

        setOpenAlert(true);
      } catch (error) {
        console.error(error);
      }

      /**Para certificados actuales */
    } else {
      try {
        setLoading(true);
        let response = await axios.request(config);
        setLoading(false);

        if (response.status == 200) {
          setMsgAlert(
            "El documento consultado SI es válido con la siguiente información:"
          );

          //response.data = response.data.certificado;

          /*let barrio = "";
              if (data.p_nom_barrio) {
                barrio = data.p_nom_barrio;
              } else {
                barrio = data.p_barrio;
              }
              */
          setCodigoVerificacion(response.data.consecutivo);
          setBarrio(response.data.nomBarrio);

          if (
            valorTipoCertificado == "Usos" ||
            valorTipoCertificado == "Alineamiento" ||
            valorTipoCertificado == "Nomenclatura" ||
            valorTipoCertificado == "Inundacion" ||
            valorTipoCertificado == "Remocion" ||
            valorTipoCertificado == "SuelosProt" ||
            valorTipoCertificado == "Usos" ||
            valorTipoCertificado == "Edificabilidad" ||
            valorTipoCertificado == "RiesgoRe" ||
            valorTipoCertificado == "Espacio" ||
            valorTipoCertificado == "Actividades" ||
            valorTipoCertificado == "Clasificacion"
          ) {
            setDireccion(response.data.nomenclatura);
          } else if (valorTipoCertificado == "Estratificacion") {
            setDireccion(response.data.direccionPredio);
          } else if (valorTipoCertificado == "Instrumentos") {
            setDireccion(response.data.direccionIga);
          }

          setReferencia(response.data.refCatastral);
          /*
             
              
    
              if (data.p_refcatastral) {
              } else {
                if (data.p_ref_catastral) {
                  setReferencia(data.p_ref_catastral);
                }
              }
    
              dataPdf = apiResponseData(valorTipoCertificado, data);
    
              dataPdf._nombre = data.p_nombre;
              dataPdf._numeroIdentificacion = data.p_identificacion;
              dataPdf._referencia = data.p_ref_catastral;
              dataPdf._direccion = data.p_direccion;
              dataPdf._barrio = barrio; */
          dataPdf = apiResponseData(valorTipoCertificado, response.data);

          const fechaISO = dataPdf.fecha_creacion;
          dataPdf.fecha_creacion = formatHour(fechaISO);

          setColorAlert(colorGrey[50]);
          setVisibleInformacion(true);
        } else {
          setVisibleInformacion(false);
          setMsgAlert("El documento consultado NO es válido");
          setCodigoVerificacion("-");
          setReferencia("-");
          setDireccion("-");
          setBarrio("-");

          setColorAlert(colorRed[100]);
        }

        //setVisibleInformacion(true);
        setOpenAlert(true);
      } catch (error) {
        setLoading(false);
        console.info(error);

        if (error.message.includes("404")) {
          setOpenAlert(true);
          setMsgAlert("El documento consultado NO es válido");
          setCodigoVerificacion("-");
          setReferencia("-");
          setDireccion("-");
          setBarrio("-");

          setColorAlert(colorRed[100]);
          setVisibleInformacion(false);
          return;
        } else {
          setVisibleInformacion(false);
          setMsgAlert("Error en la consulta, verifique los datos ingresados");
          setColorAlert(colorGrey[50]);
          setOpenAlert(true);
        }
      }
    }
  };

  const generatePDFDocument = async () => {
    let nombre_certificado = "";
    let response_qr = null;
    const href = window.location.href; /* .substring(
      0,
      window.location.href.length - 4
    ); */
    const href_validar = href;
    dataPdf._consecutivo = codigoVerificacion;

    qrCode = await generateQRCode(href_validar, "Q");

    dataPdf.HREF = href;

    let data_qr;
    let config_qr;
    let blobPdf;
    let result;

    switch (valorTipoCertificado) {
      ///* GENERAR PDF USO DE SUELOS
      case "Usos":
        nombre_certificado = "Reporte de Usos de Suelos";

        if (oldVersion) {
          blobPdf = await pdf(InvoiceUsosOldPDF(dataPdf));
          blobPdf.updateContainer(InvoiceUsosOldPDF(dataPdf));
          result = await blobPdf.toBlob();
        } else {
          dataPdf._qr_base64 = qrCode;

          if (!dataPdf.nombrel) {
            dataPdf.nombrel = "POT";
          }

          if (dataPdf.nombrel == "POT") {
            blobPdf = await pdf(InvoiceUsosPDF(dataPdf));
            blobPdf.updateContainer(InvoiceUsosPDF(dataPdf));
            result = await blobPdf.toBlob();
          } else if (dataPdf.nombrel == "PEP") {
            blobPdf = await pdf(InvoicePepPDF(dataPdf));
            blobPdf.updateContainer(InvoicePepPDF(dataPdf));
            result = await blobPdf.toBlob();
          } else if (dataPdf.nombrel == "PEMP") {
            blobPdf = await pdf(InvoicePempPDF(dataPdf));
            blobPdf.updateContainer(InvoicePempPDF(dataPdf));
            result = await blobPdf.toBlob();
          }
        }

        saveAs(result, `${nombre_certificado} - ${referencia}.pdf`);
        break;
      ///* GENERAR PDF EDIFICABILIDAD
      case "Edificabilidad":
        nombre_certificado = "Certificado de Edificabilidad";

        if (oldVersion) {
          blobPdf = await pdf(InvoiceEdificabilidadOldPDF(dataPdf));
          blobPdf.updateContainer(InvoiceEdificabilidadOldPDF(dataPdf));
          result = await blobPdf.toBlob();
        } else {
          dataPdf._qr_base64 = qrCode;
          console.log(dataPdf);

          if (dataPdf.infoaltura?.p_altura_maxima) {
            blobPdf = await pdf(InvoiceEdificabilidadPempPDF(dataPdf));
            blobPdf.updateContainer(InvoiceEdificabilidadPempPDF(dataPdf));
            result = await blobPdf.toBlob();
          } else {
            blobPdf = await pdf(InvoiceEdificabilidadPDF(dataPdf));
            blobPdf.updateContainer(InvoiceEdificabilidadPDF(dataPdf));
            result = await blobPdf.toBlob();
          }
        }

        saveAs(result, `${nombre_certificado} ${referencia}.pdf`);

        break;

      ///* GENERAR PDF Alineamiento
      case "Alineamiento":
        nombre_certificado = "Reporte de Alineamiento";

        if (oldVersion) {
          blobPdf = await pdf(InvoiceAlineamientoOldPDF(dataPdf));
          blobPdf.updateContainer(InvoiceAlineamientoOldPDF(dataPdf));
          result = await blobPdf.toBlob();
        } else {
          dataPdf._qr_base64 = qrCode;

          blobPdf = await pdf(InvoiceAlineamientoPDF(dataPdf));
          blobPdf.updateContainer(InvoiceAlineamientoPDF(dataPdf));
          result = await blobPdf.toBlob();
        }
        saveAs(result, `${nombre_certificado} ${referencia}.pdf`);
        break;

      ///* GENERAR PDF Estratificacion
      case "Estratificacion":
        nombre_certificado = "Certificado de Estratificación";

        dataPdf._qr_base64 = qrCode;

        blobPdf = await pdf(InvoiceEstratificacionPDF(dataPdf));
        blobPdf.updateContainer(InvoiceEstratificacionPDF(dataPdf));
        result = await blobPdf.toBlob();

        saveAs(result, `${nombre_certificado} ${referencia}.pdf`);
        break;

      ///* GENERAR PDF Nomenclatura
      case "Nomenclatura":
        nombre_certificado = "Certificado de Nomenclatura";

        if (oldVersion) {
          blobPdf = await pdf(InvoiceNomenclaturaOldPDF(dataPdf));
          blobPdf.updateContainer(InvoiceNomenclaturaOldPDF(dataPdf));
          result = await blobPdf.toBlob();
        } else {
          dataPdf._qr_base64 = qrCode;

          blobPdf = await pdf(InvoiceNomenclaturaPDF(dataPdf));
          blobPdf.updateContainer(InvoiceNomenclaturaPDF(dataPdf));
          result = await blobPdf.toBlob();
        }
        saveAs(result, `${nombre_certificado} ${referencia}.pdf`);

        break;

      ///* GENERAR PDF Instrumentos
      case "Instrumentos":
        nombre_certificado = "Reporte de Instrumentos de Planificacion";

        dataPdf._qr_base64 = qrCode;

        blobPdf = await pdf(InvoiceInstrumentosPDF(dataPdf));
        blobPdf.updateContainer(InvoiceInstrumentosPDF(dataPdf));
        result = await blobPdf.toBlob();

        saveAs(result, `${nombre_certificado} ${referencia}.pdf`);
        break;

      ///* GENERAR PDF Inundacion
      case "Inundacion":
        nombre_certificado = "Certificado de Amenaza de Inundacion";

        dataPdf._qr_base64 = qrCode;

        blobPdf = await pdf(InvoiceInundacionPDF(dataPdf));
        blobPdf.updateContainer(InvoiceInundacionPDF(dataPdf));
        result = await blobPdf.toBlob();

        saveAs(result, `${nombre_certificado} ${referencia}.pdf`);

        break;

      ///* GENERAR PDF Remocion
      case "Remocion":
        nombre_certificado = "Certificado de Amenaza de Remocion en Masa";

        dataPdf._qr_base64 = qrCode;
        blobPdf = await pdf(InvoiceRemocionPDF(dataPdf));
        blobPdf.updateContainer(InvoiceRemocionPDF(dataPdf));
        result = await blobPdf.toBlob();

        saveAs(result, `${nombre_certificado} ${referencia}.pdf`);

        break;

      ///* GENERAR PDF RiesgoRe
      case "RiesgoRe":
        nombre_certificado = "Certificado de Riesgo de Remocion en Masa";

        dataPdf._qr_base64 = qrCode;

        blobPdf = await pdf(InvoiceRiesgoPDF(dataPdf));
        blobPdf.updateContainer(InvoiceRiesgoPDF(dataPdf));
        result = await blobPdf.toBlob();

        saveAs(result, `${nombre_certificado} ${referencia}.pdf`);

        break;

      ///* GENERAR PDF SuelosProt
      case "SuelosProt":
        nombre_certificado = "Certificado de Suelos de Proteccion";

        dataPdf._qr_base64 = qrCode;

        blobPdf = await pdf(InvoiceProteccionPDF(dataPdf));
        blobPdf.updateContainer(InvoiceProteccionPDF(dataPdf));
        result = await blobPdf.toBlob();

        saveAs(result, `${nombre_certificado} ${referencia}.pdf`);

        break;

      ///* GENERAR PDF Espacio Publico
      case "Espacio":
        nombre_certificado = "Certificado de Espacio Público";

        dataPdf._qr_base64 = qrCode;

        blobPdf = await pdf(InvoiceEspacioPDF(dataPdf));
        blobPdf.updateContainer(InvoiceEspacioPDF(dataPdf));
        result = await blobPdf.toBlob();

        saveAs(result, `${nombre_certificado} ${referencia}.pdf`);

        break;
      case "Actividades": {
        nombre_certificado = "Listado de Actividades de Uso";

        const polCases = {
          POT: "simbolo",
          PEP: "id_poligono",
          PEMP: "apm_poli_normativo",
        };

        dataPdf.actividades = dataPdf.actividades.reduce((acc, item) => {
          const poligono = item[polCases[dataPdf.tipoPoligono]]; // Obtener el polígono

          if (!acc[poligono]) {
            acc[poligono] = []; // Inicializar array si no existe
          }

          acc[poligono].push(item); // Agregar el item al polígono correspondiente
          return acc;
        }, {});

        dataPdf._qr_base64 = qrCode;

        blobPdf = await pdf(InvoiceActividadesPDF(dataPdf));
        blobPdf.updateContainer(InvoiceActividadesPDF(dataPdf));
        result = await blobPdf.toBlob();

        saveAs(result, `${nombre_certificado} ${referencia}.pdf`);

        break;
      }
      case "Clasificacion":
        nombre_certificado = "Certificado de Clasificacion de Suelo";

        dataPdf._qr_base64 = qrCode;

        blobPdf = await pdf(InvoiceClasificacionPDF(dataPdf));
        blobPdf.updateContainer(InvoiceClasificacionPDF(dataPdf));
        result = await blobPdf.toBlob();

        saveAs(result, `${nombre_certificado} ${referencia}.pdf`);

        break;
      default:
    }
  };

  return (
    <PageContainer
      title="Validar Certificados"
      description="Validar Certificados"
    >
      <Box
        sx={{
          position: "relative",
          //    background: "radial-gradient(#d2f1df, #d3d7fa, #bad8f4)",
        }}
      >
        <img
          src={bg}
          style={{
            top: 0,
            width: "100%",
            position: "absolute",
            objectFit: "cover",
            filter: "drop-shadow(-100px -10px green) blur(.3em)",
            height: "100%",
          }}
        />
        <Grid
          container
          spacing={0}
          justifyContent="center"
          sx={{ height: "100vh" }}
        >
          <Grid
            item
            xs={12}
            sm={12}
            lg={4}
            xl={3}
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Card
              elevation={9}
              sx={{ p: 4, zIndex: 1, width: "100%", maxWidth: "500px" }}
            >
              <Box display="flex" alignItems="center" justifyContent="center">
                <Logo />
              </Box>
              <Grid container spacing={2}>
                <Grid item xs={12} textAlign="justify">
                  <Stack direction="row" spacing={1} mt={3}>
                    <Typography
                      color="textSecondary"
                      variant="h6"
                      fontWeight="400"
                    >
                      Compruebe la autenticidad de un certificado y/o reporte
                      seleccionando el tipo de documento y digitanto el código
                      de verificación ubicado en la parte superior derecha del
                      documento.
                    </Typography>
                  </Stack>
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    id="outlined-select-currency"
                    select
                    label="Tipo de Documento"
                    value={valorTipoCertificado}
                    onChange={handleChangeTipoCertificado}
                    fullWidth
                  >
                    {tipos_certificados.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    id="outlined-basic"
                    label="Código de Verificación"
                    variant="outlined"
                    size="medium"
                    value={codigoCertificado}
                    onChange={handleChangeCodigoVerificacion}
                    fullWidth
                  />
                </Grid>
              </Grid>

              <Grid item xs={12}>
                <br />
                {[
                  "Usos",
                  "Edificabilidad",
                  "Alineamiento",
                  "Nomenclatura",
                ].includes(valorTipoCertificado) && (
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={oldVersion}
                          onChange={handleChangeOldVersion}
                        />
                      }
                      label="El certificado es de una versión antigua de Panorama Urbano (Antes de Dic. 2024)"
                    />
                  )}

                <br />

                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  size="large"
                  onClick={validarDocumento}
                >
                  Validar Certificado
                </Button>
                <Stack
                  direction="row"
                  justifyContent="center"
                  spacing={1}
                  mt={3}
                >
                  <Typography
                    color="textSecondary"
                    variant="h6"
                    fontWeight="400"
                  >
                    Ir a
                  </Typography>
                  <Typography
                    component={Link}
                    to="/PanoramaUrbano"
                    fontWeight="500"
                    sx={{
                      textDecoration: "none",
                      color: "primary.main",
                    }}
                  >
                    Panorama Urbano
                  </Typography>
                </Stack>
              </Grid>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Alert */}
      <Dialog
        open={openAlert}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleCloseAlert}
        aria-describedby="alert-dialog-slide-description"
      /*   PaperProps={{
        style: {
          backgroundColor: `${colorAlert}`,
        },
      }} */
      >
        <DialogTitle>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "start",
              alignItems: "center",
              gap: ".5em",
            }}
          >
            {!visibleInformacion ? (
              <ErrorIcon color="error" />
            ) : (
              <CheckCircleIcon color="primary" />
            )}
            <span style={{ color: !visibleInformacion ? "red" : "green" }}>
              Validar
            </span>
          </div>
        </DialogTitle>
        <DialogContent dividers>
          {msgAlert}

          {visibleInformacion ? (
            <Grid>
              <br />
              <Typography fontSize={12} fontWeight="bold">
                Tipo de Certificado:{" "}
                <strong style={{ color: "green", fontSize: "14px" }}>
                  {tipoCertificado}
                </strong>
              </Typography>
              <Typography fontSize={12} fontWeight="bold">
                Código de Verificación:{" "}
                <strong style={{ color: "green", fontSize: "14px" }}>
                  {codigoVerificacion}
                </strong>
              </Typography>
              <Typography fontSize={12} fontWeight="bold">
                Referencia Catastral:{" "}
                <strong style={{ color: "green", fontSize: "14px" }}>
                  {referencia}
                </strong>
              </Typography>
              <Typography fontSize={12} fontWeight="bold">
                Dirección:
                <strong style={{ color: "green", fontSize: "14px" }}>
                  {(direccion || "").toUpperCase()}
                </strong>
              </Typography>
              <Typography fontSize={12} fontWeight="bold">
                Barrio:
                <strong style={{ color: "green", fontSize: "14px" }}>
                  {(barrio || "").toUpperCase()}
                </strong>
              </Typography>
              <br />

              <Grid textAlign="center">
                <Button
                  sx={{
                    bgcolor: `${"certificate.primary"}`,
                    textAlign: "right",
                  }}
                  variant="contained"
                  size="large"
                  // startIcon={<FileDownloadIcon />}
                  onClick={generatePDFDocument}
                >
                  Descargar Certificado
                </Button>
              </Grid>
            </Grid>
          ) : null}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseAlert}>Cerrar</Button>
        </DialogActions>
      </Dialog>
      <Backdrop
        //className={classes.backdrop}
        sx={{
          backgroundColor: "#000000AA",
          zIndex: 1,
        }}
        open={loading}
      >
        <ReactLoading
          type="bubbles"
          color="#239B48"
          width={"6em"}
          height={"6em"}
        />
      </Backdrop>
    </PageContainer>
  );
};
