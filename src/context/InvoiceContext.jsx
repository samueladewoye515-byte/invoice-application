import { createContext, useState, useEffect } from "react";

const InvoiceContext = createContext();

export const InvoiceProvider = ({ children }) => {
  const [invoices, setInvoices] = useState(() => {
    const saved = localStorage.getItem("invoices");
    return saved ? JSON.parse(saved) : [];
  });

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem("invoices", JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.body.className = theme;
  }, [theme]);

  // ✅ ADD INVOICE (THIS WAS MISSING)
  const addInvoice = (invoice) => {
    setInvoices((prev) => [...prev, invoice]);
  };

  // ✅ DELETE INVOICE
  const deleteInvoice = (id) => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
  };

  // ✅ MARK AS PAID
  const markAsPaid = (id) => {
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === id ? { ...inv, status: "paid" } : inv
      )
    );
  };

  return (
    <InvoiceContext.Provider
      value={{
        invoices,
        addInvoice,
        deleteInvoice,
        markAsPaid,
        theme,
        toggleTheme: () =>
          setTheme((prev) => (prev === "light" ? "dark" : "light")),
      }}
    >
      {children}
    </InvoiceContext.Provider>
  );
};

export default InvoiceContext;