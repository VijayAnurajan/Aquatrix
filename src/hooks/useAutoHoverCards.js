import { useEffect } from 'react';

function useAutoHoverCards(containerId, cardsCount, delay = 500) {
  useEffect(() => {
    if (cardsCount === 0) return;
    let current = 0;
    const interval = setInterval(() => {
      const cards = document.querySelectorAll(`#${containerId} .card`);
      cards.forEach(card => card.classList.remove('show-info'));
      if (cards[current]) {
        cards[current].classList.add('show-info');
      }
      current = (current + 1) % cardsCount;
    }, delay);

    return () => clearInterval(interval);
  }, [containerId, cardsCount, delay]);
}

export default useAutoHoverCards;
