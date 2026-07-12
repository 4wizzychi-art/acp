import React, { useState, useEffect } from "react";
import { TbShoppingCart } from "react-icons/tb";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { Link } from "react-router-dom";
import { IoSunnyOutline, IoMoonOutline } from "react-icons/io5";

  
const Navbar = () => {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, [darkMode]);


  return (
    <nav className="fixed top-0 dark:bg-[#121212]/90 bg-white/90 ps-6 container mx-auto px-4 py-4 dark:text-white text-black">
      <div className="flex items-center justify-between">
         <p className="text-2xl font-extrabold cursor-pointer">
          ACPFBA
        </p>

<div className="flex gap-5">
          <div className="hidden md:flex items-center gap-8">
          <Link to="/page" className="nav-items">
            Inicio
          </Link>

          <Link to="/page" className="nav-items">
            Contacto
          </Link>

          <Link to="/page" className="nav-items">
            Tienda
          </Link>

          <Link to="/" className="nav-items">
            Login
          </Link>

    
        </div>
<div className="flex gap-2 items-center">
  
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-md transition-colors duration-300 hover:bg-gray-100"
          aria-label="Toggle Menu"
        >
          {open ? <HiX size={30} /> : <HiMenuAlt3 size={30} />}
        </button>
              <TbShoppingCart
            size={24}
            className="cursor-pointer transition-transform duration-300 hover:scale-110"
          />

<button
  onClick={() => setDarkMode(!darkMode)}
  className="ms-2 relative w-13 md:w-14 h-6 rounded-full bg-black/90 dark:bg-white/90 transition-colors duration-300"
>
  <span
    className={`absolute top-0.5 left-0.5 flex h-5 w-5 items-center justify-center rounded-full shadow transition-transform duration-300 ${
      darkMode ? "translate-x-6 md:translate-x-8" : "translate-x-0"
    }`}
  >
    {darkMode ? (
      <IoMoonOutline className="text-white text-sm" />
    ) : (
      <IoSunnyOutline className="text-black text-sm" />
    )}
  </span>
</button>
</div>
</div>
      
      </div>


      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open
            ? "max-h-96 opacity-100 mt-4"
            : "max-h-0 opacity-0 mt-0"
        }`}
      >
        <div className="flex flex-col gap-4 rounded-lg bg-white text-black p-4 shadow-lg">
          <Link
            to="/page"
            className="nav-items"
            onClick={closeMenu}
          >
            Inicio
          </Link>

          <Link
            to="/page"
            className="nav-items"
            onClick={closeMenu}
          >
            Contacto
          </Link>

          <Link
            to="/page"
            className="nav-items"
            onClick={closeMenu}
          >
            Tienda
          </Link>

          <Link
            to="/"
            className="nav-items"
            onClick={closeMenu}
          >
            Login
          </Link>

          <div className="flex items-center gap-2 cursor-pointer">
            {/* <TbShoppingCart
              size={22}
              className="transition-transform duration-300 hover:scale-110"
            />
            <span>Cart</span> */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;