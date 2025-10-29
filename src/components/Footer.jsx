import React from "react";
import "../App.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-section about">
          <h3>STICKERS & LUX</h3>
          <p>
            Personalizamos tus ideas con estilo y calidad.  
            Diseños únicos, materiales premium y atención al detalle.
          </p>
        </div>

        <div className="footer-section links">
          <h4>Enlaces Rápidos</h4>
          <ul>
            <li><a href="/">Inicio</a></li>
            <li><a href="/catalogo">Catálogo</a></li>
            <li><a href="/mision-vision">Misión y Visión</a></li>
            <li><a href="/contacto">Contáctanos</a></li>
          </ul>
        </div>

        <div className="footer-section contact">
          <h4>Contáctanos</h4>
          <p>📍 Calle 11 #15-36, San Vicente de Chucurí</p>
          <p>📞 +57 315 633 2931</p>
          <p>✉️ stickersandlux@gmail.com</p>
          <p>📷 Instagram: @stickers_and_lux</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Stickers & Lux. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
