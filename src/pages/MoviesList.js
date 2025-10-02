import { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "../components/MovieCard";
import SearchBar from "./SearchBar";
import MySpinner from "../components/mySpinner";  
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../Redux/Action/FavAction";
import { LoaderAction } from "../Redux/Action/LoaderAction";  

function MoviesList() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const API_KEY = "a18352536f548801eff51efc49355dd1";

  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.myFavReducer.favorites);

  const mySpinner = useSelector((state) => state.myLoaderReducer.loader);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setIsSearching(true);
    setPage(1);
  };

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        dispatch(LoaderAction(true));  
        let url;
        if (isSearching && searchQuery) {
          url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchQuery}&page=${page}`;
        } else {
          url = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=en-US&page=${page}`;
        }
        const res = await axios.get(url);
        setMovies(res.data.results);
      } catch (err) {
        console.error(err);
      } finally {
        dispatch(LoaderAction(false));  
      }
    };
    fetchMovies();
  }, [page, searchQuery, isSearching, dispatch]);

  const isFavorite = (movie) =>
    favorites.some((f) => f.id === movie.id);

  const toggleFavorite = (movie) => {
    if (isFavorite(movie)) {
      dispatch(removeFavorite(movie.id));
    } else {
      dispatch(addFavorite(movie));
    }
  };

  return (
    <div className="container my-5">
      <SearchBar onSearch={handleSearch} />

      <h2 className="fw-bold mb-4 text-warning">
        {isSearching ? "Search Results" : "Now Playing"}
      </h2>

       {mySpinner ? (
        <MySpinner />
      ) : (
        <>
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
            {movies.length > 0 ? (
              movies.map((movie) => (
                <div className="col" key={movie.id}>
                  <MovieCard
                    movie={movie}
                    toggleFavorite={toggleFavorite}
                    isFavorite={isFavorite}
                  />
                </div>
              ))
            ) : (
              <p className="text-danger fw-bold">No movies found</p>
            )}
          </div>

          <div className="pagination text-center mt-4">
            <button
              className="btn btn-warning mx-2"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>
            <span> Page {page} </span>
            <button
              className="btn btn-warning mx-2"
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default MoviesList;
