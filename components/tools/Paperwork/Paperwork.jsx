import React, { useEffect, useState } from "react";
import { supabase } from "../../../supabase";

const Paperwork = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [completedOrders, setCompletedOrders] = useState([]);

  useEffect(() => {
    const fetchCompletedOrders = async () => {
      const { data, error } = await supabase
        .from("outbound_orders")
        .select("*")
        .eq("completed", true)
        .is("archived", false);

      if (!error) setCompletedOrders(data || []);
    };

    fetchCompletedOrders();
  }, []);

  return (
    <div className="mt-3 flex gap-3">
      <aside className="w-72 border border-slate-200 bg-white p-3">
        <h2 className="font-bold">Completed Orders</h2>
        {completedOrders.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">No completed orders available.</p>
        ) : (
          <ul className="mt-3 text-sm">
            {completedOrders.map((order) => (
              <li key={order.id}>
                <button
                  type="button"
                  onClick={() => setSelectedOrder(order)}
                  className="w-full border-b border-slate-100 py-2 text-left hover:bg-slate-50"
                >
                  {order.po_number} - {order.carrier}
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>

      <section className="flex-1 border border-slate-200 bg-white p-8">
        {!selectedOrder ? (
          <p className="text-sm text-slate-500">Select a completed order to preview paperwork.</p>
        ) : (
          <div>
            <h1 className="text-center text-3xl font-bold">Great Blue</h1>
            <h2 className="mt-1 text-center text-lg">Bill of Lading</h2>
            <div className="mt-8 grid grid-cols-2 gap-6 text-sm">
              <div>
                <p><strong>PO Number:</strong> {selectedOrder.po_number}</p>
                <p><strong>Order ID:</strong> {selectedOrder.id}</p>
                <p><strong>Carrier:</strong> {selectedOrder.carrier}</p>
                <p><strong>Trailer:</strong> {selectedOrder.trailer_number}</p>
              </div>
              <div>
                <p><strong>Dock Door:</strong> {selectedOrder.assigned_dock_door}</p>
                <p><strong>Created By:</strong> {selectedOrder.created_by}</p>
                <p><strong>Loaded By:</strong> {selectedOrder.unloaded_by}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="mt-8 border border-sky-700 px-4 py-2 text-sm font-semibold text-sky-700"
            >
              Print paperwork
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Paperwork;
