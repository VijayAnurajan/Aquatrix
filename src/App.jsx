import React from 'react'
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from './components/NavBar';
import AboutUs from './components/AboutUs';
import Mission from './components/Mission';
import Solutions from './components/Solutions';
import Footer from './components/Footer';
import OurTeam from './components/OurTeam';
import ChallangesCards from './components/ChallangesCards'
import Products from './components/Products';
import WhyAquatrix from './components/WhyAquatrix'
import Services from './components/Services';

const App = () => {
  return (
    <div>
      <NavBar/>
      <AboutUs/>
      <Mission/>
      <Solutions/>
      <ChallangesCards/>
      <Products/>
      <WhyAquatrix/>
      <Services/>
      <OurTeam/>
      <Footer/>
    </div>
  )
}

export default App
