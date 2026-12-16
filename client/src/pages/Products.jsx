
import { useEffect, useState } from "react";
import axios from "axios";
import { Package, Plus, Boxes, Search } from "lucide-react";

function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    productName: "",
    productCode: "",
    category: "",
    manufacturer: "",
    description: ""
  });

  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/products");
      setProducts(response.data);
    } catch (error) {
      setMessage("Unable to load products.");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/products", form);
      setMessage("Product added successfully!");

      setForm({
        productName: "",
        productCode: "",
        category: "",
        manufacturer: "",
        description: ""
      });

      fetchProducts();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to add product.");
    }
  };

  const filteredProducts = products.filter((product) =>
    `${product.productName} ${product.productCode} ${product.category} ${product.manufacturer}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="dashboard">

      <div className="dashboard-header">
        <div>
          <span className="dashboard-tag">INVENTORY MANAGEMENT</span>
          <h1>Products</h1>
          <p>Manage and monitor all registered products.</p>
        </div>

        <div className="system-status">
          <Package size={17} />
          {products.length} Products
        </div>
      </div>

      <section className="recent-section">
        <div className="product-section-title">
          <div>
            <h2><Plus size={20} /> Add New Product</h2>
            <p>Enter the product details to register a new product.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="product-form">
          <input
            name="productName"
            placeholder="Product Name"
            value={form.productName}
            onChange={handleChange}
            required
          />

          <input
            name="productCode"
            placeholder="Product Code"
            value={form.productCode}
            onChange={handleChange}
            required
          />

          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            required
          />

          <input
            name="manufacturer"
            placeholder="Manufacturer"
            value={form.manufacturer}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={form.description}
            onChange={handleChange}
          />

          <button type="submit">
            <Plus size={17} /> Add Product
          </button>
        </form>

        {message && <p className="product-message">{message}</p>}
      </section>

      <section className="recent-section">
        <div className="product-list-header">
          <div>
            <h2><Boxes size={20} /> Product Inventory</h2>
            <p>All registered products in your system.</p>
          </div>

          <div className="product-search">
            <Search size={17} />
            <input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="product-count">
          Showing {filteredProducts.length} of {products.length} products
        </div>

        <table className="product-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Product Code</th>
              <th>Category</th>
              <th>Manufacturer</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product._id}>
                <td>
                  <div className="product-name-cell">
                    <div className="product-small-icon">
                      <Package size={17} />
                    </div>
                    {product.productName}
                  </div>
                </td>
                <td><span className="product-code">{product.productCode}</span></td>
                <td>{product.category}</td>
                <td>{product.manufacturer}</td>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan="4">No products found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default Products;
