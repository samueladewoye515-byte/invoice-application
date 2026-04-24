import { useState, useContext } from "react";
import InvoiceContext from "../context/InvoiceContext";

function InvoiceEditForm({ invoice, goBack }) {
  const { updateInvoice } = useContext(InvoiceContext);

  const [form, setForm] = useState({
    clientName: invoice.clientName,
    clientEmail: invoice.clientEmail,
    total: invoice.total,
    status: invoice.status,
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    if (!form.clientName || !form.clientEmail || !form.total) {
      alert("Fill all fields");
      return;
    }

    const updated = {
      ...invoice,
      clientName: form.clientName,
      clientEmail: form.clientEmail,
      total: Number(form.total),
      status: form.status,
    };

    updateInvoice(updated);
    goBack();
  };

  return (
    <div>
      <h2>Edit Invoice</h2>

      <input
        name="clientName"
        value={form.clientName}
        onChange={handleChange}
        placeholder="Client Name"
      />

      <input
        name="clientEmail"
        value={form.clientEmail}
        onChange={handleChange}
        placeholder="Client Email"
      />

      <input
        name="total"
        type="number"
        value={form.total}
        onChange={handleChange}
        placeholder="Amount"
      />

      <select name="status" value={form.status} onChange={handleChange}>
        <option value="draft">Draft</option>
        <option value="pending">Pending</option>
        <option value="paid">Paid</option>
      </select>

      <br /><br />

      <button onClick={handleSave}>Save Changes</button>
      <button onClick={goBack}>Cancel</button>
    </div>
  );
}

export default InvoiceEditForm;