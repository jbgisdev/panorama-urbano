export const formatearDireccion = (dir) => {
  //dir = 'Carrera 13C1 84B 96';

  console.log('%cdir','background: #222; color: #bada55', dir);

  const validaciones = [
    "Avenida",
    "Calle",
    "Carrera",
    "Transversal",
    "Via",
    "Diagonal",
  ];

  if (!dir) {
    return "-";
  }

  if (`${dir}`.trim().length < 2) {
    return dir;
  }

  const [tipo, numero1, numero2, numero3, ...resto] = dir.split(" ");

  if (!validaciones.includes(tipo)) {
    return dir;
  }

  let formatted;

  if (!/\d/.test(numero2)) {
    //formatted = `${tipo} ${numero1}${numero2} ${numero3} ${resto.join(" ")}`
    //return formatted;
    return dir;
  }

  if (!numero3) {
    formatted = `${tipo} ${numero1} # ${numero2}`;
    return formatted
  }

  formatted = `${tipo} ${numero1} # ${numero2} - ${numero3} ${resto.join(" ")}`;

  return formatted;
};
