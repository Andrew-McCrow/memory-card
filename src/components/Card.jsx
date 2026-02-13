export default function Card({ imageUrl, cardName }) {
  return (
    <div className="card-container">
      <img src={imageUrl} className="card-image" />
      <p className="card-name">{cardName}</p>
    </div>
  );
}
