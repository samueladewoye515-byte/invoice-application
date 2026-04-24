import { useContext, useState } from "react";
import InvoiceContext from "../context/InvoiceContext";
import InvoiceEditForm from "../components/InvoiceEditForm";

function InvoiceDetail({ invoice, goBack }) {
  const { deleteInvoice, markAsPaid } = useContext(InvoiceContext);
  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = () => {
    deleteInvoice(invoice.id);
    goBack();
  };

  const handlePaid = () => {
    markAsPaid(invoice.id);
    goBack();
  };

  if (isEditing) {
    return (
      <InvoiceEditForm
        invoice={invoice}
        goBack={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div>
      <button onClick={goBack}>⬅ Back</button>

      <h2>Invoice Detail</h2>

      <p>ID: {invoice.id}</p>
      <p>Client: {invoice.clientName}</p>
      <p>Email: {invoice.clientEmail}</p>
      <p>Total: ${invoice.total}</p>
      <p>Status: {invoice.status}</p>

      <button onClick={() => setIsEditing(true)}>Edit</button>
      <button onClick={handlePaid}>Mark as Paid</button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default InvoiceDetail;