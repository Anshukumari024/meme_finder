import { useState, useEffect } from "react";
import { fetchMemes } from "./utils/memeApi";

function App() {
  const [memes, setMemes] = useState([]);
  const [filteredMemes, setFilteredMemes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadMemes = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMemes();
      setMemes(data);
      setFilteredMemes(data);
    } catch {
      setError("⚠️ Unable to fetch memes. Try again!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMemes();
  }, []);

  // filter when search changes
  useEffect(() => {
    const results = memes.filter((meme) =>
      meme.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredMemes(results);
  }, [search, memes]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-purple-100 flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">Meme Gallery 😄</h1>

      {/* 🔍 Search bar */}
      <input
        type="text"
        placeholder="Search memes (e.g. 'button', 'doge', 'drake')..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md mb-6 px-4 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
      />

      {loading && <p className="text-gray-700">Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* Meme Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {filteredMemes.length > 0 ? (
          filteredMemes.map((meme) => (
            <div
              key={meme.id}
              className="bg-white rounded-xl shadow-md hover:scale-105 transition-transform p-3"
            >
              <img
                src={meme.url}
                alt={meme.name}
                className="rounded-lg w-full h-48 object-cover"
              />
              <p className="mt-2 font-semibold text-gray-700 text-center">
                {meme.name}
              </p>
            </div>
          ))
        ) : (
          !loading && (
            <p className="text-gray-600 col-span-full text-lg text-center">
              No memes found 😢
            </p>
          )
        )}
      </div>
    </div>
  );
}

export default App;
