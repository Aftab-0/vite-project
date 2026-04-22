import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "flex-end",  // ✅ pushes to RIGHT
      padding: "15px 30px",
      background: "#1e293b"
    }}>
      <div style={{
        display: "flex",
        gap: "25px"
      }}>
        <a href="/" style={{ color: "white", textDecoration: "none" }}>Home</a>
        <a href="/about" style={{ color: "white", textDecoration: "none" }}>About</a>
        <a href="/products" style={{ color: "white", textDecoration: "none" }}>Products</a>
        <a href="/contact" style={{ color: "white", textDecoration: "none" }}>Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;