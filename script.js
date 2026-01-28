// Elements
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const currentCover = document.getElementById("currentCover");
const songTitle = document.getElementById("songTitle");
const artistName = document.getElementById("artistName");
const trackImages = document.querySelectorAll(".track-list img");

// Mock playlist
const playlist = [
  {
    title: "Song 1",
    artist: "Artist A",
    cover: "https://via.placeholder.com/200?text=1",
  },
  {
    title: "Song 2",
    artist: "Artist B",
    cover: "https://via.placeholder.com/200?text=2",
  },
  {
    title: "Song 3",
    artist: "Artist C",
    cover: "https://via.placeholder.com/200?text=3",
  },
  {
    title: "Song 4",
    artist: "Artist D",
    cover: "https://via.placeholder.com/200?text=4",
  },
  {
    title: "Song 5",
    artist: "Artist E",
    cover: "https://via.placeholder.com/200?text=5",
  },
];

let currentIndex = 0;
let isPlaying = false;
let progressInterval;

// Function to load song
function loadSong(index) {
  const song = playlist[index];
  currentCover.src = song.cover;
  songTitle.textContent = song.title;
  artistName.textContent = song.artist;
  progressBar.value = 0;
}

// Play / Pause mock
function togglePlay() {
  if (!isPlaying) {
    isPlaying = true;
    playBtn.textContent = "⏸";
    startProgress();
  } else {
    isPlaying = false;
    playBtn.textContent = "▶️";
    stopProgress();
  }
}

// Next song
function nextSong() {
  currentIndex = (currentIndex + 1) % playlist.length;
  loadSong(currentIndex);
  if (isPlaying) startProgress();
}

// Previous song
function prevSong() {
  currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
  loadSong(currentIndex);
  if (isPlaying) startProgress();
}

// Progress bar animation (mock)
function startProgress() {
  stopProgress(); // ensure no duplicate intervals
  progressInterval = setInterval(() => {
    if (progressBar.value < 100) {
      progressBar.value = parseInt(progressBar.value) + 1;
    } else {
      nextSong();
    }
  }, 300); // adjust speed as you like
}

function stopProgress() {
  clearInterval(progressInterval);
}

// Event listeners
playBtn.addEventListener("click", togglePlay);
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Clicking a Top Track updates main player
trackImages.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentIndex = index;
    loadSong(currentIndex);
    if (isPlaying) startProgress();
  });
});

// Initialize first song
loadSong(currentIndex);
