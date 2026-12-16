
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Batches from "./pages/Batches";
import "./App.css";
import Shipments from "./pages/Shipments";
import QRScanner from "./pages/QRScanner";
import Recalls from "./pages/Recalls";
import Users from "./pages/Users";
import Settings from "./pages/Settings";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="app-layout">
      <Sidebar
          onNavigate={setActivePage}
          activePage={activePage}
      />

      {activePage === "Dashboard" && <Dashboard />}
      {activePage === "Products" && <Products />}
      {activePage === "Batches" && <Batches />}
      {activePage === "Shipments" && <Shipments />}
      {activePage === "QR Scanner" && <QRScanner />}
      {activePage === "Recalls" && <Recalls />}
      {activePage === "Users" && <Users />}
      {activePage === "Settings" && <Settings />}
    </div>
  );
}

export default App;
