import React, { useEffect, useState, useRef, useCallback } from 'react';
import '../styles/Services.css'; 

const Services = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);
  const scrollInterval = useRef(null);
  const wrapperRef = useRef(null);

  const services = [
    { img: "/service-images/serv1.jpg", title: "DESIGN & ENGINEERING", text: "End-to-end project delivery, from design to commissioning, with advanced, site-specific solutions." },
    { img: "/service-images/serv2.jpg", title: "PROJECT MANAGEMENT CONSULTANCY", text: "Expert oversight to ensure timely, cost-effective, and high-quality project execution." },
    { img: "/service-images/serv3.jpg", title: "OPERATION AND MAINTENANCE", text: "Reliable system operation with routine, preventive, and emergency maintenance." },
    { img: "/service-images/serv4.jpg", title: "PIPELINE WORKS", text: "Comprehensive pipeline solutions, including design, installation, and maintenance." },
    { img: "/service-images/serv 5.jpg", title: "EQUIPMENT SERVICING & REPAIR", text: "Maintenance and repair of pumps, blowers, and other systems for optimal performance." },
  ];

  // Always show all cards in a single row
  const getVisibleCards = () => services.length;

  const calculateDimensions = useCallback(() => {
    if (!wrapperRef.current) return;
    const cards = wrapperRef.current.querySelectorAll('div[data-card]');
    if (!cards.length) return;
    
    const width = cards[0].offsetWidth;
    setCardWidth(width);

    const visibleCards = 1; // Only show one card at a time for mobile
    setMaxIndex(Math.max(0, services.length - visibleCards));
  }, [services.length]);

  const scrollToIndex = useCallback((index) => {
    if (!wrapperRef.current || cardWidth === 0) return;
    const newIndex = Math.max(0, Math.min(index, maxIndex));
    setCurrentIndex(newIndex);
    wrapperRef.current.style.transform = `translateX(${-newIndex * cardWidth}px)`;
  }, [cardWidth, maxIndex]);

  const scrollServices = useCallback((direction) => scrollToIndex(currentIndex + direction), [currentIndex, scrollToIndex]);

  const startAutoScroll = useCallback(() => {
    stopAutoScroll();
    scrollInterval.current = setInterval(() => {
      const nextIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
      scrollToIndex(nextIndex);
    }, 3000);
  }, [currentIndex, maxIndex, scrollToIndex]);

  const stopAutoScroll = useCallback(() => {
    if (scrollInterval.current) {
      clearInterval(scrollInterval.current);
      scrollInterval.current = null;
    }
  }, []);

  useEffect(() => {
    const handleResize = () => { calculateDimensions(); scrollToIndex(currentIndex); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [calculateDimensions, currentIndex, scrollToIndex]);

  useEffect(() => {
    calculateDimensions();
    startAutoScroll();
    const cards = wrapperRef.current?.querySelectorAll('div[data-card]');
    if (cards) {
      cards.forEach(card => {
        card.addEventListener('mouseenter', stopAutoScroll);
        card.addEventListener('mouseleave', startAutoScroll);
      });
    }
    return () => {
      stopAutoScroll();
      if (cards) {
        cards.forEach(card => {
          card.removeEventListener('mouseenter', stopAutoScroll);
          card.removeEventListener('mouseleave', startAutoScroll);
        });
      }
    };
  }, [calculateDimensions, startAutoScroll, stopAutoScroll]);

  return (
    <div id="services" className="py-16 bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center text-gray-800">Our Services</h2>

        <div className="services-container">
          <button
            className="services-nav-btn services-nav-prev"
            onClick={() => scrollServices(-1)}
            disabled={currentIndex === 0}
          >
            <span className="text-2xl text-blue-600">&#8249;</span>
          </button>

          <button
            className="services-nav-btn services-nav-next"
            onClick={() => scrollServices(1)}
            disabled={currentIndex >= maxIndex}
          >
            <span className="text-2xl text-blue-600">&#8250;</span>
          </button>

          <div className="services-wrapper">
            <div ref={wrapperRef} className="services-track">
              {services.map((service, i) => (
                <div key={i} data-card className="services-card">
                  <div className="services-card-inner">
                    <img
                      src={service.img}
                      alt={service.title}
                      className="services-image"
                    />
                    <div className="services-overlay">
                      <div className="services-text">{service.text}</div>
                    </div>
                    <div className="services-title">
                      {service.title}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;