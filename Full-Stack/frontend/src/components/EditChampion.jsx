import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api";
import Championform from "./Championform";

function EditChampion() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [champion, setChampion] = useState(null);

  useEffect(() => {
    api(`/champions/${id}`)
      .then(setChampion)
      .catch((err) => console.error(err));
  }, [id]);

  const handleEdit = async (formData) => {
    try {
      await api(`/champions/${id}`, {
        method: "PUT",
        body: formData,
      });
      navigate("/list");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Modifier le champion</h2>
      <Championform
        initial={champion}
        onSubmit={handleEdit}
        submitLabel="Modifier"
      />
    </div>
  );
}

export default EditChampion;
