import MoviesList from "./MoviesList";
import { useSelector } from "react-redux";

function Home() {
  const theme = useSelector((state) => state.myThemeReducer.theme);  

  return (
    <div
      className={`home-page p-4 ${
        theme === "light" ? "bg-light text-dark" : "bg-dark text-light"
      }`}
    >
      <h1
        style={{
          textAlign: "center",
          fontWeight: "bold",
        }}
      >
        Welcome to Home Page
      </h1>

      <MoviesList />
    </div>
  );
}

export default Home;
