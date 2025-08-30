// import React from "react";

// const RichNote = ({
//   editorRef,
//   handleInput,
//   handleChange,
//   handleTitleKeyDown,
//   formatBlock,
//   inlineCmd,
//   onToolMouseDown,
//   onEditorKeyDown,
//   handleSubmit,
// }) => {
//   let handleSubmit = () => {};
//   return (
//     <div className="w-[80%] md:w-[55%] mt-20">
//       <form onSubmit={handleSubmit}>
//         <Paper
//           elevation={3}
//           style={{ backgroundColor: state.inputs.bgColor }}
//           className={`take ${
//             darkMode ? "dark" : "light"
//           } w-full grid items-start shadow border p-3 `}
//         >
//           {/* Title */}
//           {state.isNotesClicked && (
//             <input
//               name="title"
//               type="text"
//               value={state.isEdit ? state.notes.title : state.inputs.title}
//               onKeyDown={(handleTitleKeyDown, handleTitleKeyDown)}
//               onChange={handleChange}
//               placeholder="Title"
//               className={`${
//                 darkMode ? "dark" : "light"
//               } flex-1 w-full py-2 text-lg font-semibold outline-none`}
//             />
//           )}

//           {/* Rich text editor */}
//           <div
//             ref={editorRef}
//             contentEditable
//             suppressContentEditableWarning
//             className="min-h-[20px] border p-3 rounded outline-none whitespace-pre-wrap break-words"
//             onInput={handleInput}
//             onClick={() => dispatch({ type: "disNotesBox" })}
//             onKeyDown={onEditorKeyDown}
//             data-placeholder="Take a note..."
//           >
//             {state.isEdit ? state.notes.note : ""}
//           </div>

//           {validationError.note && (
//             <span style={{ color: "red" }} className="text-xs">
//               {validationError.note}
//             </span>
//           )}

//           {/* Formatting Toolbar */}
//           {state.isFormatClicked && (
//             <Paper
//               style={{
//                 color: darkMode ? "white" : "black",
//                 backgroundColor: darkMode ? "black" : "white",
//               }}
//               className="flex gap-4 py-2.5 text-md shadow-lg border p-2 mt-2"
//             >
//               <button
//                 type="button"
//                 onMouseDown={onToolMouseDown}
//                 onClick={() => formatBlock("H1")}
//                 title="Heading 1"
//               >
//                 <BsTypeH1 />
//               </button>
//               <button
//                 type="button"
//                 onMouseDown={onToolMouseDown}
//                 onClick={() => formatBlock("H2")}
//                 title="Heading 2"
//               >
//                 <BsTypeH2 />
//               </button>
//               <button
//                 type="button"
//                 onMouseDown={onToolMouseDown}
//                 onClick={() => formatBlock("P")}
//                 title="Normal"
//               >
//                 <PiTextAaBold />
//               </button>
//               <button
//                 type="button"
//                 onMouseDown={onToolMouseDown}
//                 onClick={inlineCmd("bold")}
//                 title="Bold"
//               >
//                 <HiOutlineBold />
//               </button>
//               <button
//                 type="button"
//                 onMouseDown={onToolMouseDown}
//                 onClick={inlineCmd("italic")}
//                 title="Italic"
//               >
//                 <FiItalic />
//               </button>
//               <button
//                 type="button"
//                 onMouseDown={onToolMouseDown}
//                 onClick={inlineCmd("underline")}
//                 title="Underline"
//               >
//                 <MdOutlineFormatUnderlined />
//               </button>
//             </Paper>
//           )}

//           {/* Bottom Actions */}
//           {state.isNotesClicked && (
//             <div className="flex gap-4 py-2.5 text-lg">
//               <button
//                 type="button"
//                 onMouseDown={onToolMouseDown}
//                 onClick={() => dispatch({ type: "disFormat" })}
//                 title="Formatting"
//               >
//                 <PiTextAUnderlineBold />
//               </button>
//               <button
//                 type="button"
//                 onMouseDown={onToolMouseDown}
//                 onClick={() => dispatch({ type: "background" })}
//                 title="Background"
//               >
//                 <TbBackground />
//               </button>
//               <button
//                 type="button"
//                 onMouseDown={onToolMouseDown}
//                 onClick={() => dispatch({ type: "Label" })}
//                 title="Label"
//               >
//                 <MdOutlineNewLabel />
//               </button>
//               <button
//                 style={{ fontSize: "12px ", borderRadius: "2px" }}
//                 type="submit"
//                 className="bg-blue-600 font-roboto-tail py-1 text-gray-100  px-3"
//               >
//                 Add
//               </button>
//             </div>
//           )}
//         </Paper>

//         {/* Background Color Options */}
//         {state.isBackground && (
//           <Paper
//             style={{
//               color: darkMode ? "white" : "black",
//               backgroundColor: darkMode ? "black" : "white",
//             }}
//             className="flex gap-4 py-2.5 text-md w-auto shadow-2xl border p-2 mt-2"
//           >
//             {[
//               "#fff176",
//               "#f28b82",
//               "#fbbc04",
//               "#ccff90",
//               "#a7ffeb",
//               "#d7aefb",
//               "#fdcfe8",
//             ].map((color, idx) => (
//               <BiSolidSquareRounded
//                 key={idx}
//                 size={22}
//                 role="button"
//                 style={{ color }}
//                 onClick={() => dispatch({ type: "setBackground", color })}
//               />
//             ))}
//           </Paper>
//         )}

//         {/* Label Input */}
//         {state.isLabel && (
//           <div className="flex items-center mt-2">
//             <div
//               className="flex items-center border w-full"
//               style={{
//                 boxShadow: "1px 1px 5px gray",
//                 borderRadius: "3px",
//                 color: "#222",
//                 fontSize: "15px",
//                 color: darkMode ? "white" : "black",
//                 backgroundColor: darkMode ? "black" : "white",
//               }}
//             >
//               <input
//                 className="flex-1 p-2 outline-none"
//                 type="text"
//                 name="label"
//                 value={state.inputs.label}
//                 onKeyDown={handleTitleKeyDown}
//                 onChange={handleChange}
//                 placeholder="Enter label"
//               />
//               <FaPlus
//                 style={{
//                   color: darkMode ? "white" : "black",
//                   backgroundColor: darkMode ? "black" : "white",
//                 }}
//                 role="button"
//                 className="text-md text-gray-500 mr-2"
//               />
//             </div>
//           </div>
//         )}
//       </form>
//     </div>
//   );
// };

// export default RichNote;
