import { useState, useReducer, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import "./style.css";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import "bootstrap/dist/css/bootstrap.min.css";
import { NotesProvider } from "./components/NotesContext.jsx";
import Notes from "./components/Notes.jsx";
function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false; // default false
  });
  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? "#000000ff" : "#fff";
    document.body.style.color = darkMode ? "#fff" : "#000";
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  const [view, setView] = useState(false);

  return (
    <div>
      <NotesProvider>
        <NavBar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          view={view}
          setView={setView}
        />

        <Hero darkMode={darkMode} />
        <Notes view={view} setView={setView} darkMode={darkMode} />
      </NotesProvider>
    </div>
  );
}

export default App;
