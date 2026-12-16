
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Truck,
  Plus,
  Search,
  Package,
  MapPin
} from "lucide-react";

function Shipments() {
  const [shipments, setShipments] = useState([]);
  const [batches, setBatches] = useState([]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    shipmentNumber: "",
    batch: "",
    fromLocation: "",
    toLocation: "",
    transporter: "",
    dispatchDate: "",
    expectedDelivery: "",
    status: "Pending"
  });

  const fetchData = async () => {
    try {
      const [shipmentRes, batchRes] = await Promise.all([
        axios.get("http://localhost:5000/api/shipments"),
        axios.get("http://localhost:5000/api/batches")
      ]);

      setShipments(shipmentRes.data);
      setBatches(batchRes.data);
    } catch (error) {
      setMessage("Unable to load shipment details.");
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
      await axios.post("http://localhost:5000/api/shipments", form);

      setMessage("Shipment created successfully!");

      setForm({
        shipmentNumber: "",
        batch: "",
        fromLocation: "",
        toLocation: "",
        transporter: "",
        dispatchDate: "",
        expectedDelivery: "",
        status: "Pending"
      });

      fetchData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to create shipment.");
    }
  };

  const filteredShipments = shipments.filter((shipment) =>
    `${shipment.shipmentNumber} ${shipment.batch?.batchNumber || ""} ${shipment.fromLocation} ${shipment.toLocation} ${shipment.transporter} ${shipment.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="dashboard">

      <div className="dashboard-header">
        <div>
          <span className="dashboard-tag">LOGISTICS MANAGEMENT</span>
          <h1>Shipment Management</h1>
          <p>Track product movement and monitor deliveries.</p>
        </div>

        <div className="system-status">
          <Truck size={17} />
          {shipments.length} Shipments
        </div>
      </div>

      <section className="recent-section">
        <div className="product-section-title">
          <div>
            <h2><Plus size={20} /> Create New Shipment</h2>
            <p>Register a shipment and assign its delivery route.</p>
          </div>
        </div>

        <form className="product-form" onSubmit={handleSubmit}>
          <input
            name="shipmentNumber"
            placeholder="Shipment Number"
            value={form.shipmentNumber}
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

          <input
            name="fromLocation"
            placeholder="From Location"
            value={form.fromLocation}
            onChange={handleChange}
            required
          />

          <input
            name="toLocation"
            placeholder="To Location"
            value={form.toLocation}
            onChange={handleChange}
            required
          />

          <input
            name="transporter"
            placeholder="Transporter Name"
            value={form.transporter}
            onChange={handleChange}
            required
          />

          <label>
            Dispatch Date
            <input
              type="date"
              name="dispatchDate"
              value={form.dispatchDate}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Expected Delivery
            <input
              type="date"
              name="expectedDelivery"
              value={form.expectedDelivery}
              onChange={handleChange}
              required
            />
          </label>

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="Pending">Pending</option>
            <option value="In Transit">In Transit</option>
            <option value="Delivered">Delivered</option>
          </select>

          <button type="submit">
            <Plus size={17} /> Create Shipment
          </button>
        </form>

        {message && <p className="product-message">{message}</p>}
      </section>

      <section className="recent-section">
        <div className="product-list-header">
          <div>
            <h2><Truck size={20} /> Shipment Records</h2>
            <p>View and monitor all shipment activities.</p>
          </div>

          <div className="product-search">
            <Search size={17} />
            <input
              placeholder="Search shipments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="product-count">
          Showing {filteredShipments.length} of {shipments.length} shipments
        </div>

        <table className="product-table">
          <thead>
            <tr>
              <th>Shipment No.</th>
              <th>Batch</th>
              <th>From</th>
              <th>To</th>
              <th>Transporter</th>
              <th>Dispatch Date</th>
              <th>Expected Delivery</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredShipments.map((shipment) => (
              <tr key={shipment._id}>
                <td>
                  <span className="product-code">{shipment.shipmentNumber}</span>
                </td>
                <td>{shipment.batch?.batchNumber || "Unknown"}</td>
                <td>
                  <span className="shipment-location">
                    <MapPin size={14} /> {shipment.fromLocation}
                  </span>
                </td>
                <td>
                  <span className="shipment-location">
                    <MapPin size={14} /> {shipment.toLocation}
                  </span>
                </td>
                <td>{shipment.transporter}</td>
                <td>{new Date(shipment.dispatchDate).toLocaleDateString()}</td>
                <td>{new Date(shipment.expectedDelivery).toLocaleDateString()}</td>
                <td>
                  <span className={`shipment-status ${shipment.status.toLowerCase().replace(" ", "-")}`}>
                    {shipment.status}
                  </span>
                </td>
              </tr>
            ))}

            {filteredShipments.length === 0 && (
              <tr>
                <td colSpan="8">No shipments found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default Shipments;
