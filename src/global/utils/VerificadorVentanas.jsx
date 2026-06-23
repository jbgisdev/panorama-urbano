import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import Logo from "../../layouts/full/shared/logo/Logo";

import image from "../../assets/images/logos/logo_alcaldia_panorama.png"
/**
 * Componente VerificadorVentanas
 * Verifica si las ventanas emergentes están bloqueadas en el navegador.
 */
const VerificadorVentanas = () => {
  // Estado para almacenar si las ventanas emergentes están bloqueadas
  const [ventanaBloqueada, setVentanaBloqueada] = useState(null);

  /**
   * Función para verificar si las ventanas emergentes están bloqueadas.
   * Intenta abrir una ventana emergente y verifica si el navegador la bloquea.
   */
  const verificarVentana = () => {
    const ventanaPrueba = window.open("about:blank", "_blank", "width=1,height=1");

    // Si la ventana no se abre o está cerrada inmediatamente, se considera bloqueada
    if ((!ventanaPrueba || ventanaPrueba.closed || typeof ventanaPrueba.closed === "undefined")) {
      setVentanaBloqueada(true);
      Swal.fire({
        
       // icon: "error",
       // imageUrl: "../../assets/images/logos/logo_alcaldia_panorama.png",
        imageUrl: image,
        imageHeight: 50,
        //imageWidth : 200,
        //  title: "Bloqueo de ventanas emergentes",
        confirmButtonColor: "#239b48",
        text: "Las ventanas emergentes están bloqueadas en tu navegador. Por favor, habilítalas para un mejor funcionamiento.",
        customClass: {
          popup: "mi-alerta" // Clase personalizada
        }
      });
    } else {
      ventanaPrueba.close(); // Cierra la ventana si se abrió correctamente
      setVentanaBloqueada(false);
    }
  };

  // Verificar automáticamente al montar el componente
  useEffect(() => {
    verificarVentana();
  }, []);

  return (
    <div>
      {/* Botón para iniciar la verificación de ventanas emergentes manualmente */}
       
    </div>
  );
};

export default VerificadorVentanas;
