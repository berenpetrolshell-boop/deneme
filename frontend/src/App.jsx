import { useEffect, useState } from 'react';
import { apiRequest } from './api/client';
import ContentUploader from './components/ContentUploader';
import ScheduleBoard from './components/ScheduleBoard';
import DeviceList from './components/DeviceList';
import DashboardPage from './pages/DashboardPage';
import './styles/app.css';

const emptySummary = {
  totalContents: 0,
  totalSchedules: 0,
  devices: { online: 0, offline: 0, warning: 0 }
};

export default function App() {
  const [contents, setContents] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [devices, setDevices] = useState([]);
  const [summary, setSummary] = useState(emptySummary);

  async function refreshAll() {
    const [contentData, scheduleData, deviceData, summaryData] = await Promise.all([
      apiRequest('/contents'),
      apiRequest('/schedules'),
      apiRequest('/devices'),
      apiRequest('/dashboard/summary')
    ]);
    setContents(contentData);
    setSchedules(scheduleData);
    setDevices(deviceData);
    setSummary(summaryData);
  }

  useEffect(() => {
    refreshAll();
  }, []);

  return (
    <main className="layout">
      <h1>Digital Signage CMS Starter</h1>
      <DashboardPage summary={summary} />
      <section className="columns">
        <ContentUploader onCreated={refreshAll} />
        <ScheduleBoard contents={contents} schedules={schedules} onRefresh={refreshAll} />
      </section>
      <DeviceList devices={devices} onRefresh={refreshAll} />
    </main>
  );
}
