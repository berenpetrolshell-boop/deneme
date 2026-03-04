# Digital Signage CMS Starter (LG SuperSign CMS benzeri)

Bu repo; **Node.js/Express backend**, **React frontend**, **vanilla JS player** ve **MongoDB/Mongoose** ile bir başlangıç projesi sağlar.

## Klasör Şeması

```text
.
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── services
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── pages
│   │   ├── styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── player
    ├── index.html
    └── player.js
```

## Backend Özellikleri

- İçerik CRUD API (`/api/contents`) - image/video/html
- Schedule API (`/api/schedules`) - slot tabanlı, etiketli hedefleme
- Cihaz yönetim API (`/api/devices`) - durum, heartbeat, uzaktan kontrol
- Playlist API (`/api/playlists`) - player JSON üretimi (`/:id/player`)
- Dashboard API (`/api/dashboard/summary`) - monitoring metrikleri

## LG SuperSign benzeri desteklenen alanlar

- İçerik editörü (HTML içerik alanı) ve schedule metadata (`dragDropLayout`)
- Cihaz durum izleme (`status`, `lastHeartbeatAt`) ve uzaktan kontrol (`remoteState`)
- Etiketli içerik dağıtımı (`tags`, `targetTags`) ve playlist scheduling
- Videowall ve senkron (`sync.videoWallGroupId`, `syncMode`)
- Dashboard/monitoring summary endpointi

## Çalıştırma

### Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Player

`player/index.html` dosyasını statik olarak açabilir veya basit bir static server ile servis edebilirsiniz.

Playlist URL query ile verilir:

```text
player/index.html?playlist=http://localhost:4000/api/playlists/<playlistId>/player
```
