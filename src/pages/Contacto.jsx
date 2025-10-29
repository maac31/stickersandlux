import React from "react";
import "../App.css";

const Contactanos = () => {
  return (
    <div className="contact-page">
      <h1>Danos un call</h1>
      <p className="subtitle">
        Permítenos tener el placer de atenderte.
      </p>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Visítanos</h2>
          <p>📍 San Vicente de Chucurí, Placitías</p>
          <p>Calle 11 #15-36</p>

          <h2>Contáctanos</h2>
          <p>📞 +57 312 456 7890</p>
          <p>✉️ stickerandlux@gmail.com</p>
          <p>⏰ Lunes a Sábado: 8:00 a.m. - 6:00 p.m.</p>
        </div>

        <div className="contact-map">
          <iframe
            title="Ubicación de Sticker And Lux"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3978.913048558426!2d-73.41233952507693!3d6.553159493441999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e410b78a76ddc03%3A0xc44bfc0b2f62a67!2sSan%20Vicente%20de%20Chucur%C3%AD%2C%20Santander!5e0!3m2!1ses!2sco!4v1698280476791!5m2!1ses!2sco"
            width="100%"
            height="350"
            style={{ border: "0", borderRadius: "10px" }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contactanos;
