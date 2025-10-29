import React from "react";
import "../App.css";
import homeImage from "../images/home.png";

const Home = () => {
  return (
    <div className="content home-page">
      <div className="home-text">
        <h1 className="home-title">
          STICKERS <span>AND</span> LUX
        </h1>

        <h3 className="home-subtitle">DA VIDA A TU ESTILO</h3>

        <p className="home-description">
          Es una empresa dedicada a la personalización de motocicletas,
          ofreciendo productos y servicios que combinan estilo, calidad y
          originalidad. Nuestro principal objetivo es ayudar a los motociclistas
          a darle un toque único a sus motos. Nos especializamos en la venta de
          stickers, lujos y accesorios ideales para destacar el diseño y la
          personalidad de cada vehículo.
        </p>

        <div className="home-stats">
          <div>
            <h2>100%</h2>
            <p>ORIGINALIDAD</p>
          </div>
          <div>
            <h2>100%</h2>
            <p>ESTILO</p>
          </div>
          <div>
            <h2>100%</h2>
            <p>CALIDAD</p>
          </div>
        </div>
      </div>

      <div className="home-image">
        <img src={homeImage} alt="Personalización de motocicletas" />
      </div>
    </div>
  );
};

export default Home;
