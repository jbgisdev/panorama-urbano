import { constans } from "../../../global";

const apiResponseData = (valorTipoCertificado, data) => {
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
  if (valorTipoCertificado == "Usos") {
    /* dataPdf["p_id_act_eco"] = data.p_id_act_eco;
    dataPdf["p_direccion"] = data.p_direccion;
    dataPdf["p_nombre"] = data.p_nombre;
    dataPdf["p_tpidentificacion"] = data.p_tpidentificacion;
    dataPdf["p_identificacion"] = data.p_identificacion;
    dataPdf["p_nombreL"] = data.p_nombreL;
    dataPdf["p_barrio"] = data.p_barrio;
    dataPdf["p_pieza"] = data.p_pieza;
    dataPdf["p_refcatastral"] = data.p_refcatastral;
    dataPdf["p_poligonoP"] = data.p_poligonoP;
    dataPdf["p_nom_actividad"] = data.p_nom_actividad;
    dataPdf["p_grupo"] = data.p_grupo;
    dataPdf["p_nom_act_economica"] = data.p_nom_act_economica;
    dataPdf["p_local"] = data.p_local;
    dataPdf["p_zona"] = data.p_zona;
    dataPdf["p_distrital"] = data.p_distrital;
    dataPdf["p_metropolitana"] = data.p_metropolitana;
    dataPdf["p_localMI"] = data.p_localMI;
    dataPdf["p_localMA"] = data.p_localMA;
    dataPdf["p_zonaMA"] = data.p_zonaMA;
    dataPdf["p_zonaMI"] = data.p_zonaMI;
    dataPdf["p_distritalMA"] = data.p_distritalMA;
    dataPdf["p_distritalMI"] = data.p_distritalMI;
    dataPdf["p_metropolitanaMA"] = data.p_metropolitanaMA;
    dataPdf["p_metropolitanaMI"] = data.p_metropolitanaMI;
    dataPdf["p_archivo"] = data.p_archivo;
    dataPdf["p_fecha"] = data.p_fecha;
    dataPdf["p_correo"] = data.p_correo;
    dataPdf["p_nomenclatura"] = data.p_nomenclatura;
    dataPdf["p_subgrupo"] = data.p_subgrupo;
    dataPdf["p_descripcionActividad"] = data.p_descripcionActividad; */
    {
      dataPdf["consecutivo"] = data.consecutivo;
      dataPdf["idActEco"] = data.idActEco;
      dataPdf["direccion"] = data.direccion;
      dataPdf["nombre"] = data.nombre;
      dataPdf["tpidentificacion"] = data.tpidentificacion;
      dataPdf["identificacion"] = data.identificacion;
      dataPdf["nombrel"] = data.nombrel;
      dataPdf["nomenclatura"] = data.nomenclatura;
      dataPdf["nomBarrio"] = data.nomBarrio;
      dataPdf["pieza"] = data.pieza;
      dataPdf["refCatastral"] = data.refCatastral;
      dataPdf["poligono"] = data.poligono;
      dataPdf["nomActividad"] = data.nomActividad;
      dataPdf["grupo"] = data.grupo;
      dataPdf["nomActEconomica"] = data.nomActEconomica;
      dataPdf["local"] = data.local;
      dataPdf["zona"] = data.zona;
      dataPdf["distrital"] = data.distrital;
      dataPdf["metropolitana"] = data.metropolitana;
      dataPdf["fecha"] = data.fecha;
      dataPdf["localmi"] = data.localmi;
      dataPdf["localma"] = data.localma;
      dataPdf["zonama"] = data.zonama;
      dataPdf["zonami"] = data.zonami;
      dataPdf["distritalma"] = data.distritalma;
      dataPdf["distritalmi"] = data.distritalmi;
      dataPdf["metropolitanama"] = data.metropolitanama;
      dataPdf["metropolitanami"] = data.metropolitanami;
      dataPdf["subgrupo"] = data.subgrupo;
      dataPdf["concepto"] = data.concepto;
      dataPdf["nivelTratamiento"] = data.nivelTratamiento;
      dataPdf["correo"] = data.correo;
      dataPdf["fecha_creacion"] = data.fecha_creacion;
    }
  } else if (valorTipoCertificado == "Edificabilidad") {
    /*   dataPdf["p_archivo"] = data.p_archivo;
    dataPdf["p_consecutivo"] = data.p_consecutivo;
    dataPdf["p_correo"] = data.p_correo;
    dataPdf["p_curaduria"] = data.p_curaduria;
    dataPdf["p_direccion"] = data.p_direccion;
    dataPdf["p_direccion_igac"] = data.p_direccion_igac;
    dataPdf["p_fhingreso"] = data.p_fhingreso;
    dataPdf["p_id_tratamiento"] = data.p_id_tratamiento;
    dataPdf["p_identificacion"] = data.p_identificacion;
    dataPdf["p_nivel"] = data.p_nivel;
    dataPdf["p_nom_barrio"] = data.p_nom_barrio;
    dataPdf["p_nom_pieza"] = data.p_nom_pieza;
    dataPdf["p_nombre"] = data.p_nombre;
    dataPdf["p_poligono"] = data.p_poligono;
    dataPdf["p_refcatastral"] = data.p_refcatastral;
    dataPdf["p_tipo_identificacion"] = data.p_tipo_identificacion;
    dataPdf["p_tratamiento"] = data.p_tratamiento;
    dataPdf["p_nomenclatura"] = data.p_nomenclatura;
    dataPdf["p_infoalrura"] = JSON.parse(data.p_infoalrura);
    */

    dataPdf["consecutivo"] = data.consecutivo;
    dataPdf["refCatastral"] = data.refCatastral;
    dataPdf["direccion"] = data.direccion;
    dataPdf["nomBarrio"] = data.nomBarrio;
    dataPdf["nomPieza"] = data.nomPieza;
    dataPdf["poligono"] = data.poligono;
    dataPdf["tratamiento"] = data.tratamiento;
    dataPdf["nivel"] = data.nivel;
    dataPdf["nomenclatura"] = data.nomenclatura;
    dataPdf["nombre"] = data.nombre;
    dataPdf["tpidentificacion"] = data.tpidentificacion;
    dataPdf["identificacion"] = data.identificacion;
    dataPdf["idTratamiento"] = data.idTratamiento;
    dataPdf["fhingreso"] = data.fhingreso;
    dataPdf["curaduria"] = data.curaduria;
    dataPdf["correo"] = data.correo;
    dataPdf["infoaltura"] = JSON.parse(data.infoaltura);
    dataPdf["fecha_creacion"] = data.fecha_creacion;
  } else if (valorTipoCertificado == "Alineamiento") {
    dataPdf["consecutivo"] = data.consecutivo;
    dataPdf["nomenclatura"] = data.nomenclatura;
    dataPdf["refCatastral"] = data.refCatastral;
    dataPdf["nomBarrio"] = data.nomBarrio;
    dataPdf["nomPieza"] = data.nomPieza;
    dataPdf["nomPerfil"] = data.nomPerfil;
    dataPdf["nomPerfil2"] = data.nomPerfil2;
    dataPdf["nomPerfil3"] = data.nomPerfil3;
    dataPdf["nomPerfil4"] = data.nomPerfil4;
    dataPdf["nomVia"] = data.nomVia;
    dataPdf["nomVia2"] = data.nomVia2;
    dataPdf["nomVia3"] = data.nomVia3;
    dataPdf["nomVia4"] = data.nomVia4;
    dataPdf["jerarquia"] = data.jerarquia;
    dataPdf["evLb"] = data.evLb;
    dataPdf["lbLp"] = data.lbLp;
    dataPdf["lbLc"] = data.lbLc;
    dataPdf["lbLc2"] = data.lbLc2;
    dataPdf["lbLc3"] = data.lbLc3;
    dataPdf["lbLc4"] = data.lbLc4;
    dataPdf["direccion"] = data.direccion;
    dataPdf["nombre"] = data.nombre;
    dataPdf["tpidentificacion"] = data.tpidentificacion;
    dataPdf["identificacion"] = data.identificacion;
    dataPdf["fhingreso"] = data.fhingreso;
    dataPdf["lbLcf"] = data.lbLcf;
    dataPdf["tratamiento"] = data.tratamiento;
    dataPdf["poligono"] = data.poligono;
    dataPdf["idPredio"] = data.idPredio;
    dataPdf["curaduria"] = data.curaduria;
    dataPdf["radicado"] = data.radicado;
    dataPdf["ladoManzanaPr"] = data.ladoManzanaPr;
    dataPdf["manzanaCo"] = data.manzanaCo;
    dataPdf["codigoAnt"] = data.codigoAnt;
    dataPdf["afectacion"] = data.afectacion;
    dataPdf["siNo"] = data.siNo;
    dataPdf["correo"] = data.correo;
    dataPdf["fecha_creacion"] = data.fecha_creacion;

    const row1 = [data.nomVia, data.nomPerfil, data.lbLc];
    const row2 = [data.nomVia2, data.nomPerfil2, data.lbLc2];
    const row3 = [data.nomVia3, data.nomPerfil3, data.lbLc3];
    const row4 = [data.nomVia4, data.nomPerfil4, data.lbLc4];

    const rows = [row1, row2, row3, row4];
    const dataAl = [];

    rows.forEach((row) => {
      const status = row.some((value) => {
        return value == "" || value == " ";
      });

      if (!status) {
        dataAl.push(row);
      }
    });

    dataPdf.alineamientoData = dataAl;
  } else if (valorTipoCertificado == "Estratificacion") {
    /*   dataPdf["p_archivo"] = data.p_archivo;
    dataPdf["p_barrio"] = data.p_barrio;
    dataPdf["p_consecutivo"] = data.p_consecutivo;
    dataPdf["p_correo"] = data.p_correo;
    dataPdf["p_direccion"] = data.p_direccion;
    dataPdf["p_direccion_igac"] = data.p_direccion_igac;
    dataPdf["p_identificacion"] = data.p_identificacion;
    dataPdf["p_nom_pieza"] = data.p_nom_pieza;
    dataPdf["p_nombre"] = data.p_nombre;
    dataPdf["p_ref_catastral"] = data.p_ref_catastral;
    dataPdf["p_tipo_estratificacion"] = data.p_tipo_estratificacion;
    dataPdf["p_tipo_identificacion"] = data.p_tipo_identificacion; */
    dataPdf["consecutivo"] = data.consecutivo;
    dataPdf["direccionIgac"] = data.direccionIgac;
    dataPdf["refCatastral"] = data.refCatastral;
    dataPdf["tipoEstratificacion"] = data.tipoEstratificacion;
    dataPdf["direccion"] = data.direccion;
    dataPdf["nombre"] = data.nombre;
    dataPdf["tpidentificacion"] = data.tpidentificacion;
    dataPdf["identificacion"] = data.identificacion;
    dataPdf["idPredio"] = data.idPredio;
    dataPdf["fhingreso"] = data.fhingreso;
    dataPdf["nomBarrio"] = data.nomBarrio;
    dataPdf["nomPieza"] = data.nomPieza;
    dataPdf["archivo"] = data.archivo;
    dataPdf["correo"] = data.correo;
    dataPdf["direccionPredio"] = data.direccionPredio;
    dataPdf["fecha_creacion"] = data.fecha_creacion;
  } else if (valorTipoCertificado == "Nomenclatura") {
    /*  dataPdf["p_consecutivo"] = data.p_consecutivo;
    dataPdf["p_ref_catastral"] = data.p_ref_catastral;
    dataPdf["p_nom_barrio"] = data.p_nom_barrio;
    dataPdf["p_nom_pieza"] = data.p_nom_pieza;
    dataPdf["p_cod_postal"] = data.p_cod_postal;
    dataPdf["p_direccion"] = data.p_direccion;
    dataPdf["p_nombre"] = data.p_nombre;
    dataPdf["p_tipo_idetificacion"] = data.p_tipo_idetificacion;
    dataPdf["p_identificacion"] = data.p_identificacion;
    dataPdf["p_mat_inmobiliaria"] = data.p_mat_inmobiliaria;
    dataPdf["p_archivo"] = data.p_archivo;
    dataPdf["p_correo"] = data.p_correo;
    dataPdf["p_fhingreso"] = data.p_fhingreso;
    dataPdf["p_nomenclatura"] = data.p_nomenclatura; */

    dataPdf["consecutivo"] = data.consecutivo;
    dataPdf["refCatastral"] = data.refCatastral;
    dataPdf["nomenclatura"] = data.nomenclatura;
    dataPdf["nomBarrio"] = data.nomBarrio;
    dataPdf["nomPieza"] = data.nomPieza;
    dataPdf["codPostal"] = data.codPostal;
    dataPdf["direccion"] = data.direccion;
    dataPdf["nombre"] = data.nombre;
    dataPdf["tpidentificacion"] = data.tpidentificacion;
    dataPdf["identificacion"] = data.identificacion;
    dataPdf["idPredio"] = data.idPredio;
    dataPdf["fhingreso"] = data.fhingreso;
    dataPdf["matInmobiliaria"] = data.matInmobiliaria;
    dataPdf["archivo"] = data.archivo;
    dataPdf["correo"] = data.correo;
    dataPdf["fecha_creacion"] = data.fecha_creacion;
  } else if (valorTipoCertificado == "Instrumentos") {
    dataPdf["consecutivo"] = data.consecutivo;
    dataPdf["direccionIga"] = data.direccionIga;
    dataPdf["refCatastral"] = data.refCatastral;
    dataPdf["clasificacionPop"] = data.clasificacionPop;
    dataPdf["tratamientoUrb"] = data.tratamientoUrb;
    dataPdf["instrumentoPlan"] = data.instrumentoPlan;
    dataPdf["nombreInstrumento"] = data.nombreInstrumento;
    dataPdf["actoAdministrativo"] = data.actoAdministrativo;
    dataPdf["nombre"] = data.nombre;
    dataPdf["tpidentificacion"] = data.tpidentificacion;
    dataPdf["identificacion"] = data.identificacion;
    dataPdf["fhingreso"] = data.fhingreso;
    dataPdf["direccion"] = data.direccion;
    dataPdf["archivo"] = data.archivo;
    dataPdf["correo"] = data.correo;
    dataPdf["fecha_creacion"] = data.fecha_creacion;

    /*   dataPdf["p_acto_admin"] = data.p_acto_admin;
      dataPdf["p_archivo"] = data.p_archivo;
      dataPdf["p_clasifipop"] = data.p_clasifipop;
      dataPdf["p_consecutivo"] = data.p_consecutivo;
      dataPdf["p_correo"] = data.p_correo;
      dataPdf["p_direccion"] = data.p_direccion;
      dataPdf["p_identificacion"] = data.p_identificacion;
      dataPdf["p_instrumentoplan"] = data.p_instrumentoplan;
      dataPdf["p_nom_instrumento"] = data.p_nom_instrumento;
      dataPdf["p_nombre"] = data.p_nombre;
      dataPdf["p_ref_catastral"] = data.p_ref_catastral;
      dataPdf["p_tipo_identificacion"] = data.p_tipo_identificacion;
      dataPdf["p_tratamientourb"] = data.p_tratamientourb; */
  } else if (valorTipoCertificado == "Inundacion") {
    dataPdf["consecutivo"] = data.consecutivo;
    dataPdf["refCatastral"] = data.refCatastral;
    dataPdf["nomBarrio"] = data.nomBarrio;
    dataPdf["nomPieza"] = data.nomPieza;
    dataPdf["direccion"] = data.direccion;
    dataPdf["nombre"] = data.nombre;
    dataPdf["tpidentificacion"] = data.tpidentificacion;
    dataPdf["identificacion"] = data.identificacion;
    dataPdf["amenaza"] = data.amenaza;
    dataPdf["profundidad"] = data.profundidad;
    dataPdf["categoria"] = data.categoria;
    dataPdf["tipoTratamiento"] = data.tipoTratamiento;
    dataPdf["tratamiento"] = data.tratamiento;
    dataPdf["nomenclatura"] = data.nomenclatura;
    dataPdf["correo"] = data.correo;
    dataPdf["arcillas"] = data.arcillas;
  } else if (valorTipoCertificado == "Remocion") {
    dataPdf["consecutivo"] = data.consecutivo;
    dataPdf["refCatastral"] = data.refCatastral;
    dataPdf["nomBarrio"] = data.nomBarrio;
    dataPdf["nomPieza"] = data.nomPieza;
    dataPdf["direccion"] = data.direccion;
    dataPdf["nombre"] = data.nombre;
    dataPdf["tpidentificacion"] = data.tpidentificacion;
    dataPdf["identificacion"] = data.identificacion;
    dataPdf["amenaza"] = data.amenaza;
    dataPdf["categoria"] = data.categoria;
    dataPdf["tipoTratamiento"] = data.tipoTratamiento;
    dataPdf["tratamiento"] = data.tratamiento;
    dataPdf["nomenclatura"] = data.nomenclatura;
    dataPdf["correo"] = data.correo;
    dataPdf["arcillas"] = data.arcillas;
    dataPdf["fecha_creacion"] = data.fecha_creacion;
  } else if (
    valorTipoCertificado == "SuelosProt" ||
    valorTipoCertificado == "Espacio"
  ) {
    dataPdf["refCatastral"] = data.refCatastral;
    dataPdf["nomBarrio"] = data.nomBarrio;
    dataPdf["nomPieza"] = data.nomPieza;
    dataPdf["direccion"] = data.direccion;
    dataPdf["nombre"] = data.nombre;
    dataPdf["identificacion"] = data.identificacion;
    dataPdf["hallazgo"] = data.hallazgo;
    dataPdf["nomenclatura"] = data.nomenclatura;
    dataPdf["correo"] = data.correo;
    dataPdf["consecutivo"] = data.consecutivo;
    dataPdf["fecha_creacion"] = data.fecha_creacion;
  } else if (valorTipoCertificado == "RiesgoRe") {
    dataPdf["consecutivo"] = data.consecutivo;
    dataPdf["refCatastral"] = data.refCatastral;
    dataPdf["nomBarrio"] = data.nomBarrio;
    dataPdf["nomPieza"] = data.nomPieza;
    dataPdf["direccion"] = data.direccion;
    dataPdf["nombre"] = data.nombre;
    dataPdf["tpidentificacion"] = data.tpidentificacion;
    dataPdf["identificacion"] = data.identificacion;
    dataPdf["riesgoRemocion"] = data.riesgoRemocion;
    dataPdf["nomenclatura"] = data.nomenclatura;
    dataPdf["correo"] = data.correo;
    dataPdf["fecha_creacion"] = data.fecha_creacion;
    dataPdf["arcillas"] = data.arcillas;
  } else if (valorTipoCertificado == "Actividades") {
    dataPdf["consecutivo"] = data.consecutivo;
    dataPdf["refCatastral"] = data.refCatastral;
    dataPdf["direcc"] = data.direcc;
    dataPdf["nombre"] = data.nombre;
    dataPdf["identificacion"] = data.identificacion;
    dataPdf["nomBarrio"] = data.nomBarrio;
    dataPdf["nomPieza"] = data.nomPieza;
    dataPdf["correo"] = data.correo;
    dataPdf["nomenclatura"] = data.nomenclatura;
    dataPdf["fecha_creacion"] = data.fecha_creacion;
    dataPdf["poligonos"] = data.poligonos;
    dataPdf["actividades"] = data.actividades;
    dataPdf["tipoPoligono"] = data.tipoPoligono;
  } else if (valorTipoCertificado == "Clasificacion") {
    dataPdf["refCatastral"] = data.refCatastral;
    dataPdf["nomBarrio"] = data.nomBarrio;
    dataPdf["nomPieza"] = data.nomPieza;
    dataPdf["direccion"] = data.direccion;
    dataPdf["nombre"] = data.nombre;
    dataPdf["identificacion"] = data.identificacion;
    dataPdf["nomenclatura"] = data.nomenclatura;
    dataPdf["correo"] = data.correo;
    dataPdf["clasificacion"] = data.clasificacion;
    dataPdf["consecutivo"] = data.consecutivo;
    dataPdf["fecha_creacion"] = data.fecha_creacion;
  }

  return dataPdf;
};

export default apiResponseData;
