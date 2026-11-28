import React from 'react';

const mechProducts = [
  {
    img: '/products/prod7.jpg',
    alt: 'MS Tanks',
    name: 'MS TANKS AND FILTERS',
    info: 'Custom-fabricated steel tanks for industrial use.'
  },
  {
    img: '/products/prod9.jpg',
    alt: 'GLS Tanks',
    name: 'GLS TANKS',
    info: 'Modular bolted steel tanks, easy to install and maintain.'
  },
  {
    img: '/products/prod10.jpg',
    alt: 'Pumping Station',
    name: 'PUMPING STATION WORKS',
    info: 'Complete design and installation of water and wastewater pumping systems.'
  }
];

const processProducts = [
  {
    img: '/products/prod11.jpg',
    alt: 'Sludge Handling',
    name: 'SLUDGE HANDLING UNITS',
    info: 'Effective dewatering and sludge management systems.'
  },
  {
    img: '/products/prod12.jpg',
    alt: 'Odor Control',
    name: 'ODOR CONTROL UNITS',
    info: 'Neutralize odors and protect environmental quality.'
  },
  {
    img: '/products/prod13.jpg',
    alt: 'Electrical Panels',
    name: 'ELECTRICAL PANELS',
    info: 'Efficient MCC and PLC panels for automation.'
  }
];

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

function Products() {
  return (
    <section className="Products" id="products">
      <div className="container">
        <h1 className="blue-color fw-bold text-center mb-5">Products</h1>

        <div className="mb-5">
          <h3 className="fw-bold blue-color">Mechanical & Structural Components</h3>
          <p className="description">
            Essential infrastructure and storage components engineered for durability, reliability, and seamless integration into water and wastewater treatment systems.
          </p>
          <ProductsRow products={mechProducts} />
        </div>

        <div>
          <h3 className="fw-bold blue-color">Process & Utility Equipments</h3>
          <p className="description">
            Critical systems and utility equipment designed to optimize plant performance, enhance environmental compliance, and ensure smooth day-to-day operations.
          </p>
          <ProductsRow products={processProducts} />
        </div>
      </div>
    </section>
  );
}

export default Products;
