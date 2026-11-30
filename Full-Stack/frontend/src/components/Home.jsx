import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

function Home() {
  const { username } = useAuth();

  return (
    <div className="container mt-5">
      <div className="p-5 mb-4 bg-light rounded-3 shadow-sm border">
        <div className="container-fluid py-3">
          <h1 className="display-5 fw-bold text-dark">
            Bienvenue, {username} !
          </h1>
          <p className="col-md-8 mx-auto fs-5 text-muted mt-3">
            Découvrez, gérez et enrichissez le palmarès des plus grands
            champions sportifs tunisiens.
          </p>
          <div className="d-flex justify-content-center gap-3 mt-4">
            <Link to="/list" className="btn btn-primary btn-lg px-4">
              Voir les Champions
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
