import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { AuthProvider } from "./AuthContext.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./components/Layout";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";
import ListChampions from "./components/ListChampions";
import AddChampion from "./components/AddChampion";
import EditChampion from "./components/EditChampion";
import Contact from "./components/Contact";
import ProtectedRoute from "./components/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Login /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      {
        path: "home",
        element: <ProtectedRoute element={<Home />} />,
      },
      {
        path: "list",
        element: <ProtectedRoute element={<ListChampions />} />,
      },
      {
        path: "add",
        element: <ProtectedRoute element={<AddChampion />} adminOnly={true} />,
      },
      {
        path: "edit/:id",
        element: <ProtectedRoute element={<EditChampion />} adminOnly={true} />,
      },
      {
        path: "contact",
        element: <ProtectedRoute element={<Contact />} />,
      },
    ],
  },
]);

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider> 
  );

}

export default App;
