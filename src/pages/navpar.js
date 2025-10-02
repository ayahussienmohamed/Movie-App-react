import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import "./nav.css";
import { changeLanguage } from "../Redux/Action/Action";
import { changeTheme } from "../Redux/Action/ThemeAction";

function Navbar() {
  const language = useSelector((state) => state.myLangReducer.lang);
  const theme = useSelector((state) => state.myThemeReducer.theme);
  const favoritesCount = useSelector( (state) => state.myFavReducer.favorites.length);

  const dispatch = useDispatch();

  const handleLanguage = () => {
    dispatch(changeLanguage(language === "EN" ? "AR" : "EN"));
  };

  const handleTheme = () => {
    dispatch(changeTheme(theme === "light" ? "dark" : "light"));
  };

  return (
    <nav className="navbar">
      <div className="logo">Movie App</div>
      <ul className="nav-links">
        <li><Link to="/" className="active">Home</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/register">Register</Link></li>
        <li><Link to="/movies">Movies</Link></li>
        <li><Link to="/todo">Todo</Link></li>
         <li><Link to="/new">New</Link></li>
         <li>
          <Link to="/Favorites">
            Favorites <span className="badge bg-danger">{favoritesCount}</span>
          </Link>
        </li>

        <li className="nav-item language-item" onClick={handleLanguage}>
          {language}
        </li>
        <li className="nav-item language-item" onClick={handleTheme}>
          {theme}
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
