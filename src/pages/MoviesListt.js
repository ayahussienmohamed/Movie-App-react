// src/pages/MoviesListt.js
import { useEffect, useState } from "react";
import Card from "../components/newCard"; 
import SearchBar from "./SearchBar";
import MySpinner from "../components/mySpinner";
import { useDispatch, useSelector } from "react-redux";
import { GetMoviesList } from "../Redux/Action/MoviesAction";  

function MoviesListt() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");  
  const [isSearching, setIsSearching] = useState(false);

  const dispatch = useDispatch();
  const loader = useSelector((state) => state.myLoaderReducer.loader);  
  const movies = useSelector((state) => state.myMoviesListReducer.movies);  

  const handleSearch = (query) => {
    setSearchQuery(query);
    setIsSearching(true);
    setPage(1);
    dispatch(GetMoviesList(query, 1)); 
  };

  useEffect(() => {
    if (isSearching && searchQuery) {
      dispatch(GetMoviesList(searchQuery, page)); 
    } else {
      dispatch(GetMoviesList(null, page));  
    }
  }, [dispatch, page, searchQuery, isSearching]);

  return (
    <div className="container my-5">
      <SearchBar onSearch={handleSearch} />

      <h2 className="fw-bold mb-4 text-warning">
        {isSearching ? "Search Results" : "Now Playing"}
      </h2>

      {loader ? (
        <MySpinner />
      ) : (
        <>
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
            {movies.length > 0 ? (
              movies.map((movie) => (
                <div className="col" key={movie.id}>
                  <Card
                    id={movie.id}
                    title={movie.title}
                    image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    description={movie.overview}
                    releaseDate={movie.release_date}
                    rating={movie.vote_average}
                    path={`/movies/${movie.id}`}
                    btn="Details"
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

export default MoviesListt;
