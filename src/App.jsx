import "./styles/App.css";
import Card from "./components/Card.jsx";
import ScoreBoard from "./components/ScoreBoard.jsx";

function App() {
  // Helper function to create x Card components
  const createCards = (num) => {
    const cardsArray = [];

    for (let i = 0; i < num; i++) {
      cardsArray.push(<Card key={i} />);
    }
    return cardsArray;
  };

  // Create an array 12 of Card components to render
  const cards = createCards(12);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="title">Memory Game</h1>
        <ScoreBoard score={0} bestScore={0} />
      </header>
      <p className="instructions">
        Get points by clicking on an image but don't click on any more than
        once!
      </p>
      <div className="cards-grid">{cards}</div>
    </div>
  );
}

export default App;
