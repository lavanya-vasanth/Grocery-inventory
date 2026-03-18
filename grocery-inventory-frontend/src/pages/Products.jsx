import React, { useState, useEffect } from "react";
import API from "../api";

// PRODUCT IMAGE MAP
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

const Products = ({ products, setProducts, selectedCategory }) => {

  const [search, setSearch] = useState("");

  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    expiry: "",
  });

  const [editIndex, setEditIndex] = useState(null);

  // FETCH PRODUCTS FROM MONGODB
  useEffect(() => {

    const fetchProducts = async () => {

      try {
        const res = await API.get("/products");
        setProducts(res.data);
      } catch (error) {
        console.log(error);
      }

    };

    fetchProducts();

  }, []);

  // FILTER PRODUCTS
  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  const visibleProducts = filteredProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // ADD PRODUCT
  const handleAdd = async () => {

    if (!newProduct.name) return;

    try {

      const res = await API.post("/products", newProduct);

      setProducts([...products, res.data]);

      setNewProduct({
        name: "",
        category: "",
        price: "",
        quantity: "",
        expiry: "",
      });

    } catch (error) {
      console.log(error);
    }

  };

  // DELETE PRODUCT
  const handleDelete = async (id) => {

    try {

      await API.delete(`/products/${id}`);

      setProducts(products.filter((p) => p._id !== id));

    } catch (error) {
      console.log(error);
    }

  };

  // EDIT PRODUCT (FRONTEND ONLY)
  const handleEdit = (i) => {
    setNewProduct(products[i]);
    setEditIndex(i);
  };

  return (
    <div>

      {/* TITLE */}
      <h2 style={styles.heading}>AVAILABLE PRODUCTS</h2>

      {/* SUMMARY */}
      <div style={styles.summary}>
        <div style={styles.summaryCard}>
          <h3>Total Products</h3>
          <p>{products.length}</p>
        </div>

        <div style={styles.summaryCard}>
          <h3>Low Stock</h3>
          <p>{products.filter((p) => p.quantity < 10).length}</p>
        </div>

        <div style={styles.summaryCard}>
          <h3>Categories</h3>
          <p>{new Set(products.map((p) => p.category)).size}</p>
        </div>
      </div>

      {/* SEARCH */}
      <input
        style={styles.search}
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ADD PRODUCT FORM */}
      <div style={styles.form}>
        {["name", "category", "price", "quantity"].map((f) => (
          <input
            key={f}
            style={styles.input}
            placeholder={f}
            value={newProduct[f]}
            onChange={(e) =>
              setNewProduct({ ...newProduct, [f]: e.target.value })
            }
          />
        ))}

        <input
          type="date"
          style={styles.input}
          value={newProduct.expiry}
          onChange={(e) =>
            setNewProduct({ ...newProduct, expiry: e.target.value })
          }
        />

        <button style={styles.addBtn} onClick={handleAdd}>
          Add Product
        </button>
      </div>

      {/* PRODUCTS GRID */}
      <div style={styles.grid}>

        {visibleProducts.map((item, i) => {

          const diff =
            (new Date(item.expiry) - new Date()) /
            (1000 * 60 * 60 * 24);

          const image =
            productImages[item.name?.toLowerCase().trim()] ||
            "https://via.placeholder.com/300";

          return (

            <div key={item._id} style={styles.card}>

              <div style={styles.imageBox}>
                <img src={image} alt={item.name} style={styles.image} />
              </div>

              <div style={styles.body}>

                <h3 style={styles.name}>{item.name}</h3>

                <p style={styles.category}>{item.category}</p>

                <p style={styles.price}>₹{item.price}</p>

                <p>Qty: {item.quantity}</p>

                <p style={styles.expiry}>
                  Expiry: {item.expiry || "N/A"}
                </p>

                <div style={styles.badges}>

                  {item.quantity < 10 &&
                    <span style={styles.low}>Low Stock</span>}

                  {diff < 0 &&
                    <span style={styles.expired}>Expired</span>}

                  {diff >= 0 && diff < 5 &&
                    <span style={styles.near}>Near Expiry</span>}

                </div>

                <div style={styles.actions}>

                  <button
                    style={styles.edit}
                    onClick={() => handleEdit(i)}
                  >
                    Edit
                  </button>

                  <button
                    style={styles.delete}
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>

                </div>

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
    fontSize: "36px",
    textAlign: "center",
    marginBottom: "30px",
    fontWeight: "700",
  },

  summary: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    marginBottom: "30px",
    flexWrap: "wrap",
  },

  summaryCard: {
    padding: "25px",
    borderRadius: "14px",
    minWidth: "170px",
    textAlign: "center",
    color: "white",
    fontWeight: "bold",
    background: "linear-gradient(135deg,#10b981,#059669)",
  },

  search: {
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "2px solid #e5e7eb",
  },

  form: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
    gap: "12px",
    padding: "20px",
    background: "white",
    borderRadius: "12px",
    marginBottom: "25px",
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "2px solid #e5e7eb",
  },

  addBtn: {
    background: "#10b981",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))",
    gap: "22px",
  },

  card: {
    background: "white",
    borderRadius: "14px",
    overflow: "hidden",
  },

  imageBox: {
    height: "170px",
    background: "#f3f4f6",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  body: {
    padding: "16px",
  },

  name: {
    fontSize: "18px",
    fontWeight: "600",
  },

  category: {
    fontSize: "13px",
    color: "gray",
  },

  price: {
    color: "#10b981",
    fontWeight: "bold",
  },

  expiry: {
    fontSize: "13px",
  },

  badges: {
    marginTop: "8px",
    display: "flex",
    gap: "6px",
  },

  low: {
    background: "#f59e0b",
    color: "white",
    padding: "4px 8px",
    borderRadius: "6px",
  },

  expired: {
    background: "#ef4444",
    color: "white",
    padding: "4px 8px",
    borderRadius: "6px",
  },

  near: {
    background: "#3b82f6",
    color: "white",
    padding: "4px 8px",
    borderRadius: "6px",
  },

  actions: {
    marginTop: "10px",
    display: "flex",
    justifyContent: "space-between",
  },

  edit: {
    background: "#3b82f6",
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
  },

  delete: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
  },
};

export default Products;