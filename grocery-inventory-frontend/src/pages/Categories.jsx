import React, { useState } from "react";

const Categories = ({
  products,
  setPage,
  setSelectedCategory,
  setProducts,
}) => {

  const [newCategory, setNewCategory] = useState("");

  // UNIQUE CATEGORIES
  const categories = [...new Set(products.map(p => p.category))];

  // ADD CATEGORY
  const handleAddCategory = () => {

    if (!newCategory) return;

    setProducts([
      ...products,
      {
        name: "New Product",
        category: newCategory,
        price: 0,
        quantity: 0,
        expiry: "2026-01-01",
      },
    ]);

    setNewCategory("");
  };

  return (
    <div style={styles.container}>

      {/* HEADING */}
      <div style={styles.headingWrapper}>
        <h2 style={styles.heading}>CATEGORIES</h2>
      </div>

      {/* ADD CATEGORY */}
      <div style={styles.addBox}>

        <input
          style={styles.input}
          placeholder="Enter New Category"
          value={newCategory}
          onChange={(e)=>setNewCategory(e.target.value)}
        />

        <button
          style={styles.addBtn}
          onClick={handleAddCategory}
        >
          Add Category
        </button>

      </div>

      {/* GRID */}
      <div style={styles.grid}>

        {categories.map((cat,i)=>{

          const count = products.filter(
            p => p.category === cat
          ).length;

          const image =
            categoryImages[cat.toLowerCase().trim()] ||
            "https://via.placeholder.com/300";

          return (

            <div
              key={i}
              style={{
                ...styles.card,
                background:getColor(cat)
              }}
              onClick={()=>{
                setSelectedCategory(cat);
                setPage("products");
              }}
            >

              <img
                src={image}
                alt={cat}
                style={styles.image}
              />

              <h3 style={styles.name}>{cat}</h3>

              <p style={styles.count}>
                {count} Products
              </p>

            </div>

          );

        })}

      </div>

    </div>
  );
};


/* ✅ CATEGORY IMAGE MAP */

const categoryImages = {
  fruits: "https://images.unsplash.com/photo-1610832958506-aa56368176cf",
  vegetables: "https://images.unsplash.com/photo-1542838132-92c53300491e",
  dairy: "https://images.unsplash.com/photo-1580910051074-3eb694886505",
  grains: "https://images.unsplash.com/photo-1604908812079-2c1c6a5c2c2b",
  grocery: "https://images.unsplash.com/photo-1606787366850-de6330128bfc",
  bakery: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec",
};


/* CATEGORY COLORS */

const getColor = (cat)=>{

  const c = cat.toLowerCase();

  if(c.includes("fruit")) return "#f87171";
  if(c.includes("vegetable")) return "#34d399";
  if(c.includes("dairy")) return "#60a5fa";
  if(c.includes("grain")) return "#fbbf24";
  if(c.includes("bakery")) return "#f59e0b";

  return "#9ca3af";
};


/* STYLES */

const styles = {

container:{
  padding:"20px",
  fontFamily:"Montserrat, sans-serif",
},

heading:{
  fontSize:"36px",
  fontWeight:"800",
  textAlign:"center",
  marginBottom:"30px",
  letterSpacing:"2px",
  color:"#065f46",
  borderBottom:"3px solid #10b981",
  display:"inline-block",
  paddingBottom:"8px",
},

headingWrapper: {
  display: "flex",
  justifyContent: "center",
  marginBottom: "30px",
},

addBox:{
  display:"flex",
  justifyContent:"center",
  gap:"10px",
  marginBottom:"30px",
},

input:{
  padding:"10px",
  borderRadius:"6px",
  border:"1px solid #d1d5db",
  width:"220px",
},

addBtn:{
  background:"#10b981",
  color:"white",
  border:"none",
  padding:"10px 16px",
  borderRadius:"6px",
  cursor:"pointer",
},

grid:{
  display:"grid",
  gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",
  gap:"25px",
},

card:{
  borderRadius:"14px",
  padding:"20px",
  textAlign:"center",
  color:"white",
  cursor:"pointer",
  boxShadow:"0 10px 20px rgba(0,0,0,0.15)",
},

image:{
  width:"100%",
  height:"140px",
  objectFit:"cover",
  borderRadius:"10px",
  marginBottom:"12px",
},

name:{
  fontSize:"20px",
  fontWeight:"700",
  marginBottom:"5px",
},

count:{
  fontSize:"15px",
  opacity:"0.9",
}

};

export default Categories;