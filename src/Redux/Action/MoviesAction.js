
// function GetMoviesList() {
//     return function (dispatch) {
//       axios
//         .get(
//           `https://api.themoviedb.org/3/movie/now_playing?api_key=YOUR_API_KEY&language=en-US&page=1` )
//         .then((response) => {
//           dispatch({
//             type: "GET_MOVIES_LIST",
//             payload: response.data.results,
//           });
//         })
//         .catch((error) => {
//           console.error("Error fetching movies:", error);
//         });
//     };
// }
// import axios from "axios";
// export const GetMoviesList = () => (dispatch) => {
//     const API_KEY = "a18352536f548801eff51efc49355dd1";
//     return axios .get(
//               `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}`)
//             .then((response) => {
//               dispatch({
//                 type: "GET_MOVIES_LIST",
//                 payload: response.data.results,
//               });
//             })
//             .catch((error) => {
//               console.error("Error fetching movies:", error);
//             });
// }
import { axiosInstance } from "../../AxiosInstance/axiosInstance";  

const API_KEY = "a18352536f548801eff51efc49355dd1";

export const GetMoviesList = (query = null, page = 1) => (dispatch) => {
  let url = "";

  if (query) {
    url = `/search/movie?api_key=${API_KEY}&query=${query}&page=${page}`;
  } else {
    url = `/movie/now_playing?api_key=${API_KEY}&language=en-US&page=${page}`;
  }

  return axiosInstance
    .get(url)
    .then((response) => {
      dispatch({
        type: "GET_MOVIES_LIST",
        payload: response.data.results,
      });
    })
    .catch((error) => {
      console.error("Error fetching movies:", error);
    });
};
