import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-blue-100 to-purple-100">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">Emoji Search</h1>
      <input
        type="text"
        placeholder="face"
        className="w-80 px-4 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
        disabled
      />
      <Link
        to="/search"
        className="mt-8 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg shadow-lg transition"
      >
        Go to Search Page →
      </Link>
    </div>
  );
}

export default Home;
