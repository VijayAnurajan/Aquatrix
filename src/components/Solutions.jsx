import React from 'react';

const waterProducts = [
  {
    img: '/prod1.jpg',
    alt: 'Desalination RO Plants',
    name: 'DESALINATION RO PLANTS',
    info: 'Efficient and reliable desalination technologies for brackish and seawater.'
  },
  {
    img: '/prod2.jpg',
    alt: 'Ultrafiltration Units',
    name: 'ULTRAFILTRATION & POLISHING UNITS',
    info: 'Advanced membrane systems for high-quality water output.'
  },
  {
    img: '/prod3.jpg',
    alt: 'Filtration Units',
    name: 'FILTRATION UNITS',
    info: 'Sand, carbon, and self-cleaning filters for uninterrupted performance.'
  }
];

const wasteProducts = [
  {
    img: '/PROD4.jpg',
    alt: 'STP',
    name: 'SEWAGE TREATMENT PLANTS',
    info: 'Treat municipal/domestic wastewater for safe reuse or discharge.'
  },
  {
    img: '/prod5.jpg',
    alt: 'ETP',
    name: 'EFFLUENT TREATMENT PLANTS',
    info: 'Industrial wastewater treatment for regulatory compliance.'
  },
  {
    img: '/prod6.jpg',
    alt: 'Polishing Units',
    name: 'TERTIARY POLISHING UNIT',
    info: 'Advanced wastewater polishing units for reuse applications.'
  }
];

// Card row
function ProductsRow({ products }) {
  return (
    <div className="products-row d-flex gap-3 justify-content-between flex-wrap">
      {products.map((prod) => (
        <div className="card solution-card" key={prod.name}>
          <div className="card-image-container">
            <img src={prod.img} className="card-img-top" alt={prod.alt}/>
            <div className="hover-info">{prod.info}</div>
          </div>
          <div className="card-body text-center">
            <p className="mt-3 fw-bold blue-color">{prod.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Solutions() {
  return (
    <section className="Solutions" id="solutions">
      <div className="container">
        <h1 className='blue-color fw-bold text-center mb-5'>Solutions</h1>
        <div className="mb-5">
          <h3 className='fw-bold blue-color'>Water Treatment Solutions</h3>
          <p className="description">
            We provide innovative and scalable water treatment solutions tailored to meet the diverse needs of industries and municipalities.
            Our technologies are designed to ensure the reliable delivery of clean, safe water—whether sourced from seawater, brackish sources, or requiring advanced purification.
            From desalination and membrane-based systems to high-efficiency filtration units, our solutions combine performance, sustainability, and long-term value.
          </p>
          <ProductsRow products={waterProducts} />
        </div>
        <div>
          <h3 className='fw-bold blue-color'>Wastewater Treatment Solutions</h3>
          <p className="description">
            AQUATRIX delivers robust wastewater treatment solutions that address environmental challenges while promoting water reuse and sustainability.
            Our systems are engineered for diverse sectors, ensuring treated water meets stringent discharge standards or is ready for safe reuse.
          </p>
          <ProductsRow products={wasteProducts} />
        </div>
      </div>
    </section>
  );
}

export default Solutions;
