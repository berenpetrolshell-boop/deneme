import { useState } from 'react';
import { apiRequest } from '../api/client';

const initialState = {
  name: '',
  type: 'image',
  sourceUrl: '',
  tags: ''
};

export default function ContentUploader({ onCreated }) {
  const [form, setForm] = useState(initialState);

  async function submit(e) {
    e.preventDefault();
    const payload = {
      ...form,
      tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean)
    };
    await apiRequest('/contents', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    setForm(initialState);
    onCreated();
  }

  return (
    <form onSubmit={submit} className="card grid">
      <h3>İçerik Yükleme</h3>
      <input placeholder="İçerik adı" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
        <option value="image">Image</option>
        <option value="video">Video</option>
        <option value="html">HTML</option>
      </select>
      <input placeholder="Kaynak URL" value={form.sourceUrl} onChange={(e) => setForm({ ...form, sourceUrl: e.target.value })} required />
      <input placeholder="Etiketler (virgül ile)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
      <button type="submit">Kaydet</button>
    </form>
  );
}
