import { useContext, useState } from "react";
import InvoiceContext from "../context/InvoiceContext";
import InvoiceCard from "../components/InvoiceCard";

function Home({ onSelectInvoice, onNew }) {
  const { invoices } = useContext(InvoiceContext);

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const totalInvoices = invoices.length;

  const paidInvoices = invoices.filter((inv) => inv.status === "paid").length;

  const pendingInvoices = invoices.filter(
    (inv) => inv.status === "pending"
  ).length;

  const totalRevenue = invoices
    .filter((inv) => inv.status === "paid")
    .reduce((sum, inv) => sum + Number(inv.total), 0);

  const filtered = invoices
    .filter((inv) => {
      if (filter === "all") return true;
      return inv.status === filter;
    })
    .filter((inv) =>
      inv.clientName.toLowerCase().includes(search.toLowerCase()) ||
      inv.clientEmail.toLowerCase().includes(search.toLowerCase())
    );

  const sortedInvoices = [...filtered].sort((a, b) => {
    if (sortBy === "newest") return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    if (sortBy === "oldest") return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
    if (sortBy === "highest") return b.total - a.total;
    if (sortBy === "lowest") return a.total - b.total;
    return 0;
  });

  return (
    <div className="container">

      {/* HEADER */}
      <div style={{ marginBottom: "20px" }}>
        <h2>Invoices</h2>
        <p style={{ color: "#6b7280", fontSize: "14px" }}>
          There are {totalInvoices} total invoices
        </p>
      </div>

      {/* 🔥 FINTECH DASHBOARD */}
      <div className="dashboard-grid">

        <div className="dash-card total">
          <div className="card-top"></div>
          <p>Total Invoices</p>
          <h3>{totalInvoices}</h3>
        </div>

        <div className="dash-card paid">
          <div className="card-top"></div>
          <p>Paid</p>
          <h3>{paidInvoices}</h3>
        </div>

        <div className="dash-card pending">
          <div className="card-top"></div>
          <p>Pending</p>
          <h3>{pendingInvoices}</h3>
        </div>

        <div className="dash-card revenue">
          <div className="card-top"></div>
          <p>Revenue</p>
          <h3>₦{totalRevenue.toLocaleString()}</h3>
        </div>

      </div>

      {/* ACTION */}
      <div style={{ marginTop: "15px" }}>
        <button onClick={onNew}>+ New Invoice</button>
      </div>

      {/* SEARCH + SORT */}
      <div style={{ marginTop: "15px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <input
          placeholder="Search invoices..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="highest">Highest</option>
          <option value="lowest">Lowest</option>
        </select>
      </div>

      {/* FILTERS */}
      <div className="filter-bar">
        {["all", "draft", "pending", "paid"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`filter-btn ${filter === type ? "active" : ""}`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* LIST */}
      <div style={{ marginTop: "20px" }}>
        {sortedInvoices.length === 0 ? (
          <div style={{ textAlign: "center", padding: "50px", color: "#6b7280" }}>
            <h3>No invoices found</h3>
            <p>Create your first invoice to get started</p>
          </div>
        ) : (
          sortedInvoices.map((inv) => (
            <InvoiceCard
              key={inv.id}
              invoice={inv}
              onClick={() => onSelectInvoice(inv)}
            />
          ))
        )}
      </div>

    </div>
  );
}

export default Home;