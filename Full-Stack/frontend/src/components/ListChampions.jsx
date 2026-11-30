import { useState, useEffect } from "react";
import { api } from "../api";
import Detail from "./Detail";
import { useAuth } from "../AuthContext";
function ListChampions() {
  const [champions, setChampions] = useState([]);
  

  useEffect(() => {
    api("/champions")
      .then(setChampions)
      .catch((err) => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    await api(`/champions/${id}`, { method: "DELETE" });
    setChampions(champions.filter((c) => c.id !== id));
  };

  return (
    <div className="container mt-4">
      <h2>Liste des Champions</h2>
      <div className="row g-3">
        {champions.map((c) => (
          <Detail key={c.id} {...c} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}
export default ListChampions;
