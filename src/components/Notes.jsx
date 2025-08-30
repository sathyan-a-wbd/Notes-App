import React, { useRef, useState } from "react";
import { useNotes } from "./NotesContext";
import { Paper } from "@mui/material";
import { useEffect } from "react";
import { MdDeleteOutline } from "react-icons/md";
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
  }, []);

  let filteredData = state.notes.filter(
    (note) =>
      note.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      note.note.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      note.label.toLowerCase().includes(state.searchQuery.toLowerCase())
  );

  const handleDelete = (id) => {
    dispatch({ type: "Delete", ID: id });
  };
  //From Hero

  // Keep editor synced with reducer (without breaking caret)

  //END
  return (
    <section
      className={`notesec ${darkMode ? "sb" : "sw"} w-full flex justify-center`}
    >
      <div
        className={` mt-10 view gap-4 w-[80%] md:w-[70%] ${
          view
            ? "lg:grid lg:grid-cols-4 xl:grid-cols-3 " // 👈 grid only from lg
            : "flex flex-col gap-3"
        } `}
      >
        {filteredData.map((n, i) => {
          return (
            <Paper
              elevation={3}
              style={{ backgroundColor: n.bgColor ? n.bgColor : "white" }}
              key={n.id}
              className={`shadow-lg border min-h-[100px] flex flex-col overflow-hidden px-3 py-3  ${
                n.bgColor ? n.bgColor : "bg-white"
              }`}
            >
              <p>{n.title}</p>
              <div
                className="prose text-md"
                dangerouslySetInnerHTML={{ __html: n.note }}
              />
              <div>
                {n.label ? (
                  <label className="text-xs border px-2 py-0.5 rounded-sm">
                    {n.label}
                  </label>
                ) : (
                  ""
                )}
              </div>
              <div className="w-full flex items-end justify-end text-[25]">
                <MdDelete role="button" onClick={() => handleDelete(n.id)} />
              </div>
            </Paper>
          );
        })}
      </div>
    </section>
  );
};

export default Notes;
