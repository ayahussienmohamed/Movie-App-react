import { useState } from "react";
import { useSelector } from "react-redux";
import "./SearchBar.css";
function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const theme = useSelector((state) => state.myThemeReducer.theme);  

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <div
      className={`container mb-5 p-4 rounded-4 shadow-sm search-container 
        ${theme === "light" ? "search-light" : "search-dark"}`}
    >
      <div className="text-center mb-3">
        <h1 className="fw-bold ">Welcome to our movie app</h1>
        <p className="text-muted lead">
          Millions of movies, TV shows, and people to discover. Explore now
        </p>
      </div>
      <div className="d-flex justify-content-center">
        <div className="input-group w-50">
          <input
            type="text"
            className="form-control form-control-lg rounded-start-pill"
            placeholder="Search for movies"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button
            className="btn btn-warning rounded-end-pill px-4 fw-bold"
            onClick={handleSearch}
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
