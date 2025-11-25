
// import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";

// import Home from "./pages/Home";
// import Signup from "./pages/Signup";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";

// import AppLayout from "./layouts/AppLayout";

// // Fonction de vérification
// const isLoggedIn = () => {
// return localStorage.getItem("token") ? true : false;
// };

// export default function App() {
// return (
// <Routes>

// {/* Pages publiques */}
// <Route path="/" element={<Home />} />
// <Route path="/signup" element={<Signup />} />
// <Route path="/login" element={<Login />} />

// {/* Layout protégé */}
// <Route
// path="/"
// element={
// isLoggedIn() ? <AppLayout /> : <Navigate to="/login" replace />
// }
// >
// <Route path="dashboard" element={<Dashboard />} />
// </Route>

// {/* Si aucune route trouvée → retour à Home */}
// <Route path="*" element={<Navigate to="/" replace />} />
// </Routes>
// );
// }


import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home"; // facultatif, si tu as une page Home
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import AppLayout from "./layouts/AppLayout";

// Vérifie si l'utilisateur est connecté (dev: regarde localStorage.token)
const isLoggedIn = () => {
return !!localStorage.getItem("token");
};

export default function App() {
return (
<Routes>
{/* page racine redirige vers login (ou home si tu préfères) */}
<Route path="/" element={<Navigate to="/login" replace />} />

{/* Pages publiques */}
<Route path="/home" element={<Home />} />

<Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
{/* si tu veux exposer /home: décommente */}
{/* <Route path="/home" element={<Home />} /> */}

{/* Layout protégé — si isLoggedIn true, AppLayout est rendu (avec Outlet) */}
<Route
path="/"
element={isLoggedIn() ? <AppLayout /> : <Navigate to="/login" replace />}
>
{/* Routes internes au layout protégé */}
<Route path="/dashboard" element={<Dashboard />} />
{/* Ajoute d'autres routes protégées ici (ex: /transactions, /profile...) */}
</Route>

{/* Catch-all : redirection vers login */}
<Route path="*" element={<Navigate to="/login" replace />} />
</Routes>
);
}

