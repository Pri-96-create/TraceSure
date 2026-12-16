
import {
  Settings as SettingsIcon,
  Database,
  Code,
  Server,
  ShieldCheck,
  Package,
  Boxes,
  Truck,
  QrCode,
  AlertTriangle,
  Users,
  CheckCircle2
} from "lucide-react";

function Settings() {
  const modules = [
    { name: "Product Management", icon: Package },
    { name: "Batch Management", icon: Boxes },
    { name: "Shipment Tracking", icon: Truck },
    { name: "QR Generation & Scanning", icon: QrCode },
    { name: "Product Recall Management", icon: AlertTriangle },
    { name: "User Management", icon: Users }
  ];

  const technologies = [
    { name: "Frontend", value: "React.js", icon: Code },
    { name: "Backend", value: "Node.js & Express.js", icon: Server },
    { name: "Database", value: "MongoDB Atlas", icon: Database }
  ];

  return (
    <main className="dashboard">

      <div className="dashboard-header">
        <div>
          <span className="dashboard-tag">SYSTEM CONFIGURATION</span>
          <h1>Settings</h1>
          <p>Application information and system overview.</p>
        </div>

        <div className="system-status">
          <SettingsIcon size={17} />
          Version 1.0.0
        </div>
      </div>

      <section className="settings-banner">
        <div className="settings-banner-icon">
          <ShieldCheck size={35} />
        </div>

        <div>
          <h2>TraceSure Product Tracking System</h2>
          <p>
            A centralized platform for product traceability,
            shipment monitoring and recall management.
          </p>
        </div>

        <span className="settings-active">
          <span className="status-dot"></span>
          Active
        </span>
      </section>

      <section className="recent-section">
        <div className="product-section-title">
          <div>
            <h2><Database size={20} /> Application Information</h2>
            <p>Technical details of the TraceSure application.</p>
          </div>
        </div>

        <div className="settings-tech-grid">
          {technologies.map((tech) => {
            const Icon = tech.icon;

            return (
              <div className="settings-tech-card" key={tech.name}>
                <div className="settings-tech-icon">
                  <Icon size={22} />
                </div>
                <span>{tech.name}</span>
                <h3>{tech.value}</h3>
              </div>
            );
          })}
        </div>

        <div className="settings-info-table">
          <div>
            <span>Application Name</span>
            <strong>TraceSure</strong>
          </div>

          <div>
            <span>Application Type</span>
            <strong>Product Traceability System</strong>
          </div>

          <div>
            <span>Version</span>
            <strong>1.0.0</strong>
          </div>
        </div>
      </section>

      <section className="recent-section">
        <div className="product-section-title">
          <div>
            <h2><ShieldCheck size={20} /> System Modules</h2>
            <p>Available modules in the TraceSure platform.</p>
          </div>
        </div>

        <div className="settings-module-grid">
          {modules.map((module) => {
            const Icon = module.icon;

            return (
              <div className="settings-module-card" key={module.name}>
                <div className="settings-module-icon">
                  <Icon size={21} />
                </div>

                <span>{module.name}</span>

                <div className="module-active">
                  <CheckCircle2 size={15} />
                  Active
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </main>
  );
}

export default Settings;
