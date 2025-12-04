"use client";

import { useState } from "react";
import Link from "next/link";
import "../styles/footer.css";

export default function Footer({ logo = null, links = [], user = null, onLogout = null }) {
  const [open, setOpen] = useState(false);

  return (
    <footer className="footer">
      <div className="footer-container">
        <div>
        PARA TI
        Películas
        Calendario
        Centro de prens
        </div>
        <div>
        PROGRAMAS
Gira Ambulante
Ambulante Más Allá
Ambulante Presenta
Ambulante Ediciones
Vivero
        </div>
        <div>
        INFORMACIÓN
Directorio
Aviso de Privacidad
Contraloría Social
Vacantes

        </div>
        <div>
        Contáctanos
hola@ambulante.org
Suscríbete al newsletter
+52 (55) 5511 5073
+52 (55) 4333 2019
        </div>
        <div>
            redes sociales y la mamada 
       
        </div>
        </div>
    </footer>
  )
}
