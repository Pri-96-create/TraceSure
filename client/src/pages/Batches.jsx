
import { useEffect, useState } from "react";
import axios from "axios";
import { Boxes, Plus, Search, Package } from "lucide-react";

function Batches() {
  const [batches, setBatches] = useState([]);
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    batchNumber: "",
    product: "",
    quantity: "",
    manufacturingDate: "",
    expiryDate: "",
    status: "Manufactured"
  });

  const fetchData = async () => {
    try {
      const [batchResponse, productResponse] = await Promise.all([
        axios.get("http://localhost:5000/api/batches"),
        axios.get("http://localhost:5000/api/products")
      ]);

      setBatches(batchResponse.data);
      setProducts(productResponse.data);
    } catch (error) {
      setMessage("Unable to load batch details.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/batches", {
        ...form,
        quantity: Number(form.quantity)
      });

      setMessage("Batch created successfully!");

      setForm({
        batchNumber: "",
        product: "",
        quantity: "",
        manufacturingDate: "",
        expiryDate: "",
        status: "Manufactured"
      });

      fetchData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to create batch.");
    }
  };

  const filteredBatches = batches.filter((batch) =>
    `${batch.batchNumber} ${batch.product?.productName || ""} ${batch.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="dashboard">

      <div className="dashboard-header">
        <div>
          <span className="dashboard-tag">INVENTORY CONTROL</span>
          <h1>Batch Management</h1>
          <p>Create, monitor and track product batches.</p>
        </div>

        <div className="system-status">
          <Boxes size={17} />
          {batches.length} Batches
        </div>
      </div>

      <section className="recent-section">
        <div className="product-section-title">
          <div>
            <h2><Plus size={20} /> Create New Batch</h2>
            <p>Register a new manufacturing batch.</p>
          </div>
        </div>

        <form className="product-form" onSubmit={handleSubmit}>
          <input
            name="batchNumber"
            placeholder="Batch Number"
            value={form.batchNumber}
            onChange={handleChange}
            required
          />

          <select
            name="product"
            value={form.product}
            onChange={handleChange}
            required
          >
            <option value="">Select Product</option>
            {products.map((product) => (
              <option key={product._id} value={product._id}>
                {product.productName}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            min="1"
            value={form.quantity}
            onChange={handleChange}
            required
          />

          <label>
            Manufacturing Date
            <input
              type="date"
              name="manufacturingDate"
              value={form.manufacturingDate}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Expiry Date
            <input
              type="date"
              name="expiryDate"
              value={form.expiryDate}
              onChange={handleChange}
              required
            />
          </label>

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="Manufactured">Manufactured</option>
            <option value="In Transit">In Transit</option>
            <option value="Delivered">Delivered</option>
            <option value="Recalled">Recalled</option>
          </select>

          <button type="submit">
            <Plus size={17} /> Create Batch
          </button>
        </form>

        {message && <p className="product-message">{message}</p>}
      </section>

      <section className="recent-section">
        <div className="product-list-header">
          <div>
            <h2><Boxes size={20} /> Batch Inventory</h2>
            <p>Monitor all registered product batches.</p>
          </div>

          <div className="product-search">
            <Search size={17} />
            <input
              placeholder="Search batches..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="product-count">
          Showing {filteredBatches.length} of {batches.length} batches
        </div>

        <table className="product-table">
          <thead>
            <tr>
              <th>Batch Number</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Manufacturing Date</th>
              <th>Expiry Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredBatches.map((batch) => (
              <tr key={batch._id}>
                <td>
                  <span className="product-code">{batch.batchNumber}</span>
                </td>
                <td>
                  <div className="product-name-cell">
                    <div className="product-small-icon">
                      <Package size={17} />
                    </div>
                    {batch.product?.productName || "Unknown"}
                  </div>
                </td>
                <td>{batch.quantity}</td>
                <td>{new Date(batch.manufacturingDate).toLocaleDateString()}</td>
                <td>{new Date(batch.expiryDate).toLocaleDateString()}</td>
                <td>
                  <span className={`batch-status ${batch.status.toLowerCase().replace(" ", "-")}`}>
                    {batch.status}
                  </span>
                </td>
              </tr>
            ))}

            {filteredBatches.length === 0 && (
              <tr>
                <td colSpan="6">No batches found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default Batches;
