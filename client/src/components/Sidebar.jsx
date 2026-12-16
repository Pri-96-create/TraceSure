
import {
  LayoutDashboard,
  Package,
  Truck,
  QrCode,
  AlertTriangle,
  Users,
  Settings
} from "lucide-react";

function Sidebar({ onNavigate, activePage }) {

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Products", icon: Package },
    { name: "Batches", icon: Package },
    { name: "Shipments", icon: Truck },
    { name: "QR Scanner", icon: QrCode },
    { name: "Recalls", icon: AlertTriangle },
    { name: "Users", icon: Users },
    { name: "Settings", icon: Settings }
  ];

  return (
    <aside className="sidebar">
      <h2>TraceSure</h2>
      <p className="sidebar-subtitle">Product Tracking</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <a
              href="#"
              key={item.name}
              className={activePage === item.name ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.name);
              }}
            >
              <Icon />
              {item.name}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
