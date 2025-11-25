// Header.jsx
import React from "react";

export default function Header() {
return (
<header className="fixed top-0 left-0 right-0 h-16 bg-white shadow-sm flex items-center px-6 z-50">
{/* Left: search */}
<div className="flex items-center gap-4">
{/* <div className="text-xl font-semibold text-gray-800">MaBankApp</div> */}
<div className="flex items-center gap-2 text-xl font-bold text-blue-600">
  {/* Icône style banque */}
  <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-white">
    B
  </div>

  {/* Nom de l'application */}
  <span>BankApp</span>
</div>

<div className="hidden md:block">
<input
type="search"
placeholder="Rechercher une transaction..."
className="w-96 px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-200"
/>
</div>
</div>

{/* Right: icons + avatar */}
<div className="ml-auto flex items-center gap-4">
<button className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100">
<svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 ..." />
</svg>
</button>

<div className="flex items-center gap-3">
<div className="text-sm text-gray-600 hidden sm:block">
Mouhamed <div className="text-xs text-gray-400">Client Premium</div>
</div>
<img
src="https://i.pinimg.com/1200x/99/25/63/9925634eb606190b64cb37be81fce494.jpg"
// src="/mnt/data/IMG_4651.jpeg"
alt="avatar"
className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
/>
</div>
</div>
</header>
);
}

