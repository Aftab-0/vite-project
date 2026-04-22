import { useState, useEffect } from "react";

function Products() {
  // 🔥 Load from localStorage initially
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");

  // 🔥 Save to localStorage whenever products change
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const addProduct = () => {
    if (input.trim() === "") return;
    setProducts([...products, input]);
    setInput("");
  };

  const deleteProduct = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  return (
    <div style={{
      minHeight: "80vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      color: "white"
    }}>

      {/* MAIN CARD */}
      <div style={{
        background: "#0f172a",
        padding: "40px",
        borderRadius: "16px",
        width: "500px",
        boxShadow: "0 8px 30px rgba(0,0,0,0.5)"
      }}>

        {/* TITLE */}
        <h1 style={{
          textAlign: "center",
          marginBottom: "25px"
        }}>
          Manage Products
        </h1>

        {/* INPUT */}
        <div style={{
          display: "flex",
          gap: "10px",
          marginBottom: "25px"
        }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter product name..."
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "8px",
              border: "none"
            }}
          />

          <button
            onClick={addProduct}
            style={{
              background: "#3b82f6",
              border: "none",
              padding: "10px 16px",
              borderRadius: "8px",
              color: "white",
              cursor: "pointer"
            }}
          >
            Add
          </button>
        </div>

        {/* LIST */}
        <div>
          {products.length === 0 ? (
            <p style={{ opacity: 0.6, textAlign: "center" }}>
              No products added yet
            </p>
          ) : (
            products.map((item, index) => (
              <div key={index} style={{
                background: "#1e293b",
                padding: "12px",
                borderRadius: "8px",
                marginBottom: "10px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}>
                <span>{item}</span>

                <button
                  onClick={() => deleteProduct(index)}
                  style={{
                    background: "#ef4444",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "6px",
                    color: "white",
                    cursor: "pointer"
                  }}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default Products;