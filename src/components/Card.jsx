export default function Card({ imageUrl, cardName, onClick }) {
  return (
    <button className="card-container" onClick={onClick} type="button">
      <img src={imageUrl} className="card-image" alt={cardName} />
      <p className="card-name">{cardName}</p>
    </button>
  );
}
