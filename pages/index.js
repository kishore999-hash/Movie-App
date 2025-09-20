import { useState } from "react";

export default function Movies() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  const searchMovies = async (e) => {
    e.preventDefault();
    if (!query) return;

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${process.env.NEXT_PUBLIC_OMDB_KEY}&s=${query}`
      );
      const data = await res.json();
      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]); // agar result nahi hai
        alert("Movie not found!");
      }
    } catch (err) {
      console.error("Error fetching movies:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Movie Search 🎬</h1>
      <form onSubmit={searchMovies}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter movie name"
          style={{ padding: "8px", width: "250px" }}
        />
        <button type="submit" style={{ padding: "8px 12px", marginLeft: "8px" }}>
          Search
        </button>
      </form>

      <div style={{ marginTop: "20px" }}>
        {movies.map((m) => (
          <div key={m.imdbID} style={{ marginBottom: "20px" }}>
            <h3>{m.Title} ({m.Year})</h3>
            {m.Poster !== "N/A" && (
              <img src={m.Poster} alt={m.Title} width="150" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
