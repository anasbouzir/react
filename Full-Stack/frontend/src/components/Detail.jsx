import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
function Detail({ id, nom, image, qualif, age, actif, onDelete }) {
  const [isDetailsVisible, changeState] = useState(false);
  const { isAdmin } = useAuth();
  const navigate = useNavigate();

  function handleCarriereProfClick() {
    const wikipediaUrl = `https://wikipedia.org/wiki/${encodeURIComponent(nom)}`;
    window.open(wikipediaUrl, "_blank");
  }

  function handleDeleteClick() {
    if (window.confirm(`Voulez-vous vraiment supprimer ${nom} ?`)) {
      onDelete(id);
    }
  }

  return (
    <div className="col-md-4 mb-3">
      <div className="card h-100">
        <img
          src={`/images/${image}`}
          className="card-img-top"
          alt={nom}
          style={{ height: "250px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h5 className="card-title">{nom}</h5>

          {isDetailsVisible && (
            <ul className="list-group list-group-flush mb-3">
              <li className="list-group-item">
                <strong>Qualification :</strong> {qualif}
              </li>
              <li className="list-group-item">
                <strong>Âge :</strong> {age} ans
              </li>
              <li className="list-group-item">
                <strong>Encore actif :</strong> {actif ? "Oui" : "Non"}
              </li>
            </ul>
          )}

          <div className="d-flex flex-wrap gap-2">
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => changeState(!isDetailsVisible)}
            >
              {isDetailsVisible ? "Cacher Détails" : "Afficher Détails"}
            </button>

            <button
              className="btn btn-info btn-sm text-white"
              onClick={handleCarriereProfClick}
            >
              Carrière professionnelle
            </button>

            {isAdmin && (
              <>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => navigate("/edit/" + id)}
                >
                  Modifier
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={handleDeleteClick}
                >
                  Supprimer
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Detail;
