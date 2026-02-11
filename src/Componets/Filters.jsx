import { useEffect, useState } from "react";
import { getCategories } from "../services/api";

const Filters = ({ setCategory }) => {
  const [cats, setCats] = useState([]);

  useEffect(() => {
    getCategories().then((res) =>
      setCats(res.data.categories)
    );
  }, []);

  return (
    <select
      onChange={(e) => setCategory(e.target.value)}
      className="p-2 border rounded"
    >
      <option value="">All</option>
      {cats.map((c) => (
        <option key={c.idCategory}>{c.strCategory}</option>
      ))}
    </select>
  );
};

export default Filters;
