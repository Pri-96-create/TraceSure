
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Batches from "./pages/Batches";
import Shipments from "./pages/Shipments";
import QRScanner from "./pages/QRScanner";
import Recalls from "./pages/Recalls";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import "./App.css";

function App() {
  const [user, setUser] = useState(() => {
    const token = sessionStorage.getItem("token");
    const savedUser = sessionStorage.getItem("user");

    if (!token || !savedUser) return null;

    try {
      return JSON.parse(savedUser);
    } catch {
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");
      return null;
    }
  });

  const [activePage, setActivePage] = useState("Dashboard");

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    setUser(null);
    setActivePage("Dashboard");
  };

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="app-layout">
      <Sidebar
        onNavigate={setActivePage}
        activePage={activePage}
      />

      <div className="main-content">
        <div className="user-header">
          <span>
            Welcome, <strong>{user.name}</strong> ({user.role})
          </span>

          <button onClick={handleLogout}>
            Logout
          </button>
        </div>

        {activePage === "Dashboard" && <Dashboard />}
        {activePage === "Products" && <Products />}
        {activePage === "Batches" && <Batches />}
        {activePage === "Shipments" && <Shipments />}
        {activePage === "QR Scanner" && <QRScanner />}
        {activePage === "Recalls" && <Recalls />}
        {activePage === "Users" && <Users />}
        {activePage === "Settings" && <Settings />}
      </div>
    </div>
  );
}

export default App;
