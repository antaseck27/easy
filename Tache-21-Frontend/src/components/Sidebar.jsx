// Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
return (
<aside className="hidden lg:block fixed top-16 left-0 w-64 h-[calc(100vh-4rem)] bg-white border-r border-gray-100 p-4">
<nav className="flex flex-col gap-2">
<NavLink to="/dashboard" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-blue-50">
<span className="w-8 h-8 rounded-md bg-blue-500 text-white flex items-center justify-center">D </span>
<span className="text-gray-800 font-medium">Dashboard</span>
</NavLink>

<NavLink to="/transactions" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50 text-gray-700">
<span></span> Transactions
</NavLink>

<NavLink to="/transfer" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50 text-gray-700">
<span></span> Transfert
</NavLink>

<NavLink to="/profile" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50 text-gray-700">
<span></span> Profil
</NavLink>

<NavLink to="/support" className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50 text-gray-700">
<span></span> Support
</NavLink>

<div className="mt-6 border-t pt-4">
<button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 text-sm">Déconnexion</button>
</div>
</nav>
</aside>
);
}

