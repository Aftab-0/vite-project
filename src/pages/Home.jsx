function Home() {
  const products = [
    {
      title: "Laptop",
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    },
    {
      title: "Coding Setup",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
    },
    {
      title: "Electronics",
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475"
    }
  ];

  return (
    <div style={{ padding: "20px" }}>

      {/* HERO */}
      <div style={{
        backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1519389950473-47ba0277781c')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "300px",
        borderRadius: "10px",
        display: "flex",
        alignItems: "center",
        padding: "40px",
        color: "white"
      }}>
        <div>
  <h1 style={{ fontSize: "38px", marginBottom: "10px" }}>
    Welcome to My Website
  </h1>
  <p style={{ fontSize: "18px", opacity: 0.9 }}>
    Project Demo
  </p>
</div>
        <div>
          <h1 style={{ fontSize: "36px" }}>
            
          </h1>
          <p style={{ fontSize: "18px" }}>
           
          </p>
        </div>
      </div>

      {/* TITLE */}
      <h2 style={{
        textAlign: "center",
        marginTop: "30px"
      }}>
        
      </h2>

      {/* CARDS */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        marginTop: "20px"
      }}>
        {products.map((item, index) => (
          <div key={index} style={{
            width: "220px",
            background: "#1e293b",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 6px 15px rgba(0,0,0,0.4)"
          }}>
            <img src={item.img} style={{ width: "100%" }} />
            <div style={{ padding: "12px" }}>
              <h3>{item.title}</h3>
              <p style={{ fontSize: "14px", opacity: 0.8 }}>
               
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Home;