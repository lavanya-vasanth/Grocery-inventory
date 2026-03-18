import React from "react";

// ✅ SAME IMAGE MAP (COPY FROM PRODUCTS)
const productImages = {
  rice: "https://images.unsplash.com/photo-1586201375761-83865001e31c",
  milk: "https://images.unsplash.com/photo-1550583724-b2692b85b150",
  apple: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
  tomato: "https://images.unsplash.com/photo-1582284540020-8acbe03f4924",
  sugar: "https://images.unsplash.com/photo-1587049352851-8d4e89133924",
  banana: "https://images.unsplash.com/photo-1574226516831-e1dff420e12f",
  potato: "https://images.unsplash.com/photo-1582515073490-dc6c1cfc7b8c",
  eggs: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7",
  bread: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec",
  "cooking oil": "https://images.unsplash.com/photo-1604908177522-0400c2e4f47b",
  curd: "https://images.unsplash.com/photo-1604909052743-94e838986d24",
};

const Stocks = ({ products }) => {
  return (
    <div>

      {/* TITLE */}
      <div style={styles.headingContainer}>
        <h2 style={styles.heading}>STOCK OVERVIEW</h2>
      </div>

      {/* GRID */}
      <div style={styles.grid}>
        {products.map((item, i) => {

          // ✅ GET CORRECT IMAGE
          const image =
            productImages[item.name.toLowerCase().trim()] ||
            "https://via.placeholder.com/300";

          return (
            <div key={i} style={styles.card}>

              {/* IMAGE */}
              <div style={styles.imageBox}>
                <img
                  src={image}
                  alt={item.name}
                  style={styles.image}
                />
              </div>

              {/* INFO */}
              <div style={styles.body}>
                <h3 style={styles.name}>{item.name}</h3>

                <p style={styles.qty}>
                  Quantity: <span>{item.quantity}</span>
                </p>

                {item.quantity < 10 && (
                  <span style={styles.low}>Low Stock</span>
                )}
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};

const styles = {
  heading: {
    fontSize: "40px",
    fontWeight: "700",
    color: "#065f46",
    borderBottom: "3px solid #10b981",
    paddingBottom: "6px",
  },

  headingContainer: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "30px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))",
    gap: "25px",
  },

  card: {
    background: "white",
    borderRadius: "14px",
    border: "2px solid #e5e7eb",
    overflow: "hidden",
    textAlign: "center",
    boxShadow: "0 8px 18px rgba(0,0,0,0.1)",
  },

  imageBox: {
    height: "170px",
    background: "#f3f4f6",
    borderBottom: "1px solid #e5e7eb",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  body: {
    padding: "15px",
  },

  name: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "6px",
  },

  qty: {
    fontSize: "15px",
    marginBottom: "10px",
  },

  low: {
    background: "#f59e0b",
    color: "white",
    padding: "6px 12px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "600",
  },
};

export default Stocks;