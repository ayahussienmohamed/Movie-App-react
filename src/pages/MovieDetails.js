import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function MovieDetails() {
  const { id } = useParams();  
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);

  const API_KEY = "a18352536f548801eff51efc49355dd1";

   useEffect(() => {
    setIsLoading(true);
    axios
      .get(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`)
      .then((res) => {
        setMovie(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching movie:", err);
        setIsLoading(false);
      });
  }, [id]);

   useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  const isFavorite = (movie) => {
    return favorites.some((f) => f.id === movie.id);
  };

  const toggleFavorite = (movie) => {
    let updated;
    if (isFavorite(movie)) {
      updated = favorites.filter((f) => f.id !== movie.id);
    } else {
      updated = [...favorites, movie];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

   if (isLoading) {
    return (
      <div className="container text-center my-5">
        <p className="fs-4 text-warning fw-bold">⏳ Loading movie...</p>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container text-center my-5">
        <p className="fs-4 text-danger fw-bold">This movie not found</p>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="row">
         <div className="col-md-4">
          <img
            src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
            className="img-fluid rounded shadow"
            alt={movie.title}
          />
        </div>

         <div className="col-md-8 rounded p-4 shadow-sm position-relative">
           <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="fw-bold border-bottom pb-2">{movie.title}</h2>
            <i
              className={`fs-1 bi ${
                isFavorite(movie) ? "bi-heart-fill text-warning" : "bi-heart"
              }`}
              style={{ cursor: "pointer" }}
              onClick={() => toggleFavorite(movie)}
            ></i>
          </div>

           <div className="d-flex gap-4 mb-3">
            <p className="mb-0 fs-5 fw-bold">
              <strong>Release Date: </strong> {movie.release_date}
            </p>
            <p className="mb-0 fs-5 fw-bold">
              <strong>Rating: </strong> ⭐ {movie.vote_average}/10
            </p>
          </div>

           <div className="bg-light p-3 rounded mb-3">
            <h5 className="fw-bold">Overview</h5>
            <p className="small fs-5" style={{ lineHeight: "1.6" }}>
              {movie.overview}
            </p>
          </div>

           <div className="mb-3">
            <div className="mt-2 d-flex flex-wrap gap-2">
              {movie.genres?.map((genre) => (
                <button
                  key={genre.id}
                  style={{ backgroundColor: "#a7dd14" }}
                  className="btn btn-sm px-4 text-dark fw-bold rounded-pill mx-1 my-2"
                  disabled
                >
                  {genre.name}
                </button>
              ))}
            </div>
          </div>

           <div className="d-flex flex-wrap gap-4 mb-3">
            <p className="mb-0">
              <strong>Duration: </strong> {movie.runtime} Mins
            </p>
            <p className="mb-0">
              <strong>Language: </strong> {movie.original_language?.toUpperCase()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
