
import { Search } from "lucide-react";

function SearchBar({ city, setCity, onSearch, loading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 w-full max-w-xl mx-auto"
    >
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name..."
        className="flex-1 min-w-0 rounded-xl px-5 py-4
        bg-white/15 border border-white/20 text-white
        placeholder:text-white/60 outline-none
        focus:ring-2 focus:ring-white/50"
      />

      <button
        type="submit"
        disabled={loading || !city.trim()}
        className="bg-white text-indigo-700 px-5 py-4
        rounded-xl font-semibold hover:bg-indigo-100
        disabled:opacity-50 transition"
      >
        <Search size={22} />
      </button>
    </form>
  );
}

export default SearchBar;
