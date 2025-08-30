import React, {
  createContext,
  useReducer,
  useContext,
  useState,
  useEffect,
} from "react";

const NotesContext = createContext();

const initialState = {
  inputs: { id: Date.now(), title: "", note: "", label: "", bgColor: "" },
  notes: [],
  searchQuery: "",
  isNotesClicked: false,
  isFormatClicked: false,
  isBackground: false,
  isLabel: false,
  isEdit: false,
  darkMode: false,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "disNotesBox":
      return { ...state, isNotesClicked: true };

    case "disFormat":
      return {
        ...state,
        isFormatClicked: !state.isFormatClicked,
        isBackground: false,
        isLabel: false,
      };

    case "background":
      return {
        ...state,
        isBackground: !state.isBackground,
        isFormatClicked: false,
        isLabel: false,
      };

    case "setBackground":
      return {
        ...state,
        inputs: { ...state.inputs, bgColor: action.color },
        darkMode: false,
      };
    case "Label":
      return {
        ...state,
        isLabel: !state.isLabel,
        isBackground: false,
        isFormatClicked: false,
      };
    case "SET_SEARCH":
      return {
        ...state,
        searchQuery: action.search,
      };
    case "SetInput":
      return {
        ...state,
        inputs: {
          ...state.inputs,
          id: Date.now(),
          [action.field]: action.value,
        },
      };

    case "addNote":
      return {
        ...state,
        notes: [state.inputs, ...state.notes],
        inputs: {
          title: "",
          note: "",
          label: "",
          bgColor: "",
        },
      };

    case "darkMode":
      return {
        ...state,
        inputs: {
          bgColor: action.dBgColor ? "white" : "black",
        },
      };
    case "Delete":
      return {
        ...state,
        notes: state.notes.filter((note) => note.id !== action.ID),
      };
    default:
      return state;
  }
};

export const NotesProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState, () => {
    const localData = localStorage.getItem("notesApp");
    return localData ? JSON.parse(localData) : initialState;
  });

  useEffect(() => {
    localStorage.setItem("notesApp", JSON.stringify(state));
  }, [state]);

  return (
    <NotesContext.Provider value={{ state, dispatch }}>
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => useContext(NotesContext);
