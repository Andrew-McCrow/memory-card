export default function ScoreBoard({ score, bestScore }) {
  return (
    <div className="score-board">
      <p className="score">Score: {score}</p>
      <p className="best-score">Best Score: {bestScore}</p>
    </div>
  );
}
