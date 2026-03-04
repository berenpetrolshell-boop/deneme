import { useMemo, useState } from 'react';
import { apiRequest } from '../api/client';

function toISO(dt) {
  return new Date(dt).toISOString();
}

export default function ScheduleBoard({ contents, schedules, onRefresh }) {
  const [form, setForm] = useState({
    name: '',
    contentId: '',
    startsAt: '',
    endsAt: '',
    targetTags: ''
  });

  const sortedSchedules = useMemo(
    () => [...schedules].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)),
    [schedules]
  );

  async function createSchedule(e) {
    e.preventDefault();
    await apiRequest('/schedules', {
      method: 'POST',
      body: JSON.stringify({
        name: form.name,
        targetTags: form.targetTags.split(',').map((x) => x.trim()).filter(Boolean),
        slots: [
          {
            content: form.contentId,
            startsAt: toISO(form.startsAt),
            endsAt: toISO(form.endsAt),
            zone: 'main',
            order: 1
          }
        ],
        recurrence: 'daily',
        dragDropLayout: { columns: 1, rows: 1 }
      })
    });
    setForm({ name: '', contentId: '', startsAt: '', endsAt: '', targetTags: '' });
    onRefresh();
  }

  return (
    <div className="card">
      <h3>Zamanlama Takvimi (starter drag-drop verisi)</h3>
      <form onSubmit={createSchedule} className="grid">
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Schedule adı" required />
        <select value={form.contentId} onChange={(e) => setForm({ ...form, contentId: e.target.value })} required>
          <option value="">İçerik seç</option>
          {contents.map((item) => (
            <option value={item._id} key={item._id}>{item.name}</option>
          ))}
        </select>
        <input type="datetime-local" value={form.startsAt} onChange={(e) => setForm({ ...form, startsAt: e.target.value })} required />
        <input type="datetime-local" value={form.endsAt} onChange={(e) => setForm({ ...form, endsAt: e.target.value })} required />
        <input value={form.targetTags} onChange={(e) => setForm({ ...form, targetTags: e.target.value })} placeholder="Hedef cihaz etiketleri" />
        <button type="submit">Schedule Ekle</button>
      </form>

      <ul>
        {sortedSchedules.map((schedule) => (
          <li key={schedule._id}>
            <strong>{schedule.name}</strong> - {schedule.recurrence} - targets: {(schedule.targetTags || []).join(', ') || 'all'}
          </li>
        ))}
      </ul>
    </div>
  );
}
