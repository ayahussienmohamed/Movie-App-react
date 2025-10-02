const INITIAL_STATE = { movies: [] };



export default function MoviesListReducer(state = INITIAL_STATE, action) {
  switch (action.type) {
    case "GET_MOVIES_LIST":
      return { ...state, movies: action.payload };
    default:
      return state;
  }}