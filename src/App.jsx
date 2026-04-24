import { useState, useContext, useEffect } from "react";
import InvoiceContext from "./context/InvoiceContext";
import Home from "./Pages/Home";
import InvoiceDetail from "./Pages/InvoiceDetail";
import InvoiceForm from "./components/InvoiceForm";
import Sidebar from "./components/SideBar";

export default function App() {
  const { theme } = useContext(InvoiceContext);

  const [view, setView] = useState("home");
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  // Apply theme to body (IMPORTANT FIX)
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <aside className="sidebar-container">
        <Sidebar setView={setView} />
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-container">

        {/* TOP BAR */}
        <header className="topbar">
          <h2>Invoice Dashboard</h2>
        </header>

        {/* PAGES */}
        <section className="content">
          {view === "home" && (
            <Home
              onSelectInvoice={(inv) => {
                setSelectedInvoice(inv);
                setView("detail");
              }}
              onNew={() => setView("form")}
            />
          )}

          {view === "detail" && selectedInvoice && (
            <InvoiceDetail
              invoice={selectedInvoice}
              goBack={() => setView("home")}
            />
          )}

          {view === "form" && (
            <InvoiceForm goBack={() => setView("home")} />
          )}
        </section>

      </main>

      {/* STYLES */}
      <style>{`
        .admin-layout {
          display: flex;
          min-height: 100vh;
          background: #f8fafc;
        }

        .sidebar-container {
          width: 240px;
          background: #0f172a;
          color: white;
          position: fixed;
          left: 0;
          top: 0;
          bottom: 0;
          padding: 20px;
        }

        .main-container {
          margin-left: 240px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .topbar {
          height: 60px;
          display: flex;
          align-items: center;
          padding: 0 20px;
          background: white;
          border-bottom: 1px solid #e2e8f0;
          font-weight: 600;
        }

        .content {
          padding: 20px;
        }

        /* DARK MODE */
        body.dark .admin-layout {
          background: #0b1220;
        }

        body.dark .topbar {
          background: #111827;
          color: white;
          border-color: #1f2937;
        }

        @media (max-width: 768px) {
          .sidebar-container {
            position: relative;
            width: 100%;
            height: auto;
          }

          .main-container {
            margin-left: 0;
          }

          .admin-layout {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}
