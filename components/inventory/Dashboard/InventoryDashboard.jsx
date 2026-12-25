import OccupancyProgress from "./OccupancyProgress";
import RecentActivity from "./RecentActivity";
import InventoryTimeline from "./InventoryTimeline";

const InventoryDashboard = () => {
  const backendDisabled =
    process.env.NEXT_PUBLIC_SUPABASE_DATA_ENABLED === "false";

  return (
    <div className="inventory-dashboard w-full min-w-0">
      <div className="dashboard-kpi-grid">
        <article className="dashboard-kpi-card">
          <span className="kpi-label">Inventory value</span>
          <strong>$284,620</strong>
          <small className="kpi-positive">+8.4% this month</small>
        </article>
        <article className="dashboard-kpi-card">
          <span className="kpi-label">Stock positions</span>
          <strong>1,842</strong>
          <small>Across 14 zones</small>
        </article>
        <article className="dashboard-kpi-card">
          <span className="kpi-label">Orders in progress</span>
          <strong>126</strong>
          <small className="kpi-warning">18 need attention</small>
        </article>
        <article className="dashboard-kpi-card kpi-accent">
          <span className="kpi-label">Dock utilization</span>
          <strong>72%</strong>
          <small>9 of 12 doors active</small>
        </article>
      </div>
      <div className="flex flex-col gap-4">
        {backendDisabled && (
          <div
            role="status"
            className="backend-notice"
          >
            <span>Demo workspace</span>
            Live warehouse data is unavailable; connect the WMS schema to replace sample metrics.
          </div>
        )}
        <div className="dashboard-panel-grid">
          <div className="dashboard-primary-panel min-w-0">
            <OccupancyProgress />
          </div>
          <div className="dashboard-side-panel min-w-0">
            <RecentActivity />
          </div>
        </div>
        <div className="min-w-0">
          <InventoryTimeline />
        </div>
      </div>
    </div>
  );
};

export default InventoryDashboard;
