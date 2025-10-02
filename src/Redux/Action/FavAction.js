  
export const addFavorite = (movie) => ({
  type: "ADD_FAVORITE",
  payload: movie,
});

export const removeFavorite = (id) => ({
  type: "REMOVE_FAVORITE",
  payload: id,
});


 