import React from "react";
import "../App.css";

const MisionVision = () => {
  return (
    <div className="content mision-vision-page">
      <p className="intro-text">CONOCE UN POCO DE NOSOTROS</p>
      <h1 className="title">Reseña histórica</h1>
      <p className="subtitle">
        Stickers and Lux es una empresa dedicada a la venta de lujos para motos,
        accesorios y stickers personalizados. Nuestra misión y visión reflejan
        nuestro compromiso con la innovación, la calidad y el estilo único que
        ofrecemos a nuestros clientes.
      </p>

      <div className="cards-container">
        <div className="card">
          <div className="card-icon">🙏</div>
          <h2>MISIÓN</h2>
          <p>
            Stickers and Lux es una empresa dedicada a la venta de lujos para
            motos, accesorios y stickers personalizados. Nuestra misión es
            ofrecer productos de alta calidad que permitan a los motociclistas
            expresar su estilo y personalidad de manera única, brindando siempre
            un excelente servicio y atención al cliente.
          </p>
        </div>

        <div className="card">
          <div className="card-icon">🚀</div>
          <h2>VISIÓN</h2>
          <p>
            Nuestra visión es posicionar a Stickers and Lux como una marca
            reconocida en el 2030 por su innovación, calidad y variedad de
            productos para motos. Buscamos expandirnos a nuevos pueblos y
            ciudades, ofreciendo productos exclusivos para convertirnos en la
            primera opción para los amantes del motociclismo que desean destacar
            con estilo.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MisionVision;
