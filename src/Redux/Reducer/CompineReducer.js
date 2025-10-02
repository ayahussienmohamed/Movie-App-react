 import { combineReducers } from "redux";
 import LangReducer from "./LangReducer";
import ThemeReducer from "./ThemeReducer";
import FavReducer from "./FavReducer";
import LoaderReducer from "./LoaderReducer";
import MoviesListReducer from "./MoviesListReducer";



export default combineReducers ({
    myThemeReducer:ThemeReducer,
    myLangReducer:LangReducer ,
    myFavReducer:FavReducer,
    myLoaderReducer:LoaderReducer,
    myMoviesListReducer:MoviesListReducer
})