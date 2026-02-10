import { useNavigate } from "react-router-dom";

const PASSWORD = "1234"; // mot de passe simple (exemple)

function MovieCard({ movie }) {
  const navigate = useNavigate();

  const handleClick = () => {
    const input = window.prompt("Entrez le mot de passe pour accéder au film :");

    if (input === PASSWORD) {
      navigate(`/movie/${movie.id}`);
    } else {
      alert("Mot de passe incorrect !");
      navigate("/");
    }
  };

  return (
    <div className="movie-card" onClick={handleClick}>
      <img src={movie.poster} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p>⭐ {movie.rating}</p>
    </div>
  );
}

export default MovieCard;