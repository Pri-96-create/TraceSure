
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Package,
  Boxes,
  Truck,
  AlertTriangle,
  Activity,
  ArrowUpRight,
  ShieldCheck
} from "lucide-react";

function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    batches: 0,
    shipments: 0,
    recalls: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [products, batches, shipments, recalls] =
          await Promise.all([
            axios.get("http://localhost:5000/api/products"),
            axios.get("http://localhost:5000/api/batches"),
            axios.get("http://localhost:5000/api/shipments"),
            axios.get("http://localhost:5000/api/recalls")
          ]);

        setStats({
          products: products.data.length,
          batches: batches.data.length,
          shipments: shipments.data.length,
          recalls: recalls.data.length
        });
      } catch (error) {
        console.error("Dashboard loading error:", error);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    {
      title: "Total Products",
      count: stats.products,
      icon: Package,
      color: "blue"
    },
    {
      title: "Total Batches",
      count: stats.batches,
      icon: Boxes,
      color: "purple"
    },
    {
      title: "Total Shipments",
      count: stats.shipments,
      icon: Truck,
      color: "cyan"
    },
    {
      title: "Total Recalls",
      count: stats.recalls,
      icon: AlertTriangle,
      color: "red"
    }
  ];

  return (
    <main className="dashboard">

      <div className="dashboard-header">
        <div>
          <span className="dashboard-tag">OVERVIEW</span>
          <h1>Dashboard</h1>
          <p>Welcome to TraceSure Product Tracking System</p>
        </div>

        <div className="system-status">
          <span className="status-dot"></span>
          System Active
        </div>
      </div>

      <div className="stats-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div className={`stat-card ${card.color}`} key={card.title}>
              <div className="stat-card-top">
                <span>{card.title}</span>
                <div className="stat-icon">
                  <Icon size={22} />
                </div>
              </div>

              <div className="stat-card-bottom">
                <h2>{card.count}</h2>
                <ArrowUpRight size={19} />
              </div>

              <p className="stat-caption">Records in database</p>
            </div>
          );
        })}
      </div>

      <div className="dashboard-content-grid">

        <section className="recent-section overview-panel">
          <div className="panel-heading">
            <div>
              <h2>System Overview</h2>
              <p>Track and manage your product lifecycle.</p>
            </div>
            <Activity size={23} />
          </div>

          <div className="overview-items">
            <div>
              <Package />
              <span>Product Management</span>
              <ShieldCheck />
            </div>

            <div>
              <Boxes />
              <span>Batch Monitoring</span>
              <ShieldCheck />
            </div>

            <div>
              <Truck />
              <span>Shipment Tracking</span>
              <ShieldCheck />
            </div>

            <div>
              <AlertTriangle />
              <span>Recall Management</span>
              <ShieldCheck />
            </div>
          </div>
        </section>

        <section className="recent-section welcome-panel">
          <div className="welcome-icon">
            <ShieldCheck size={32} />
          </div>
          <h2>Trace with Confidence</h2>
          <p>
            Monitor product movement, maintain traceability
            and manage product recalls from one place.
          </p>
          <div className="welcome-footer">
            <span className="status-dot"></span>
            TraceSure is running
          </div>
        </section>

      </div>
    </main>
  );
}

export default Dashboard;
