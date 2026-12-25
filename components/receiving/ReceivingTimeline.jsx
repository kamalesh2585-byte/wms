const ReceivingTimeline = () => {
  const appointments = [
    { time: "08:00", title: "Inbound #34", lane: "Dock 1", status: "Scheduled" },
    { time: "10:30", title: "Outbound #44", lane: "Dock 4", status: "In progress" },
    { time: "14:00", title: "Inbound #37", lane: "Dock 2", status: "Scheduled" },
  ];

  return (
    <div className="p-4 rounded shadow-md mr-1">
      <h2 className="text-lg font-semibold">Appointment Calendar</h2>
      <div className="mt-3 overflow-hidden border border-slate-200 bg-white">
        {appointments.map((appointment) => (
          <div
            key={`${appointment.time}-${appointment.title}`}
            className="grid grid-cols-[72px_1fr_120px_100px] items-center border-b border-slate-100 px-3 py-3 text-sm last:border-b-0"
          >
            <strong className="font-mono text-xs text-slate-500">{appointment.time}</strong>
            <span>{appointment.title}</span>
            <span className="text-slate-500">{appointment.lane}</span>
            <span className="text-right text-xs font-semibold uppercase text-sky-700">{appointment.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReceivingTimeline;
