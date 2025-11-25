import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

/*
AppLayout.jsx
- Header fixe en haut
- Sidebar fixe à gauche (ou drawer en mobile)
- Main content avec padding (évite d'être caché par header/sidebar)
- Passe le chemin de ton image locale au Header (logo/avatar)
*/

export default function AppLayout() {
const [sidebarOpen, setSidebarOpen] = useState(false);
const LOGO = "/mnt/data/IMG_4651.jpeg"; // ton image locale (fournie)

return (
<div className="min-h-screen bg-gray-50">
<Header onMenuClick={() => setSidebarOpen(true)} logo={LOGO} />

<Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

{/* Main content: padding top = header height (h-16), padding-left for lg sidebar */}
<main className="pt-16 lg:pl-64 p-6">
<div className="max-w-7xl mx-auto">
{/* Outlet affichera la page (ex: Dashboard) */}
<Outlet />
</div>
</main>
</div>
);
}

