export function formatearMiles(valor) {
  if (isNaN(valor)) return "0";
  return new Intl.NumberFormat("es-CO").format(valor);
}