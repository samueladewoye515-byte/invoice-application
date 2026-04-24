import { useContext } from "react";
import InvoiceContext from "../context/InvoiceContext";

function Sidebar({ setView }) {
  const { theme, toggleTheme } = useContext(InvoiceContext);

  return (
    <div className={`sidebar ${theme}`}>

      <h3>InvoiceApp</h3>

      <button onClick={() => setView("home")}>
        📊 Dashboard
      </button>

      <button onClick={() => setView("form")}>
        ➕ New Invoice
      </button>

      <button onClick={toggleTheme} className="theme-btn">
        {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

    </div>
  );
}

export default Sidebar;