function About() {
  return (
    <div style={{ color: "white" }}>

      {/* HERO IMAGE */}
      <div style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1518770660439-4636190af475')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "250px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "32px",
        fontWeight: "bold"
      }}>
        About This Project
      </div>

      {/* CONTENT CARD */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        padding: "40px"
      }}>
        <div style={{
          background: "#1e293b",
          padding: "30px",
          borderRadius: "12px",
          maxWidth: "600px",
          textAlign: "center",
          boxShadow: "0 4px 20px rgba(0,0,0,0.4)"
        }}>
          <h2>Project Overview</h2>
          <p style={{ marginTop: "10px", opacity: 0.8 }}>
            This is a simple React-based website built using Vite.
          </p>
          <p style={{ marginTop: "10px", opacity: 0.8 }}>
            It includes multiple pages, navigation using React Router,
            and a basic product display section.
          </p>
        </div>
      </div>

    </div>
  );
}

export default About;