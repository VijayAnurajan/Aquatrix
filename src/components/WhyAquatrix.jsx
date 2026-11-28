import React from 'react';
import '../styles/ChallengesCards.css'; 

const challenges = [
  {
    title: 'Experience',
    description: 'We bring expertise across evolving technologies and platforms',
    image: '/Icons/Experience.png',
  },
  {
    title: 'Innovation',
    description: 'We foster a culture of ideas, creativity, and continuous growth',
    image: '/Icons/Innovation.png',
  },
  {
    title: 'Reputation',
    description: 'We deliver excellence beyond expectations',
    image: '/Icons/Reputation.png',
  },
  {
    title: 'Contribution',
    description: 'We advance eco-friendly and competitive solutions',
    image: '/Icons/Contribution.png',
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
          Why Aquatrix
        </h2>
        <ChallengesRow items={challenges} />
      </div>
    </section>
  );
}
