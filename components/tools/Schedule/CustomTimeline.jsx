import React from "react";

const CustomTimeline = ({ groups = [], appointments = [] }) => {
  return (
    <div className="overflow-hidden border border-slate-200 bg-white">
      <div className="grid grid-cols-[160px_1fr_120px] border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
        <span>Employee</span>
        <span>Shift</span>
        <span>Status</span>
      </div>
      {groups.map((group, index) => (
        <div
          key={group.id || index}
          className="grid grid-cols-[160px_1fr_120px] items-center border-b border-slate-100 px-4 py-3 text-sm last:border-b-0"
        >
          <strong>{group.title || `Employee ${index + 1}`}</strong>
          <span>{appointments[index]?.title || "No appointment"}</span>
          <span className="text-xs font-semibold uppercase text-sky-700">Scheduled</span>
        </div>
      ))}
    </div>
  );
};

export default CustomTimeline;
