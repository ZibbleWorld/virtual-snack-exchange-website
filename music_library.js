<script>
const playlist = [
  { title: 'Apple Pie', artist: 'Sweet Bites', duration: 3.5 },
  { title: 'Nachos', artist: 'Taco Tunes', duration: 2.8 },
  { title: 'Chocolate Chip Cookies', artist: 'Sugar High', duration: 4.0 }
];

function createPlaylistHTML() {
  const playlistContainer = document.getElementById('playlist-container');
  playlist.forEach(song => {
    const songElement = document.createElement('div');
    songElement.className = 'song';
    songElement.innerHTML = `<h3>${song.title}</h3><p>by ${song.artist}</p><p>Duration: ${song.duration} minutes</p>`;
    playlistContainer.appendChild(songElement);
  });
}

createPlaylistHTML();
</script>