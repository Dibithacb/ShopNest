import React, { useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { UserIcon } from "@heroicons/react/24/outline";
import { HeartIcon } from "@heroicons/react/24/outline";

const Navbar = ({ onSearch }) => {
  const [search, setSearch] = useState("");

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <nav
      className="flex justify-between items-center
     px-10 py-4 bg-linear-to-r from-black via-gray to-blue
      text-white shadow-lg"
    >
      <div className="flex items-center gap-3">
        <img
          src="./ep.jpeg"
          alt="ShopNest logo"
          className="w-15 h-15 rounded-lg shadow-md"
        />
        <h1 className="text-3xl font-bold">ShopNest</h1>
      </div>

      <div
        className="flex items-center border border-gray-100
       rounded-3xl px-3 py-2 transform hover:translate-y-2 hover:shadow-lg
       hover:shadow-black/50 transition-all duration-200"
      >
        <MagnifyingGlassIcon className="h-5 w-5 text-gray-100" />

        <input
          type="text"
          className="outline-none text-gray-200"
          placeholder="Search for Products"
          value={search}
          onChange={handleSearchChange}
        />
      </div>

      <div className="flex justify-between items-center gap-4">
        <div className="flex flex-col">
          <UserIcon className="h-8 w-8 text-yellow-700 hover:cursor-pointer" />
          <span className="font-bold text-gray-500">Profile</span>
        </div>
        <div className="flex flex-col">
          <HeartIcon className="h-8 w-8 text-yellow-700 hover:cursor-pointer" />
          <span className="font-bold text-gray-500">Wishlist</span>
        </div>
        <div className="flex flex-col">
          <ShoppingCartIcon className="h-8 w-8 text-yellow-700 hover:cursor-pointer" />
          <span className="font-bold text-gray-500">Cart</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
