import React from "react";
import "../App.css";

// Importación de imágenes desde src/images
import reflectivo from "../images/reflectivo.png";
import escarchado from "../images/escarchado.png";
import normal from "../images/normal.png";
import metalico from "../images/metalico.png";
import varilla from "../images/varilla.png";
import sleiders from "../images/sleiders.png";
import puff from "../images/puff.png";
import pitillos from "../images/pitillos.png";
import fuelleGrande from "../images/fuelleGrande.png";
import fuellePeque from "../images/fuellePeque.png";
import haches from "../images/haches.png";
import guardabarro from "../images/guardabarro.png";
import tragaluces from "../images/tragaluces.png";
import tapaTornillos from "../images/tapaTornillos.png";
import chapaletas from "../images/chapaletas.png";
import protectorPalanca from "../images/protectorPalanca.png";
import ojoAngel from "../images/ojoAngel.png";
import esploradoras from "../images/esploradoras.png";

const Catalogo = () => {
  const stickers = [
    {
      id: 1,
      nombre: "Sticker Reflectivo",
      tipo: "Reflectivo",
      precio: 2000,
      img: reflectivo,
      descripcion: "Ideales para mejorar la visibilidad nocturna y darle estilo a tu moto.",
    },
    {
      id: 2,
      nombre: "Sticker Escarchado",
      tipo: "Escarchado",
      precio: 2000,
      img: escarchado,
      descripcion: "Brillo y textura únicos que destacan en cualquier superficie.",
    },
    {
      id: 3,
      nombre: "Sticker Normal",
      tipo: "Normal",
      precio: 2000,
      img: normal,
      descripcion: "Diseños clásicos y personalizables para decorar cualquier parte de tu moto.",
    },
    {
      id: 4,
      nombre: "Sticker Metálico",
      tipo: "Metálico",
      precio: 2000,
      img: metalico,
      descripcion: "Acabado brillante tipo metal que aporta un toque moderno y resistente.",
    },
  ];

  const accesorios = [
    { id: 1, nombre: "Varilla de Puff", precio: 20000, img: varilla, descripcion: "Varilla de soporte de alta resistencia para base tipo puff." },
    { id: 2, nombre: "Sleiders", precio: 38000, img: sleiders, descripcion: "Protege tu moto ante caídas o deslizamientos con estilo deportivo." },
    { id: 3, nombre: "Puff", precio: 25000, img: puff, descripcion: "Asiento inflable ergonómico para mayor comodidad en viajes largos." },
    { id: 4, nombre: "Pitillos", precio: 22000, img: pitillos, descripcion: "Tuberías decorativas resistentes al calor y de fácil instalación." },
    { id: 5, nombre: "Fuelle Tamaño Grande", precio: 22000, img: fuelleGrande, descripcion: "Protege tus amortiguadores de polvo y humedad, tamaño grande." },
    { id: 6, nombre: "Fuelle Tamaño Pequeño", precio: 20000, img: fuellePeque, descripcion: "Versión compacta del fuelle, ideal para motos ligeras o scooters." },
    { id: 7, nombre: "Haches", precio: 40000, img: haches, descripcion: "Soporte metálico reforzado para mayor estabilidad y diseño agresivo." },
    { id: 8, nombre: "Guardabarro", precio: 22000, img: guardabarro, descripcion: "Evita salpicaduras y mantiene tu moto limpia en todo terreno." },
    { id: 9, nombre: "Tragaluces", precio: 6500, img: tragaluces, descripcion: "Pequeñas luces decorativas para darle un toque único a tu moto." },
    { id: 10, nombre: "Tapa Tornillos", precio: 23000, img: tapaTornillos, descripcion: "Accesorio estético que cubre tornillos y mejora la presentación." },
    { id: 11, nombre: "Chapaletas", precio: 8000, img: chapaletas, descripcion: "Evitan salpicaduras y protegen el chasis de la suciedad del camino." },
    { id: 12, nombre: "Protectores de Palanca", precio: 4000, img: protectorPalanca, descripcion: "Protege las palancas de freno y clutch ante golpes o caídas." },
    { id: 13, nombre: "Ojo de Ángel", precio: 80000, img: ojoAngel, descripcion: "Luces LED con efecto de anillo brillante para un look moderno." },
    { id: 14, nombre: "Esploradoras Transformers", precio: 100000, img: esploradoras, descripcion: "Luces potentes tipo LED, perfectas para conducción nocturna." },
  ];

  return (
    <div className="catalogo-container">
      <h1 className="catalogo-title">Catálogo de Productos</h1>

      {/* Sección de Stickers */}
      <section className="catalogo-section">
        <h2 className="section-title">Stickers</h2>
        <p className="section-subtitle">
          Disponibles en cuatro tipos: reflectivos, escarchados, normales y metálicos.
          Precio base: <strong>$2.000</strong> (puede variar según el tamaño y diseño).
        </p>
        <div className="catalogo-grid">
          {stickers.map((item) => (
            <div className="catalogo-item" key={item.id}>
              <img src={item.img} alt={item.nombre} />
              <h3>{item.nombre}</h3>
              <p className="tipo">{item.tipo}</p>
              <p className="descripcion">{item.descripcion}</p>
              <p className="precio">${item.precio.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sección de Accesorios */}
      <section className="catalogo-section">
        <h2 className="section-title">Accesorios</h2>
        <p className="section-subtitle">
          Encuentra una amplia variedad de accesorios para personalizar tu moto, con calidad y estilo.
        </p>
        <div className="catalogo-grid">
          {accesorios.map((item) => (
            <div className="catalogo-item" key={item.id}>
              <img src={item.img} alt={item.nombre} />
              <h3>{item.nombre}</h3>
              <p className="descripcion">{item.descripcion}</p>
              <p className="precio">${item.precio.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Catalogo;
