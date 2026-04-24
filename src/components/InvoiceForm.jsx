import { useState, useContext } from "react";
import InvoiceContext from "../context/InvoiceContext";

function InvoiceForm({ goBack }) {
  const { addInvoice } = useContext(InvoiceContext);

  const [form, setForm] = useState({
    clientName: "",
    clientEmail: "",
    total: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  const validate = () => {
    let newErrors = {};

    if (!form.clientName.trim()) {
      newErrors.clientName = "Name is required";
    }

    if (!form.clientEmail.includes("@")) {
      newErrors.clientEmail = "Enter a valid email";
    }

    if (!form.total || Number(form.total) <= 0) {
      newErrors.total = "Enter a valid amount";
    }

    return newErrors;
  };

  const handleSubmit = (status) => {
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const newInvoice = {
      id: "INV-" + Math.floor(1000 + Math.random() * 9000),
      clientName: form.clientName.trim(),
      clientEmail: form.clientEmail.trim(),
      total: Number(form.total),
      status,
      createdAt: new Date().toISOString(),
    };

    addInvoice(newInvoice);
    goBack();
  };

  return (
    <div className="container">
      <h2>Create Invoice</h2>

      <div style={{ display: "grid", gap: "12px", marginTop: "15px" }}>
        <input
          name="clientName"
          placeholder="Client Name"
          value={form.clientName}
          onChange={handleChange}
        />
        {touched.clientName && errors.clientName && (
          <small style={{ color: "red" }}>{errors.clientName}</small>
        )}

        <input
          name="clientEmail"
          placeholder="Client Email"
          value={form.clientEmail}
          onChange={handleChange}
        />
        {touched.clientEmail && errors.clientEmail && (
          <small style={{ color: "red" }}>{errors.clientEmail}</small>
        )}

        <input
          name="total"
          type="number"
          placeholder="Amount"
          value={form.total}
          onChange={handleChange}
        />
        {touched.total && errors.total && (
          <small style={{ color: "red" }}>{errors.total}</small>
        )}
      </div>

      <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
        <button onClick={() => handleSubmit("draft")}>
          Save Draft
        </button>

        <button onClick={() => handleSubmit("pending")}>
          Save & Send
        </button>

        <button onClick={goBack} style={{ background: "#6b7280" }}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default InvoiceForm;