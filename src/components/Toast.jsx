import { useEffect } from "react";

function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        background: "#111827",
        color: "white",
        padding: "12px 16px",
        borderRadius: "10px",
        boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
        fontSize: "14px",
        zIndex: 9999,
      }}
    >
      {message}
    </div>
  );
}

export default Toast;