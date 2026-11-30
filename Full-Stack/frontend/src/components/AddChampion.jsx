import { useNavigate } from "react-router-dom";
import { api } from "../api";
import Championform from "./Championform";

function AddChampion() {
  const navigate = useNavigate();

  const handleAdd = async (formData) => {
    try {
      await api("/champions", { method: "POST", body: formData });
      navigate("/list");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "550px" }}>
      <div className="card shadow-sm border-0">
        <div className="card-body p-4 text-start">
          <h2 className="card-title text-center mb-4">Ajouter un champion</h2>
          <Championform onSubmit={handleAdd} submitLabel="Ajouter" />
        </div>
      </div>
    </div>
  );
}

export default AddChampion;
