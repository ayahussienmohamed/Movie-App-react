// import { useEffect, useState } from "react";
// import axios from "axios";
// function MoviesList(props) {
//     const [movies, setMovies] = useState( []);
//     useEffect(() => {
//         axios.get('https://api.example.com/movies')
//           .then(response => {
//             setMovies(response.data);
//           })
//           .catch(error => {
//             console.error('Error fetching movies:', error);
//           });
//     }, [ ]);
//     return(<>
//     <h2>Movies List</h2>
//     <ul>
//         {props.movies.map(movie => (
//             <li key={movie.id}>{movie.title}</li>
//         ))}
//     </ul>
//     </>)
// }
// export default MoviesList;
"use strict";