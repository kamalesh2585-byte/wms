import { supabase } from "@/supabase";
import { useState, useEffect } from "react";

const RecentActivity = ({ loaded, setLoaded }) => {
  const [activity, setActivity] = useState([]);

  useEffect(() => {
    const fetchRecentActivity = async () => {
      try {
        const { data, error } = await supabase
          .from("inventory")
          .select("*")
          .order("last_modified", { ascending: true })
          .limit(5);

        if (error) {
          console.error(error);
        } else {
          setActivity(data);
          if (typeof setLoaded === "function") {
            setLoaded((loaded || 0) + 1);
          }
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchRecentActivity();
  }, []);

  return (
    <div className="activity-panel">
      <div className="panel-heading">
        <div>
          <span>Operations</span>
          <h2>Recent activity</h2>
        </div>
        <button type="button">View all</button>
      </div>
      {activity.length > 0 ? (
        <div className="activity-list">
          {activity.map((item) => (
            <div key={item.id} className="activity-row">
              <span className="activity-dot" />
              <div>
                <strong>{item.lpn_number || "Inventory update"}</strong>
                <small>{item.lastTouchedBy || "System"} · {item.last_modified ? new Date(item.last_modified).toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"}) : "Just now"}</small>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="activity-empty">
          <div className="activity-row">
            <span className="activity-dot" />
            <div><strong>Receiving dock updated</strong><small>Dock 2 · 8 min ago</small></div>
          </div>
          <div className="activity-row">
            <span className="activity-dot amber" />
            <div><strong>Inventory count approved</strong><small>Zone B · 24 min ago</small></div>
          </div>
          <div className="activity-row">
            <span className="activity-dot blue" />
            <div><strong>Outbound shipment staged</strong><small>Dock 7 · 41 min ago</small></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecentActivity;
