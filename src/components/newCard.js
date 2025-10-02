// src/components/newCard.js
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { addFavorite, removeFavorite } from "../Redux/Action/FavAction";

function Card(props) {
   const favorites = useSelector((state) => state.myFavReducer.favorites);
  const dispatch = useDispatch();

  const isFavourite = favorites.some((item) => item.id === props.id);

  const handleClick = () => {
    const movie = {
      id: props.id,
      title: props.title,
      image: props.image,
    };

    if (isFavourite) {
       dispatch(removeFavorite(movie.id));
    } else {
      dispatch(addFavorite(movie));
    }
  };

  return (
    <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden position-relative movie-card">
      <div className="position-relative">
        {props.showImage !== false && (
          <div className="position-relative">
            <img
              src={props.image}
              className="card-img-top"
              style={{ height: "400px", objectFit: "cover" }}
              alt={props.title}
            />
          </div>
        )}
      </div>
      <div className="card-body">
        <h6 className="card-title mt-3 fw-bold text-truncate">{props.title}</h6>
        {props.description && (
          <p className="card-text">Overview: {props.description}</p>
        )}

        {props.releaseDate && (
          <h6 className="text-muted mb-1">Release Date: {props.releaseDate}</h6>
        )}

        {props.rating && (
          <h6 className="text-muted">Rating: {props.rating} / 10</h6>
        )}

        <div className="d-flex justify-content-between align-items-center">
          {props.path && (
            <Link to={props.path} className="btn btn-warning">
              {props.btn}
            </Link>
          )}
          <i
            className={`fs-3 bi ${
              isFavourite ? "bi-heart-fill text-warning" : "bi-heart"
            }`}
            onClick={handleClick}
          />
        </div>
      </div>
    </div>
  );
}

export default Card;
