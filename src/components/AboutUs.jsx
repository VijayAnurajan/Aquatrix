import React from 'react'

function AboutUs() {
  return (
    <div 
      style={{ backgroundColor: "#072c4f", minHeight: "50%" }}
      className="d-flex justify-content-center align-items-center p-5"
    >
      <div className="container text-white">
        <h1 className="mb-4 text-center">About Us</h1>
        <p className='font-5 mb-3'>
          At AQUATRIX, we specialize in the Design, Engineering, Procurement,
          Construction, and Commissioning of Water and Wastewater Treatment
          Plants, delivering cutting-edge solutions for industries and
          communities worldwide.
        </p>
        <p className='font-5 mb-3'>
          Originally established in India as Fluidfix Technology, AQUATRIX has
          built a strong reputation in delivering water and wastewater treatment
          solutions across regions including Sri Lanka, Maldives, Indonesia,
          Singapore, Myanmar, African nations, and the Middle East.
        </p>
        <p className='font-5 mb-3'>
          To meet the growing demand for high-quality water and wastewater
          management services in the Gulf region, AQUATRIX expanded operations
          to the UAE, leveraging its expertise to provide comprehensive
          engineering, procurement, and construction solutions.
        </p>
        <p className='font-5 mb-3'>
          Our focus remains on sustainability, efficiency, and innovation in
          every project we undertake.
        </p>
      </div>
    </div>
  )
}

export default AboutUs
