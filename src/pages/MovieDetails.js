import { useParams, useNavigate } from "react-router-dom";
import moviesData from "../data/movies.json";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = moviesData.find((m) => m.id === Number(id));

  if (!movie) {
    return (
      <div className="details-page">
        <p>Film introuvable ❌</p>
        <button className="btn" onClick={() => navigate("/")}>
          Retour à l’accueil
        </button>
      </div>
    );
  }

  return (
    <div className="details-page">
      <button className="btn back-btn" onClick={() => navigate("/")}>
        ⬅ Retour à l’accueil
      </button>

      <div className="details-card">
        <div className="details-poster">
          <img src={movie.poster} alt={movie.title} />
        </div>

        <div className="details-info">
          <h2>{movie.title}</h2>
          <div className="details-rating">
            ⭐ {movie.rating} / 5
          </div>
          <p className="details-description">
            {movie.description}
          </p>
        </div>
      </div>

      <div className="trailer-section">
        <h3>Bande-annonce</h3>
        <iframe
          src={movie.trailer}
          title="Trailer"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default MovieDetails;