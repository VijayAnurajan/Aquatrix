import React from 'react';

const Mission = () => {
  return (
    <div className="content py-5">
      <div className="container">
        <div className="row text-center mb-5">
          <h1 className="text-center blue-color" >Our Mission & Vision</h1>
        </div>
        <div className="row justify-content-center">
          <div className="col-md-5 text-center mx-3 mb-4 d-flex flex-column">
            <img 
              src="/mission.jpg" 
              alt="Mission Image" 
              className="img-fluid mb-3" 
              style={{height: '300px', width: '100%', objectFit: 'cover', borderRadius: '8px'}} 
            />
            <h1 className='blue-color fw-bold mb-4'>Mission</h1>
            <p className="fs-5 blue-color" style={{textAlign: 'justify', color: '#072c4f'}}>
              Empowering industries and communities with sustainable water solutions — creating cleaner environments, resilient ecosystems, and a better future for all
            </p>
          </div>

          <div className="col-md-5 text-center mx-3 mb-4 d-flex flex-column">
            <h1 className='blue-color fw-bold mb-4'>Vision</h1>
            <p className="fs-5" style={{textAlign: 'justify', color: '#072c4f'}}>
              Building a world where every drop counts — through visionary engineering, sustainable practices, and unwavering dedication to those we serve
            </p>
            <img 
              src="/vision.jpg" 
              alt="Vision Image" 
              className="img-fluid mt-3" 
              style={{height: '300px', width: '100%', objectFit: 'cover', borderRadius: '8px'}} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mission;
