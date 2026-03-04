export default function DashboardPage({ summary }) {
  return (
    <div className="card dashboard">
      <h2>Dashboard</h2>
      <div className="stats">
        <div><span>Total Content</span><strong>{summary.totalContents}</strong></div>
        <div><span>Active Schedules</span><strong>{summary.totalSchedules}</strong></div>
        <div><span>Online Devices</span><strong>{summary.devices.online}</strong></div>
        <div><span>Offline Devices</span><strong>{summary.devices.offline}</strong></div>
        <div><span>Warning Devices</span><strong>{summary.devices.warning}</strong></div>
      </div>
    </div>
  );
}
