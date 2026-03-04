const playlistUrl = new URLSearchParams(window.location.search).get('playlist') ||
  'http://localhost:4000/api/playlists/REPLACE_WITH_ID/player';

const screen = document.getElementById('screen');
const meta = document.getElementById('meta');

let playlist = null;
let current = 0;

async function loadPlaylist() {
  const response = await fetch(playlistUrl);
  if (!response.ok) {
    meta.innerText = 'Playlist alınamadı';
    return;
  }
  playlist = await response.json();
  meta.innerText = `Playlist: ${playlist.name} | syncMode: ${playlist.syncMode}`;
  playNext();
}

function renderItem(item) {
  screen.innerHTML = '';
  if (item.type === 'image') {
    const img = document.createElement('img');
    img.src = item.sourceUrl;
    screen.append(img);
  } else if (item.type === 'video') {
    const video = document.createElement('video');
    video.src = item.sourceUrl;
    video.autoplay = true;
    video.muted = true;
    screen.append(video);
  } else {
    const frame = document.createElement('iframe');
    frame.srcdoc = item.htmlBody || `<h1 style="color:white">${item.sourceUrl}</h1>`;
    screen.append(frame);
  }
}

function playNext() {
  if (!playlist || !playlist.items.length) {
    meta.innerText = 'Playlist boş';
    return;
  }

  const item = playlist.items[current];
  renderItem(item);

  const duration = (item.durationSec || 10) * 1000;
  current = (current + 1) % playlist.items.length;

  setTimeout(playNext, duration);
}

loadPlaylist();
