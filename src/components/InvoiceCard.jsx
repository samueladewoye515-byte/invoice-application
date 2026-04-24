import { useContext } from "react";
import InvoiceContext from "../context/InvoiceContext";

function InvoiceCard({ invoice, onClick }) {
  const { deleteInvoice, markAsPaid } = useContext(InvoiceContext);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
    }).format(value);
  };

  return (
    <div className="card">
      <div onClick={onClick} style={{ cursor: "pointer" }}>
        <h3>{invoice.clientName}</h3>
        <p>{invoice.clientEmail}</p>
        <p>{formatCurrency(invoice.total)}</p>
      </div>

      <div style={{ textAlign: "right" }}>
        <span className={`status ${invoice.status}`}>
          {invoice.status}
        </span>

        <p style={{ fontSize: "12px", marginTop: "6px" }}>
          {invoice.id}
        </p>

        <div style={{ marginTop: "10px", display: "flex", gap: "6px" }}>
          {invoice.status !== "paid" && (
            <button onClick={() => markAsPaid(invoice.id)}>
              Pay
            </button>
          )}

          <button
            onClick={() => deleteInvoice(invoice.id)}
            style={{ background: "#ef4444" }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default InvoiceCard;