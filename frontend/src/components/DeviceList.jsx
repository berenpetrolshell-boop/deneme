import { apiRequest } from '../api/client';

export default function DeviceList({ devices, onRefresh }) {
  async function sendControl(id, power) {
    await apiRequest(`/devices/${id}/control`, {
      method: 'POST',
      body: JSON.stringify({ power })
    });
    onRefresh();
  }

  return (
    <div className="card">
      <h3>Cihaz Yönetimi ve Monitoring</h3>
      <table>
        <thead>
          <tr>
            <th>Ad</th>
            <th>Durum</th>
            <th>Lokasyon</th>
            <th>Videowall</th>
            <th>Kontrol</th>
          </tr>
        </thead>
        <tbody>
          {devices.map((device) => (
            <tr key={device._id}>
              <td>{device.name}</td>
              <td>{device.status}</td>
              <td>{device.location || '-'}</td>
              <td>{device.sync?.videoWallGroupId ? `${device.sync.videoWallGroupId} (${device.sync.tileIndex}/${device.sync.totalTiles})` : 'Yok'}</td>
              <td>
                <button onClick={() => sendControl(device._id, 'on')}>On</button>
                <button onClick={() => sendControl(device._id, 'off')}>Off</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
