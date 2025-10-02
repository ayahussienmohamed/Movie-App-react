import { useSelector, useDispatch } from "react-redux";
import MovieCard from "../components/MovieCard";
import { removeFavorite } from "../Redux/Action/FavAction";

function Favorites() {
  const favorites = useSelector((state) => state.myFavReducer.favorites);
  const dispatch = useDispatch();

  const handleRemove = (id) => {
    dispatch(removeFavorite(id));
  };

  return (
    <div className="container my-5">
      <h2 className="fw-bold mb-4 text-warning">My Favorite Movies ❤️</h2>
      
      {favorites.length > 0 ? (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          {favorites.map((movie) => (
            <div className="col" key={movie.id}>
              <MovieCard
                movie={movie}
                toggleFavorite={() => handleRemove(movie.id)}
                isFavorite={() => true}  
              />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-danger fw-bold">No favorite movies yet!</p>
      )}
    </div>
  );
}

export default Favorites;
