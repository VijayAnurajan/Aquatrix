import React from 'react';
import '../styles/ChallengesCards.css'; 

const challenges = [
  {
    title: 'Resource Scarcity',
    description: 'Optimizing water, energy, and materials through smart, sustainable engineering',
    image: '/images/Challenges Icon/ChallengesIcon1.png',
  },
  {
    title: 'Technology Disruption',
    description: 'Integrating future-ready, automated, and scalable solutions for lasting impact',
    image: '/images/Challenges Icon/ChallengesIcon2.png',
  },
  {
    title: 'Regulatory Pressures',
    description: 'Ensuring full compliance with evolving environmental and industry standards',
    image: '/images/Challenges Icon/ChallengesIcon3.png',
  },
  {
    title: 'Operational Inefficiencies',
    description: 'Designing systems that reduce costs, enhance performance, and maximize ROI',
    image: '/images/Challenges Icon/ChallengesIcon4.png',
  },
];

function ChallengesRow({ items }) {
  return (
    <div className="challenges-cards-row">
      {items.map((item) => (
        <div className="challenges-card-item" key={item.title}>
          <img src={item.image} alt={item.title} className="challenges-card-icon"/>
          <h5 className="challenges-card-title">{item.title}</h5>
          <p className="challenges-card-desc">{item.description}</p>
        </div>
      ))}
    </div>
  );
}

export default function ChallengesCards() {
  return (
    <section aria-labelledby="challenges-heading" className="challenges-section">
      <div className="challenges-container">
        <h2 id="challenges-heading" className="challenges-heading">
          Challenges We Solve
        </h2>
        <ChallengesRow items={challenges} />
      </div>
    </section>
  );
}
