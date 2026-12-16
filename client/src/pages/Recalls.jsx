
import { useEffect, useState } from "react";
import axios from "axios";
import {
  AlertTriangle,
  Plus,
  Search,
  ShieldAlert,
  Package
} from "lucide-react";

function Recalls() {
  const [recalls, setRecalls] = useState([]);
  const [batches, setBatches] = useState([]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    recallNumber: "",
    batch: "",
    reason: "",
    severity: "Medium",
    status: "Initiated"
  });

  const fetchData = async () => {
    try {
      const [recallRes, batchRes] = await Promise.all([
        axios.get("http://localhost:5000/api/recalls"),
        axios.get("http://localhost:5000/api/batches")
      ]);

      setRecalls(recallRes.data);
      setBatches(batchRes.data);
    } catch (error) {
      setMessage("Unable to load recall details.");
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
      await axios.post("http://localhost:5000/api/recalls", form);

      setMessage("Product recall initiated successfully!");

      setForm({
        recallNumber: "",
        batch: "",
        reason: "",
        severity: "Medium",
        status: "Initiated"
      });

      fetchData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to initiate recall."
      );
    }
  };

  const filteredRecalls = recalls.filter((recall) =>
    `${recall.recallNumber} ${recall.batch?.batchNumber || ""} ${recall.batch?.product?.productName || ""} ${recall.reason} ${recall.severity} ${recall.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="dashboard">

      <div className="dashboard-header">
        <div>
          <span className="dashboard-tag">PRODUCT SAFETY CONTROL</span>
          <h1>Recall Management</h1>
          <p>Identify, monitor and manage unsafe product batches.</p>
        </div>

        <div className="system-status">
          <ShieldAlert size={17} />
          {recalls.length} Recall Records
        </div>
      </div>

      <section className="recent-section">
        <div className="product-section-title">
          <div>
            <h2><Plus size={20} /> Initiate New Recall</h2>
            <p>Register a product recall and record its severity.</p>
          </div>
        </div>

        <form className="product-form" onSubmit={handleSubmit}>
          <input
            name="recallNumber"
            placeholder="Recall Number"
            value={form.recallNumber}
            onChange={handleChange}
            required
          />

          <select
            name="batch"
            value={form.batch}
            onChange={handleChange}
            required
          >
            <option value="">Select Batch</option>

            {batches.map((batch) => (
              <option key={batch._id} value={batch._id}>
                {batch.batchNumber} - {batch.product?.productName}
              </option>
            ))}
          </select>

          <textarea
            name="reason"
            placeholder="Reason for Recall"
            value={form.reason}
            onChange={handleChange}
            required
          />

          <select
            name="severity"
            value={form.severity}
            onChange={handleChange}
          >
            <option value="Low">Low Severity</option>
            <option value="Medium">Medium Severity</option>
            <option value="High">High Severity</option>
          </select>

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="Initiated">Initiated</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <button type="submit">
            <AlertTriangle size={17} /> Initiate Recall
          </button>
        </form>

        {message && <p className="product-message">{message}</p>}
      </section>

      <section className="recent-section">
        <div className="product-list-header">
          <div>
            <h2><AlertTriangle size={20} /> Recall Records</h2>
            <p>Monitor product safety incidents and recall progress.</p>
          </div>

          <div className="product-search">
            <Search size={17} />
            <input
              placeholder="Search recalls..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="product-count">
          Showing {filteredRecalls.length} of {recalls.length} recalls
        </div>

        <table className="product-table">
          <thead>
            <tr>
              <th>Recall No.</th>
              <th>Batch</th>
              <th>Product</th>
              <th>Reason</th>
              <th>Severity</th>
              <th>Status</th>
              <th>Recall Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredRecalls.map((recall) => (
              <tr key={recall._id}>
                <td>
                  <span className="product-code">{recall.recallNumber}</span>
                </td>
                <td>{recall.batch?.batchNumber || "Unknown"}</td>
                <td>
                  <span className="product-name-cell">
                    <Package size={16} />
                    {recall.batch?.product?.productName || "Unknown"}
                  </span>
                </td>
                <td>{recall.reason}</td>
                <td>
                  <span className={`severity-badge ${recall.severity.toLowerCase()}`}>
                    {recall.severity}
                  </span>
                </td>
                <td>
                  <span className={`recall-status ${recall.status.toLowerCase().replace(" ", "-")}`}>
                    {recall.status}
                  </span>
                </td>
                <td>{new Date(recall.recallDate).toLocaleDateString()}</td>
              </tr>
            ))}

            {filteredRecalls.length === 0 && (
              <tr>
                <td colSpan="7">No recalls found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default Recalls;
