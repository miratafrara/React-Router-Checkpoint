import { useState, useEffect } from "react";
import MovieList from "../components/MovieList";
import AddMovieModal from "../components/AddMovieModal";
import Filter from "../components/Filter";
import moviesData from "../data/movies.json";

const MOVIES_PER_PAGE = 6;

function Home() {
  const [movies, setMovies] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [filterTitle, setFilterTitle] = useState("");
  const [filterRating, setFilterRating] = useState(0);

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setMovies(moviesData);
  }, []);

  const addMovie = (movie) => {
    setMovies([
      ...movies,
      { ...movie, id: Date.now(), rating: Number(movie.rating) }
    ]);
  };

  /* FILTRAGE */
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      movie.rating >= filterRating
  );

  /* PAGINATION */
  const indexOfLast = currentPage * MOVIES_PER_PAGE;
  const indexOfFirst = indexOfLast - MOVIES_PER_PAGE;
  const currentMovies = filteredMovies.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredMovies.length / MOVIES_PER_PAGE);

  return (
    <div className="container">
      <h1>🎬 Movie App</h1>

      <Filter
        setFilterTitle={setFilterTitle}
        setFilterRating={setFilterRating}
      />

      <button className="btn" onClick={() => setShowModal(true)}>
        Ajouter un film
      </button>

      <MovieList movies={currentMovies} />

      {/* PAGINATION UI */}
      <div className="pagination">
        <button
          className="btn"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          ◀
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={`btn ${currentPage === i + 1 ? "active-page" : ""}`}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          className="btn"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          ▶
        </button>
      </div>

      {showModal && (
        <AddMovieModal
          onClose={() => setShowModal(false)}
          onAdd={addMovie}
        />
      )}
    </div>
  );
}

export default Home;