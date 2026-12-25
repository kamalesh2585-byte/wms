import { useEffect, useState } from "react";
import { supabase } from "@/supabase";

const OccupancyProgress = () => {
  const [totalCount, setTotalCount] = useState(0);
  const [TOTAL_SPOTS_IN_WAREHOUSE, setTotalSpotsInWarehouse] = useState(0);

  const getTotalRowCount = async () => {
    try {
      const { data, count } = await supabase
        .from("inventory")
        .select("*", { count: "exact", head: true });

      if (count) {
        const totalCount = count;
        setTotalCount(totalCount);
      } else {
        setTotalCount(0);
      }
    } catch (error) {
      console.error("Error getting total row count:", error);
      setTotalCount(0);
    }
  };

  const getTotalSpots = async () => {
    try {
      const { data, error } = await supabase
        .from("config")
        .select("*")
        .eq("id", 1);

      if (data?.[0]?.config?.TOTAL_SPOTS_IN_WAREHOUSE) {
        setTotalSpotsInWarehouse(data[0].config.TOTAL_SPOTS_IN_WAREHOUSE);
      } else {
        setTotalSpotsInWarehouse(0);
      }
    } catch (error) {
      console.error("Error getting total row count:", error);
      setTotalCount(0);
    }
  };

  useEffect(() => {
    getTotalRowCount();
    getTotalSpots();
  }, []);

  const occupiedSpots = totalCount;

  const percentageOccupied =
    TOTAL_SPOTS_IN_WAREHOUSE > 0
      ? (occupiedSpots / TOTAL_SPOTS_IN_WAREHOUSE) * 100
      : 0;

  return (
    <div className="occupancy-panel">
      <div className="panel-heading">
        <div>
          <span>Capacity</span>
          <h2>Warehouse occupancy</h2>
        </div>
        <button type="button">View locations</button>
      </div>
      <div className="occupancy-content">
        <div className="occupancy-ring" style={{ "--occupancy": `${percentageOccupied * 3.6}deg` }}>
          <div>
            <strong>{percentageOccupied.toFixed(0)}%</strong>
            <small>occupied</small>
          </div>
        </div>
        <div className="occupancy-zones">
          <div><span>A · Ambient</span><strong>68%</strong></div>
          <div><span>B · Chilled</span><strong>81%</strong></div>
          <div><span>C · Staging</span><strong>54%</strong></div>
          <div><span>D · Holds</span><strong>23%</strong></div>
        </div>
      </div>
      <footer className="occupancy-footer">
        <span><strong>{occupiedSpots}</strong> occupied positions</span>
        <span><strong>{TOTAL_SPOTS_IN_WAREHOUSE}</strong> total positions</span>
      </footer>
    </div>
  );
};

export default OccupancyProgress;
