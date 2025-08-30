import React, { useState, useEffect } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { CiSearch } from "react-icons/ci";
import { IoGridOutline } from "react-icons/io5";
import { CiGrid2H } from "react-icons/ci";
import { FaToggleOff } from "react-icons/fa6";
import { FaToggleOn } from "react-icons/fa6";
import { useNotes } from "./NotesContext";
import { FaRegNoteSticky } from "react-icons/fa6";

function NavBar({ darkMode, setDarkMode, view, setView }) {
  const { state, dispatch } = useNotes();

  const handleDarkMode = () => {
    setDarkMode(!darkMode);
    dispatch({ type: "darkMode", dBgColor: darkMode });
  };
  let handleView = () => {
    setView(!view);
  };

  return (
    <nav
      className={`nav ${
        darkMode ? "dark" : "light"
      } font-poppins w-full p-2 flex justify-between items-center`}
    >
      <div className="ml-5 flex items-center">
        <h2 className="font-bold flex items-center font-poppins logo text-[15px] sm:text-[25px] ">
          <img
            src="https://img.icons8.com/bubbles/100/create-new.png"
            className="w-[25px] h-[25px] sm:w-[50px] sm:h-[50px]"
          />
          Notes{" "}
        </h2>
      </div>
      <div className="w-[55%]">
        <div
          className={`srch ${
            darkMode ? "dark" : "light"
          } input-field  w-full flex  items-center py-2`}
        >
          <input
            placeholder="Search"
            type="text"
            className="flex-1 px-3 "
            onChange={(e) =>
              dispatch({ type: "SET_SEARCH", search: e.target.value })
            }
          />
          <CiSearch
            size={25}
            role="button"
            className="mr-2 flex font-bold srch-btn"
          />
        </div>
      </div>
      <div className="flex items-center gap-4  ">
        {!view ? (
          <IoGridOutline
            size={25}
            role="button"
            className={`toggle ${darkMode ? "dark" : "light"} hidden md:inline`}
            onClick={handleView}
          />
        ) : (
          <CiGrid2H
            size={25}
            role="button"
            className={`toggle ${darkMode ? "dark" : "light"} hidden md:inline`}
            onClick={handleView}
          />
        )}

        {!darkMode ? (
          <FaToggleOff
            size={25}
            role="button"
            onClick={handleDarkMode}
            className={`toggle ${darkMode ? "dark" : "light"}`}
          />
        ) : (
          <FaToggleOn
            size={25}
            role="button"
            className={`toggle ${darkMode ? "dark" : "light"}`}
            onClick={handleDarkMode}
          />
        )}
      </div>
    </nav>
  );
}

export default NavBar;
