import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { InvoiceProvider } from "./context/InvoiceContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <InvoiceProvider>
    <App />
  </InvoiceProvider>
);