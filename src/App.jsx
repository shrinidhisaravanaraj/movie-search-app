import { useState } from "react";

const fakeMovies = [
  {
    id: 1,
    title: "Avengers: Endgame",
    release_date: "2019-04-26",
    poster_path: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SL1500_.jpg",
  },
  {
    id: 2,
    title: "Interstellar",
    release_date: "2014-11-07",
    poster_path: "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SL1500_.jpg",
  },
  {
    id: 3,
    title: "Barbie",
    release_date: "2023-07-21",
    poster_path: "https://m.media-amazon.com/images/I/71P6G1ePz7L._AC_SL1200_.jpg",
  },
  {
    id: 4,
    title: "Dangal",
    release_date: "2016-12-21",
    poster_path: "https://upload.wikimedia.org/wikipedia/en/9/99/Dangal_Poster.jpg",
  },
  {
    id: 5,
    title: "Inception",
    release_date: "2010-07-16",
    poster_path: "https://m.media-amazon.com/images/I/91Gk6VbEfHL._AC_SL1500_.jpg",
  },
];


function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);

  const searchMovies = () => {
    const filtered = fakeMovies.filter((movie) =>
      movie.title.toLowerCase().includes(search.toLowerCase())
    );
    setMovies(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-center mb-6 text-purple-600">🎬 Movie Search (Offline)</h1>

      <div className="flex justify-center gap-2 mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for a movie..."
          className="px-4 py-2 border rounded-md w-full max-w-md shadow"
        />
        <button
          onClick={searchMovies}
          className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
        >
          Search
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {movies.length === 0 ? (
          <p className="text-center col-span-full text-gray-500">
            {search ? "No movies found." : "Start searching!"}
          </p>
        ) : (
          movies.map((movie) => (
            <div key={movie.id} className="bg-white rounded shadow p-4 text-center">
              <img
                src={movie.poster_path}
                alt={movie.title}
                className="w-full h-64 object-cover rounded mb-2"
              />
              <h2 className="font-semibold">{movie.title}</h2>
              <p className="text-sm text-gray-600">{movie.release_date}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
