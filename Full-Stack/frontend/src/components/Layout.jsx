import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import NavBar from './NavBar'

function Layout() {
  // 1. On appelle les hooks À L'INTÉRIEUR du composant, avec des accolades { }
  const { isAuthenticated,isAdmin,username, handleLogout } = useAuth();
  const navigate = useNavigate();

  // 2. On crée la fonction onLogout demandée par l'énoncé
  const onLogout = () => {
    handleLogout();
    navigate("/");
  };

  // 3. On passe les props à NavBar et on affiche les pages enfants via Outlet
  return (
    <>
      <NavBar
        isAuthenticated={isAuthenticated}
        username={username}
        onLogout={onLogout}
        isAdmin={isAdmin}
      />
      <Outlet />
    </>
  );
}

export default Layout;
