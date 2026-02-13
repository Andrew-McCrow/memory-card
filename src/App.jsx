import { useEffect, useState } from "react";
import "./styles/App.css";
import Card from "./components/Card.jsx";
import ScoreBoard from "./components/ScoreBoard.jsx";
import fetchGifs from "./giphy.js";

const TOTAL_CARDS = 12;

// Fisher-Yates shuffle algorithm to randomize the cards
const shuffleCards = (cards) => {
  const nextCards = [...cards];
  for (let i = nextCards.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [nextCards[i], nextCards[j]] = [nextCards[j], nextCards[i]];
  }
  return nextCards;
};

function App() {
  // State variables
  const [cards, setCards] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [clickedIds, setClickedIds] = useState(new Set());
  const [status, setStatus] = useState("Click any GIF to begin!");

  // Fetch GIFs when the component mounts
  useEffect(() => {
    let isMounted = true;

    async function loadGifs() {
      setIsLoading(true);
      setError(null);
      try {
        const gifs = await fetchGifs("The Office", TOTAL_CARDS);
        if (isMounted) {
          const trimmed = Array.isArray(gifs) ? gifs.slice(0, TOTAL_CARDS) : [];
          setCards(shuffleCards(trimmed));
          setScore(0);
          setClickedIds(new Set());
          setStatus("Click any GIF to begin!");
        }
      } catch (err) {
        console.error(err);
        if (isMounted) {
          setError("Failed to load GIFs. Please try again in a moment.");
          setCards([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadGifs();

    return () => {
      isMounted = false;
    };
  }, []);

  // Handle card clicks
  const handleCardClick = (cardId, cardName) => {
    if (isLoading || error) return;

    if (clickedIds.has(cardId)) {
      setScore(0);
      setClickedIds(new Set());
      setStatus(`Oops! You already picked ${cardName}. Score reset.`);
    } else {
      const nextScore = score + 1;
      const updatedClicks = new Set(clickedIds);
      updatedClicks.add(cardId);
      setScore(nextScore);
      setBestScore((prev) => Math.max(prev, nextScore));
      setClickedIds(updatedClicks);
      setStatus("Great memory! Keep going.");

      if (nextScore === TOTAL_CARDS) {
        setStatus("Perfect run! You found all 12 GIFs. Starting over...");
        setScore(0);
        setClickedIds(new Set());
      }
    }

    setCards((prev) => shuffleCards(prev));
  };

  // Render the app
  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="title">Memory Game</h1>
        <ScoreBoard score={score} bestScore={bestScore} />
      </header>
      <p className="instructions">
        Click all 12 unique GIFs without repeating a choice. The board shuffles
        after every pick, so stay sharp!
      </p>
      {isLoading && (
        <p className="status-message">Loading fresh GIFs from Giphy...</p>
      )}
      {error && <p className="status-message error">{error}</p>}
      {!isLoading && !error && <p className="status-message">{status}</p>}
      <div className="cards-grid">
        {cards.map((card, index) => (
          <Card
            key={card.id}
            imageUrl={card.url}
            cardName={`GIF ${index + 1}`}
            onClick={() => handleCardClick(card.id, `GIF ${index + 1}`)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
