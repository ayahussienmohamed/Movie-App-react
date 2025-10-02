import { legacy_createStore as createStore, combineReducers } from "redux";
import { composeWithDevTools } from "redux-devtools-extension";
import FavReducer from "./Reducer/FavReducer";

const rootReducer = combineReducers({
  favorite: FavReducer,
});

const store = createStore(rootReducer, composeWithDevTools());  

export default store;
