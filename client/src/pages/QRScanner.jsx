
import { useEffect, useState } from "react";
import axios from "axios";
import { Html5QrcodeScanner } from "html5-qrcode";
import {
  QrCode,
  ScanLine,
  Download,
  Package,
  ShieldCheck
} from "lucide-react";

function QRScanner() {
  const [batches, setBatches] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [message, setMessage] = useState("");
  const [scanResult, setScanResult] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/batches")
      .then((response) => setBatches(response.data))
      .catch(() => setMessage("Unable to load batches."));
  }, []);

  const generateQR = async () => {
    if (!selectedBatch) {
      setMessage("Please select a batch.");
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:5000/api/qr/${selectedBatch}`
      );

      setQrCode(response.data.qrCode);
      setMessage("QR Code generated successfully!");
    } catch (error) {
      setMessage("Failed to generate QR Code.");
    }
  };

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      {
        fps: 10,
        qrbox: { width: 250, height: 250 }
      },
      false
    );

    scanner.render(
      (decodedText) => {
        setScanResult(decodedText);
        setMessage("QR Code scanned successfully!");
      },
      () => {}
    );

    return () => {
      scanner.clear().catch(() => {});
    };
  }, []);

  return (
    <main className="dashboard">

      <div className="dashboard-header">
        <div>
          <span className="dashboard-tag">PRODUCT AUTHENTICATION</span>
          <h1>QR Code Management</h1>
          <p>Generate and scan product batch QR codes.</p>
        </div>

        <div className="system-status">
          <ShieldCheck size={17} />
          QR System Active
        </div>
      </div>

      <div className="qr-content-grid">

        <section className="recent-section qr-panel">
          <div className="product-section-title">
            <div>
              <h2><QrCode size={21} /> Generate Batch QR</h2>
              <p>Create a unique QR code for product tracking.</p>
            </div>
          </div>

          <div className="qr-select-area">
            <label>Select Product Batch</label>

            <select
              value={selectedBatch}
              onChange={(e) => {
                setSelectedBatch(e.target.value);
                setQrCode("");
                setMessage("");
              }}
            >
              <option value="">Select Batch</option>

              {batches.map((batch) => (
                <option key={batch._id} value={batch._id}>
                  {batch.batchNumber} - {batch.product?.productName}
                </option>
              ))}
            </select>

            <button onClick={generateQR}>
              <QrCode size={17} /> Generate QR Code
            </button>
          </div>

          {qrCode && (
            <div className="generated-qr">
              <h3>Generated QR Code</h3>

              <div className="qr-image-box">
                <img src={qrCode} alt="Batch QR Code" />
              </div>

              <a
                href={qrCode}
                download="TraceSure-Batch-QR.png"
                className="qr-download"
              >
                <Download size={17} /> Download QR Code
              </a>
            </div>
          )}
        </section>

        <section className="recent-section qr-panel">
          <div className="product-section-title">
            <div>
              <h2><ScanLine size={21} /> Scan Product QR</h2>
              <p>Scan a batch QR code using your camera.</p>
            </div>
          </div>

          <div className="scanner-wrapper">
            <div id="qr-reader" />
          </div>

          {scanResult && (
            <div className="scan-result">
              <h3><Package size={18} /> Scanned Information</h3>
              <pre>{scanResult}</pre>
            </div>
          )}
        </section>

      </div>

      {message && (
        <p className="product-message">{message}</p>
      )}

    </main>
  );
}

export default QRScanner;
