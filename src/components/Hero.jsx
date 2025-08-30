import React, { useEffect, useRef, useState } from "react";
import { Paper } from "@mui/material";
import { BsTypeH1, BsTypeH2 } from "react-icons/bs";
import { PiTextAaBold, PiTextAUnderlineBold } from "react-icons/pi";
import { HiOutlineBold } from "react-icons/hi2";
import { FiItalic } from "react-icons/fi";
import { MdOutlineFormatUnderlined, MdOutlineNewLabel } from "react-icons/md";
import { TbBackground } from "react-icons/tb";
import { BiSolidSquareRounded } from "react-icons/bi";
import { FaPlus } from "react-icons/fa6";
import { useNotes } from "./NotesContext";

const Hero = ({ darkMode }) => {
  const { state, dispatch } = useNotes();
  const editorRef = useRef(null);
  const [validationError, setValidationError] = useState({
    note: "",
    title: "",
  });

  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (el.innerHTML !== state.inputs.note) {
      el.innerHTML = state.inputs.note || "";
    }
  }, [state.inputs.note]);

  const handleInput = () => {
    const html = editorRef.current?.innerHTML ?? "";
    dispatch({ type: "SetInput", field: "note", value: html });
  };
  const handleChange = (e) => {
    dispatch({ type: "SetInput", field: e.target.name, value: e.target.value });
  };

  const handleTitleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
      state.isNotesClicked = false;
      state.isFormatClicked = false;
      state.isBackground = false;
      state.isLabel = false;
    }
  };

  // Formatting helpers
  const formatBlock = (tag) => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    document.execCommand("formatBlock", false, tag);
    handleInput();
  };

  const inlineCmd = (cmd) => () => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    document.execCommand(cmd, false, null);
    handleInput();
  };

  const onToolMouseDown = (e) => e.preventDefault();

  // Keyboard shortcuts inside editor
  const onEditorKeyDown = (e) => {
    if (e.ctrlKey || e.metaKey) {
      const k = e.key.toLowerCase();
      if (k === "b") {
        e.preventDefault();
        inlineCmd("bold")();
      }
      if (k === "i") {
        e.preventDefault();
        inlineCmd("italic")();
      }
      if (k === "u") {
        e.preventDefault();
        inlineCmd("underline")();
      }
      if (k === "1") {
        e.preventDefault();
        formatBlock("H1");
      }
      if (k === "2") {
        e.preventDefault();
        formatBlock("H2");
      }
      if (k === "0") {
        e.preventDefault();
        formatBlock("P");
      }
    }
  };

  let handleSubmit = (e) => {
    if (e) e.preventDefault();
    let errors = { note: "", title: "" };
    let isValid = true;

    if (!state.inputs.note.trim() || state.inputs.note === "<br>") {
      errors.note = "Note cannot be empty";
      isValid = false;
    } else if (!state.inputs.title.trim() || state.inputs.title === "<br>") {
      errors.title = "Title cannot be empty";
      isValid = false;
    }
    setValidationError(errors);

    if (!isValid) return;

    dispatch({ type: "addNote" });
    state.isNotesClicked = false;
    state.isFormatClicked = false;
    state.isBackground = false;
    state.isLabel = false;
  };
  return (
    <main
      className={`main ${
        darkMode ? "dark" : "light"
      } flex items-center justify-center`}
    >
      <div className="w-[80%] md:w-[55%] mt-20">
        <form onSubmit={handleSubmit}>
          <Paper
            elevation={3}
            style={{ backgroundColor: state.inputs.bgColor }}
            className={`take ${
              darkMode ? "dark" : "light"
            } w-full grid items-start shadow border p-3 `}
          >
            {/* Title */}
            {state.isNotesClicked && (
              <input
                name="title"
                type="text"
                value={state.inputs.title}
                onKeyDown={handleTitleKeyDown}
                onChange={handleChange}
                placeholder="Title"
                className={`${
                  darkMode ? "dark" : "light"
                } flex-1 w-full py-2 text-lg font-semibold outline-none`}
              />
            )}
            {validationError.title && (
              <span style={{ color: "red" }} className="text-xs">
                {validationError.title}
              </span>
            )}

            {/* Rich text editor */}
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              className="block min-h-[50px] p-2 w-full rounded max-w-full break-words whitespace-pre-wrap overflow-hidden border outline-none"
              onInput={handleInput}
              onClick={() => dispatch({ type: "disNotesBox" })}
              onKeyDown={onEditorKeyDown}
              data-placeholder="Take a note..."
            ></div>

            {validationError.note && (
              <span style={{ color: "red" }} className="text-xs">
                {validationError.note}
              </span>
            )}

            {/* Formatting Toolbar */}
            {state.isFormatClicked && (
              <Paper
                style={{
                  color: darkMode ? "white" : "black",
                  backgroundColor: darkMode ? "black" : "white",
                }}
                className="flex gap-4 py-2.5 text-md shadow-lg border p-2 mt-2"
              >
                <button
                  type="button"
                  onMouseDown={onToolMouseDown}
                  onClick={() => formatBlock("H1")}
                  title="Heading 1"
                >
                  <BsTypeH1 />
                </button>
                <button
                  type="button"
                  onMouseDown={onToolMouseDown}
                  onClick={() => formatBlock("H2")}
                  title="Heading 2"
                >
                  <BsTypeH2 />
                </button>
                <button
                  type="button"
                  onMouseDown={onToolMouseDown}
                  onClick={() => formatBlock("P")}
                  title="Normal"
                >
                  <PiTextAaBold />
                </button>
                <button
                  type="button"
                  onMouseDown={onToolMouseDown}
                  onClick={inlineCmd("bold")}
                  title="Bold"
                >
                  <HiOutlineBold />
                </button>
                <button
                  type="button"
                  onMouseDown={onToolMouseDown}
                  onClick={inlineCmd("italic")}
                  title="Italic"
                >
                  <FiItalic />
                </button>
                <button
                  type="button"
                  onMouseDown={onToolMouseDown}
                  onClick={inlineCmd("underline")}
                  title="Underline"
                >
                  <MdOutlineFormatUnderlined />
                </button>
              </Paper>
            )}

            {/* Bottom Actions */}
            {state.isNotesClicked && (
              <div className="flex gap-4 py-2.5 text-lg">
                <button
                  type="button"
                  onMouseDown={onToolMouseDown}
                  onClick={() => dispatch({ type: "disFormat" })}
                  title="Formatting"
                >
                  <PiTextAUnderlineBold />
                </button>
                <button
                  type="button"
                  onMouseDown={onToolMouseDown}
                  onClick={() => dispatch({ type: "background" })}
                  title="Background"
                >
                  <TbBackground />
                </button>
                <button
                  type="button"
                  onMouseDown={onToolMouseDown}
                  onClick={() => dispatch({ type: "Label" })}
                  title="Label"
                >
                  <MdOutlineNewLabel />
                </button>
                <button
                  style={{ fontSize: "12px ", borderRadius: "2px" }}
                  type="submit"
                  className="bg-blue-600 font-roboto-tail py-1 text-gray-100  px-3"
                >
                  Add
                </button>
              </div>
            )}
          </Paper>

          {/* Background Color Options */}
          {state.isBackground && (
            <Paper
              style={{
                color: darkMode ? "white" : "black",
                backgroundColor: darkMode ? "black" : "white",
              }}
              className="flex gap-4 py-2.5 text-md w-auto shadow-2xl border p-2 mt-2"
            >
              {[
                "#fff176",
                "#f28b82",
                "#fbbc04",
                "#ccff90",
                "#a7ffeb",
                "#d7aefb",
                "#fdcfe8",
              ].map((color, idx) => (
                <BiSolidSquareRounded
                  key={idx}
                  size={22}
                  role="button"
                  style={{ color }}
                  onClick={() => dispatch({ type: "setBackground", color })}
                />
              ))}
            </Paper>
          )}

          {/* Label Input */}
          {state.isLabel && (
            <div className="flex items-center mt-2">
              <div
                className="flex items-center border w-full"
                style={{
                  boxShadow: "1px 1px 5px gray",
                  borderRadius: "3px",
                  color: "#222",
                  fontSize: "15px",
                  color: darkMode ? "white" : "black",
                  backgroundColor: darkMode ? "black" : "white",
                }}
              >
                <input
                  className="flex-1 p-2 outline-none"
                  type="text"
                  name="label"
                  value={state.inputs.label}
                  onKeyDown={handleTitleKeyDown}
                  onChange={handleChange}
                  placeholder="Enter label"
                />
                <FaPlus
                  style={{
                    color: darkMode ? "white" : "black",
                    backgroundColor: darkMode ? "black" : "white",
                  }}
                  role="button"
                  className="text-md text-gray-500 mr-2"
                />
              </div>
            </div>
          )}
        </form>
      </div>
      {/* <RichNote
        editorRef={editorRef}
        handleInput={handleInput}
        handleChange={handleChange}
        handleTitleKeyDown={handleTitleKeyDown}
        formatBlock={formatBlock}
        inlineCmd={inlineCmd}
        onToolMouseDown={onToolMouseDown}
        onEditorKeyDown={onEditorKeyDown}
        handleSubmit={handleSubmit}

      /> */}
    </main>
  );
};

export default Hero;
