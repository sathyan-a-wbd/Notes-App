import React, { useEffect, useState } from "react";
import { useNotes } from "./NotesContext";
import { Paper } from "@mui/material";
import { MdDelete } from "react-icons/md";

const Notes = ({ view, setView, darkMode }) => {
  const { state, dispatch } = useNotes();
  const [isDelete, setIsDelete] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setView(false);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [setView]);

  const searchQuery = state.searchQuery?.toLowerCase() || "";
  const filteredData = state.notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery) ||
      note.note.toLowerCase().includes(searchQuery) ||
      note.label.toLowerCase().includes(searchQuery)
  );

  const handleDelete = (id) => {
    dispatch({ type: "Delete", ID: id });
  };

  return (
    <section
      className={`notesec ${darkMode ? "sb" : "sw"} w-full flex justify-center`}
    >
      <div
        className={`mt-10 gap-4 w-[80%] md:w-[70%] ${
          view
            ? "lg:grid lg:grid-cols-4 xl:grid-cols-3"
            : "flex flex-col gap-3"
        }`}
      >
        {filteredData.length > 0 ? (
          filteredData.map((n) => (
            <Paper
              elevation={3}
              key={n.id}
              style={{ backgroundColor: n.bgColor || "white" }}
              className="shadow-lg border min-h-[100px] flex flex-col overflow-hidden px-3 py-3"
            >
              <p className="font-semibold">{n.title}</p>
              <div
                className="prose text-md"
                dangerouslySetInnerHTML={{ __html: n.note }}
              />
              {n.label && (
                <div>
                  <label className="text-xs border px-2 py-0.5 rounded-sm mt-2">
                  {n.label}
                </label>
                </div>
              )}
              <div className="w-full flex items-end justify-end text-xl mt-2">
                <MdDelete
                  role="button"
                  onClick={() => handleDelete(n.id)}
                  className="cursor-pointer hover:text-red-500 transition"
                />
              </div>
            </Paper>
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-full">
            No notes found
          </p>
        )}
      </div>
    </section>
  );
};

export default Notes;
