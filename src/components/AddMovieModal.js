import { useState } from "react";

function AddMovieModal({ onClose, onAdd }) {
  const [title, setTitle] = useState("");
  const [poster, setPoster] = useState("");
  const [description, setDescription] = useState("");
  const [trailer, setTrailer] = useState("");
  const [rating, setRating] = useState(0);

  const handleSubmit = () => {
    onAdd({ title, poster, description, trailer, rating });
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Ajouter un film</h2>

        <input placeholder="Titre" onChange={(e) => setTitle(e.target.value)} />
        <input placeholder="Poster URL" onChange={(e) => setPoster(e.target.value)} />
        <textarea placeholder="Description" onChange={(e) => setDescription(e.target.value)} />
        <input placeholder="Trailer (embed)" onChange={(e) => setTrailer(e.target.value)} />

        <input
          type="number"
          min="0"
          max="5"
          placeholder="Note"
          onChange={(e) => setRating(e.target.value)}
        />

        <button className="btn" onClick={handleSubmit}>Ajouter</button>
        <button className="btn cancel" onClick={onClose}>Annuler</button>
      </div>
    </div>
  );
}

export default AddMovieModal;