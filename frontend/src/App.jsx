import React from "react";
import axios from "axios";

function App() {
  const [categories, setCategories] = React.useState([]);
  const [products, setProducts] = React.useState([]);
  const [categoryName, setCategoryName] = React.useState("");
  const [categoryDescription, setCategoryDescription] = React.useState("");
  const [productName, setProductName] = React.useState("");
  const [productPrice, setProductPrice] = React.useState("");
  const [productStock, setProductStock] = React.useState("");
  const [productCategoryId, setProductCategoryId] = React.useState("");

  React.useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:5000/categories");
        setCategories(response.data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:5000/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchCategories();
    fetchProducts();
  }, []);

  const handleAddCategory = async () => {
    try {
      await axios.post("http://127.0.0.1:5000/categories/add", {
        name: categoryName,
        description: categoryDescription,
      });
      setCategoryName("");
      setCategoryDescription("");
      const response = await axios.get("http://127.0.0.1:5000/categories");
      setCategories(response.data);
    } catch (error) {
      alert("Error adding category:", error);
    }
  };

  const handleAddProduct = async () => {
    try {
      await axios.post("http://127.0.0.1:5000/products/add", {
        name: productName,
        price: parseFloat(productPrice),
        stock: parseInt(productStock),
        category_id: parseInt(productCategoryId),
      });
      setProductName("");
      setProductPrice("");
      setProductStock("");
      setProductCategoryId("");
      const response = await axios.get("http://127.0.0.1:5000/products");
      setProducts(response.data);
    } catch (error) {
      alert("Error adding product:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Inventory Management System</h1>
      <div id="categories" style={{ marginBottom: "40px" }}>
        <h2>Categories</h2>
        <table border="1" style={{ width: "100%", marginBottom: "10px" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>
                <td>{category.id}</td>
                <td>{category.name}</td>
                <td>{category.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3>Add New Category</h3>
        <input
          type="text"
          value={categoryName}
          placeholder="Category Name"
          onChange={(e) => setCategoryName(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <input
          type="text"
          value={categoryDescription}
          placeholder="Description"
          onChange={(e) => setCategoryDescription(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <button onClick={handleAddCategory}>Add Category</button>
      </div>

      <div id="products">
        <h2>Products</h2>
        <table border="1" style={{ width: "100%", marginBottom: "10px" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.price}</td>
                <td>{product.stock}</td>
                <td>{product.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3>Add New Product</h3>
        <input
          type="text"
          value={productName}
          placeholder="Product Name"
          onChange={(e) => setProductName(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <input
          type="number"
          value={productPrice}
          placeholder="Price"
          onChange={(e) => setProductPrice(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <input
          type="number"
          value={productStock}
          placeholder="Stock"
          onChange={(e) => setProductStock(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <input
          type="number"
          value={productCategoryId}
          placeholder="Category ID"
          onChange={(e) => setProductCategoryId(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <button onClick={handleAddProduct}>Add Product</button>
      </div>
    </div>
  );
}

export default App;
