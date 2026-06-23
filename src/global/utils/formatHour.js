export const formatHour = (fechaISO, expandedHour = false) => {

  const fechaLocal = new Date(fechaISO);
  fechaLocal.setHours(fechaLocal.getHours() - 1);

  const opciones = expandedHour
    ? {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }
    : {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    };

  const fechaCreacion = new Intl.DateTimeFormat("es-ES", opciones).format(
    fechaLocal
  );
  return fechaCreacion;
};