const SearchBar = ({ setQuery }) => {
  return (
    <input
      placeholder="Search meals..."
      onChange={(e) => setQuery(e.target.value)}
      className="w-full p-2 border rounded"
    />
  );
};

export default SearchBar;
