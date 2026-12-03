const tracks = window.FOREST_TRACKS || [];
const list = document.getElementById('track-list');
const empty = document.getElementById('empty-state');
const audio = document.getElementById('audio');
const player = document.getElementById('player');
const nowTitle = document.getElementById('now-title');
const nowMeta = document.getElementById('now-meta');
const downloadCurrent = document.getElementById('download-current');
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('track-count').textContent = `${tracks.length} TRACK${tracks.length===1?'':'S'}`;
empty.hidden = tracks.length > 0;

function playTrack(track) {
  audio.src = track.file;
  nowTitle.textContent = track.title;
  nowMeta.textContent = `${track.type || 'AUDIO'} · ${track.date || 'FOREST MUSIC'}`;
  downloadCurrent.href = track.file;
  downloadCurrent.download = track.file.split('/').pop();
  player.hidden = false;
  audio.play().catch(() => {});
}
tracks.forEach((track, index) => {
  const row = document.createElement('article');
  row.className = 'track';
  const no = document.createElement('span'); no.className = 'track-no'; no.textContent = String(index+1).padStart(2,'0');
  const info = document.createElement('div'); info.className = 'track-info';
  const title = document.createElement('b'); title.textContent = track.title;
  const meta = document.createElement('small'); meta.textContent = `${track.type || 'AUDIO'}  /  ${track.date || 'FOREST MUSIC'}`;
  info.append(title, meta);
  const actions = document.createElement('div'); actions.className = 'track-actions';
  const play = document.createElement('button'); play.className = 'play-btn'; play.textContent = '▶ 播放'; play.addEventListener('click',()=>playTrack(track));
  const download = document.createElement('a'); download.className = 'download-btn'; download.textContent = '↓ 下载'; download.href = track.file; download.download = track.file.split('/').pop();
  actions.append(play,download);
  const duration = document.createElement('span'); duration.className='duration'; duration.textContent='AUDIO';
  row.append(no,info,actions,duration); list.append(row);
});
