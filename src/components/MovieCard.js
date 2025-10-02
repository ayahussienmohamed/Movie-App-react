 import { Link } from "react-router-dom";  
import "./MovieCard.css";

function MovieCard({ movie, toggleFavorite, isFavorite }) {
  return (

    <div className="movie-card h-100">
        
       <div className="poster-wrapper">
        <Link to={`/movie/${movie.id}`}>  
          <img
            src={
              movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : "./not_foundimage.png"
            }
            alt={movie.title}
            className="card-img"
          />
        </Link>

         <div className="rating-circle">
          <svg viewBox="0 0 36 36" width="50" height="50">
            <path
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              stroke="#e6e6e6"
              strokeWidth="4"
              fill="none"
            />
            <path
              stroke={
                movie.vote_average > 7
                  ? "green"
                  : movie.vote_average > 5
                  ? "orange"
                  : "red"
              }
              strokeDasharray={`${(movie.vote_average / 10) * 100}, 100`}
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="18" cy="18" r="15" fill="#14532d" />
            <text
              x="18"
              y="20.5"
              textAnchor="middle"
              fill="#fff"
              fontSize="8"
              dominantBaseline="middle"
            >
              {Math.round(movie.vote_average * 10)}%
            </text>
          </svg>
        </div>
      </div>

       <div className="card-body">
        <h6 className="card-title">{movie.title}</h6>
        <div className="card-footer">
          <p className="release-date">{movie.release_date}</p>
          <i
            className={`bi ${
              isFavorite(movie) ? "bi-heart-fill text-danger" : "bi-heart"
            }`}
            onClick={() => toggleFavorite(movie)}
          ></i>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
